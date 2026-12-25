import { describe, expect, it, vi } from "vitest";
import {
  MCP_TOOLS,
  callMcpTool,
  runVerifyClaimTool,
  updateVaultMcpPolicy,
} from "../src/services/mcp.service.js";
import * as syncService from "../src/services/sync.service.js";
import * as dbConn from "../src/database/connection.js";

describe("Lumina MCP Server tools", () => {
  it("exposes three standard MCP tools with JSON schemas", () => {
    const names = MCP_TOOLS.map((t) => t.name);
    expect(names).toEqual(["lumina_search_memories", "lumina_get_memory", "lumina_verify_claim"]);
  });

  it("verifies verbatim quotes and rejects fabricated quotes or comma-crossed negations statelessly", async () => {
    const ok = runVerifyClaimTool({
      claim: "和小林看晚霞",
      memoryDate: "2025-09-25",
      userTexts: ["全程没下雨，后来和小林看了晚霞。"],
      quote: "后来和小林看了晚霞",
      status: "supported",
    });
    expect(ok.verifiedStatus).toBe("supported");
    expect(ok.approvedSources.length).toBe(1);

    const fakeQuote = runVerifyClaimTool({
      claim: "去北海道滑雪",
      memoryDate: "2025-10-03",
      userTexts: ["那天在家看书。"],
      quote: "去北海道滑雪",
      status: "supported",
    });
    expect(fakeQuote.verifiedStatus).toBe("unknown");
    expect(fakeQuote.approvedSources).toEqual([]);

    const missingAuth = await callMcpTool("lumina_search_memories", { query: "晚霞" }).catch((e) => e);
    expect(missingAuth).toBeInstanceOf(Error);
    expect(missingAuth).toMatchObject({ statusCode: 401 });
    expect(missingAuth.message).toContain("Bearer");

    const forbiddenWrite = await callMcpTool("lumina_delete_memory", { id: "demo_1" }).catch((e) => e);
    expect(forbiddenWrite).toMatchObject({ statusCode: 403, code: "mcp_readonly_violation" });

    const unknownTool = await callMcpTool("lumina_foo_bar", {}).catch((e) => e);
    expect(unknownTool).toMatchObject({ statusCode: 404, code: "unknown_mcp_tool" });
  });

  it("refuses to leak E2EE ciphertext from search or get tools", async () => {
    const authSpy = vi.spyOn(syncService, "authenticate").mockResolvedValue({
      vaultId: "v-1",
      deviceId: "d-1",
      deviceName: "MCP",
    });
    const poolSpy = vi.spyOn(dbConn, "getPool").mockReturnValue({
      query: vi.fn().mockResolvedValue({
        rows: [
          {
            e2ee_enabled: true,
            id: "rec-1",
            title: "🔒 端到端加密记录",
            content: "LUMINA_E2EE_V1:iv.cipher",
            record_date: "2026-01-01",
            supplement: null,
            original: null,
            has_photo: false,
          },
        ],
      }),
    } as never);

    try {
      const searchRes = (await callMcpTool("lumina_search_memories", { query: "日记" }, "tok")) as {
        e2eeProtected: boolean;
        matches: unknown[];
      };
      expect(searchRes.e2eeProtected).toBe(true);
      expect(searchRes.matches).toEqual([]);

      const getRes = (await callMcpTool("lumina_get_memory", { id: "rec-1" }, "tok")) as {
        e2eeProtected: boolean;
        sources: unknown[];
      };
      expect(getRes.e2eeProtected).toBe(true);
      expect(getRes.sources).toEqual([]);
    } finally {
      authSpy.mockRestore();
      poolSpy.mockRestore();
    }
  });

  it("blocks external MCP calls with 403 when vault policy disables read-only access", async () => {
    const authSpy = vi.spyOn(syncService, "authenticate").mockResolvedValue({
      vaultId: "v-2",
      deviceId: "d-2",
      deviceName: "Cursor",
    });
    const poolSpy = vi.spyOn(dbConn, "getPool").mockReturnValue({
      query: vi.fn().mockResolvedValue({
        rows: [{ e2ee_enabled: false, mcp_readonly_enabled: false, mcp_scope: "30d", mcp_exclude_demo: true }],
      }),
    } as never);

    try {
      const err = await callMcpTool("lumina_search_memories", { query: "桂花" }, "tok").catch((e) => e);
      expect(err).toMatchObject({ statusCode: 403, code: "mcp_access_disabled" });
    } finally {
      authSpy.mockRestore();
      poolSpy.mockRestore();
    }
  });

  it("enforces persisted 7d scope and excludeDemo across search and get tools", async () => {
    const authSpy = vi.spyOn(syncService, "authenticate").mockResolvedValue({
      vaultId: "v-3",
      deviceId: "d-3",
      deviceName: "Cursor",
    });
    const queryMock = vi.fn(async (sql: string, params: unknown[]) => {
      if (sql.includes("FROM sync_vaults")) {
        return { rows: [{ e2ee_enabled: false, mcp_readonly_enabled: true, mcp_scope: "7d", mcp_exclude_demo: true }] };
      }
      if (sql.includes("JOIN sync_vaults")) {
        const id = params[1];
        if (id === "demo-1") {
          return {
            rows: [{
              id: "demo-1", title: "示例", content: "桂花示例", record_date: "2026-12-07",
              supplement: null, original: null, has_photo: false,
              e2ee_enabled: false, mcp_readonly_enabled: true, mcp_scope: "7d", mcp_exclude_demo: true,
            }],
          };
        }
        return {
          rows: [{
            id: "rec-old", title: "旧日散步", content: "桂花旧事", record_date: "2026-11-10",
            supplement: null, original: null, has_photo: false,
            e2ee_enabled: false, mcp_readonly_enabled: true, mcp_scope: "7d", mcp_exclude_demo: true,
          }],
        };
      }
      return {
        rows: [
          { id: "rec-recent", title: "前天桂花", content: "院子桂花飘香", record_date: "2026-12-06", supplement: null, original: null, has_photo: false },
          { id: "rec-old", title: "上月桂花", content: "上月桂花", record_date: "2026-11-10", supplement: null, original: null, has_photo: false },
          { id: "demo-1", title: "示例桂花", content: "示例桂花", record_date: "2026-12-07", supplement: null, original: null, has_photo: false },
        ],
      };
    });
    const poolSpy = vi.spyOn(dbConn, "getPool").mockReturnValue({ query: queryMock } as never);

    try {
      // Even if header asks for 'all', persisted '7d' cap cannot be widened.
      const searchRes = (await callMcpTool(
        "lumina_search_memories",
        { query: "桂花" },
        "tok",
        { headerScope: "all", today: "2026-12-08" },
      )) as { matches: { id: string }[]; appliedPolicy: { scope: string } };
      expect(searchRes.appliedPolicy.scope).toBe("7d");
      expect(searchRes.matches.map((m) => m.id)).toEqual(["rec-recent"]);

      const demoErr = await callMcpTool("lumina_get_memory", { id: "demo-1" }, "tok", { today: "2026-12-08" }).catch((e) => e);
      expect(demoErr).toMatchObject({ statusCode: 403, code: "mcp_demo_excluded" });

      const scopeErr = await callMcpTool("lumina_get_memory", { id: "rec-old" }, "tok", { today: "2026-12-08" }).catch((e) => e);
      expect(scopeErr).toMatchObject({ statusCode: 403, code: "mcp_scope_restricted" });
    } finally {
      authSpy.mockRestore();
      poolSpy.mockRestore();
    }
  });

  it("persists updated MCP policy to sync_vaults", async () => {
    const authSpy = vi.spyOn(syncService, "authenticate").mockResolvedValue({
      vaultId: "v-4",
      deviceId: "d-4",
      deviceName: "Web",
    });
    const queryMock = vi.fn().mockResolvedValue({
      rows: [{ mcp_readonly_enabled: true, mcp_scope: "7d", mcp_exclude_demo: false }],
    });
    const poolSpy = vi.spyOn(dbConn, "getPool").mockReturnValue({ query: queryMock } as never);

    try {
      const updated = await updateVaultMcpPolicy("tok", {
        readOnlyEnabled: true,
        scope: "7d",
        excludeDemo: false,
      });
      expect(updated).toEqual({ readOnlyEnabled: true, scope: "7d", excludeDemo: false });
      expect(queryMock).toHaveBeenCalledTimes(1);
    } finally {
      authSpy.mockRestore();
      poolSpy.mockRestore();
    }
  });
});

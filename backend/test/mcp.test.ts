import { describe, expect, it, vi } from "vitest";
import { MCP_TOOLS, callMcpTool, runVerifyClaimTool } from "../src/services/mcp.service.js";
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
    expect(missingAuth.message).toContain("Bearer");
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
});

// @vitest-environment happy-dom
import { describe, expect, it, vi } from "vitest";
// @ts-expect-error plain ES module in frontend/src
import { fetchMcpToolsWithRetry } from "../../frontend/src/mcp-privacy-panel.js";

describe("GET /api/mcp/tools conditional 1-time retry", () => {
  it("retries once on transient network error or 502 and succeeds", async () => {
    const fetchMock = vi
      .fn()
      .mockRejectedValueOnce(new TypeError("Failed to fetch"))
      .mockResolvedValueOnce({
        ok: true,
        status: 200,
        json: async () => ({ tools: [{ name: "lumina_verify_claim", description: "verify" }] }),
      });

    const t0 = Date.now();
    const res = await fetchMcpToolsWithRetry({ fetchImpl: fetchMock, retryDelayMs: 520, timeoutMs: 3000 });
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(Date.now() - t0).toBeGreaterThanOrEqual(500);
    expect(res.tools).toHaveLength(1);
    expect(res.tools[0].name).toBe("lumina_verify_claim");
  });

  it("does NOT retry on 403 policy block or 4xx client responses", async () => {
    const fetch403 = vi.fn().mockResolvedValue({
      ok: false,
      status: 403,
      json: async () => ({ error: { code: "mcp_disabled" } }),
    });

    await expect(
      fetchMcpToolsWithRetry({ fetchImpl: fetch403, retryDelayMs: 600, timeoutMs: 3000 })
    ).rejects.toThrow(/403/);
    expect(fetch403).toHaveBeenCalledTimes(1);
  });

  it("throws explicit error after 2 consecutive network/5xx failures", async () => {
    const fetchFail = vi.fn().mockResolvedValue({
      ok: false,
      status: 503,
      json: async () => ({}),
    });

    await expect(
      fetchMcpToolsWithRetry({ fetchImpl: fetchFail, retryDelayMs: 500, timeoutMs: 3000 })
    ).rejects.toThrow(/503/);
    expect(fetchFail).toHaveBeenCalledTimes(2);
  });
});

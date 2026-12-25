import type OpenAI from "openai";
import { describe, expect, it, vi } from "vitest";
import { z } from "zod";
import { config } from "../src/config.js";
import { DeepSeekProvider, parseJson, thinkingOverride } from "../src/providers/deepseek.provider.js";

describe("DeepSeekProvider thinking override & hot-standby failover", () => {
  it("selects provider-specific thinking-disable payload correctly", () => {
    expect(thinkingOverride("https://api.siliconflow.cn/v1", true)).toEqual({ enable_thinking: false });
    expect(thinkingOverride("https://open.bigmodel.cn/api/coding/paas/v4", true)).toEqual({
      thinking: { type: "disabled" },
    });
    expect(thinkingOverride("https://api.deepseek.com", true)).toEqual({
      thinking: { type: "disabled" },
    });
    expect(thinkingOverride("https://maas-api.antdigital.com/v1", true)).toEqual({
      thinking: { type: "disabled" },
    });
    expect(thinkingOverride("https://api.modelbest.cn/v1", true)).toEqual({});
    expect(thinkingOverride("https://api.siliconflow.cn/v1", false)).toEqual({});
  });

  it("fails over seamlessly to fallbackClient when primary client rejects with non-retryable or exhausted error", async () => {
    const origModel = config.AI_FALLBACK_MODEL;
    config.AI_FALLBACK_MODEL = "MiniCPM-V-4.7-35B-A3B";
    try {
      const primaryErr = Object.assign(new Error("insufficient balance"), { status: 402 });
      const primaryMock = {
        chat: {
          completions: {
            create: vi.fn(async () => {
              throw primaryErr;
            }),
          },
        },
      } as unknown as OpenAI;
      const fallbackMock = {
        chat: {
          completions: {
            create: vi.fn(async () => ({
              choices: [{ message: { content: "备用模型已接管并温柔回复。" } }],
            })),
          },
        },
      } as unknown as OpenAI;

      const provider = new DeepSeekProvider({
        client: primaryMock,
        fallbackClient: fallbackMock,
        visionClient: null,
        visionFallbackClient: null,
      });
      const text = await provider.text([{ role: "user", content: "今天有些累" }]);
      expect(text).toBe("备用模型已接管并温柔回复。");
      expect((fallbackMock.chat.completions.create as ReturnType<typeof vi.fn>).mock.calls[0]?.[0]).toMatchObject({
        model: "MiniCPM-V-4.7-35B-A3B",
      });
    } finally {
      config.AI_FALLBACK_MODEL = origModel;
    }
  });

  it("parses both raw JSON and markdown-fenced JSON cleanly", () => {
    const schema = z.object({ ok: z.boolean(), note: z.string() });
    expect(parseJson('{"ok": true, "note": "plain"}', schema)).toEqual({ ok: true, note: "plain" });
    expect(parseJson('```json\n{"ok": true, "note": "fenced"}\n```', schema)).toEqual({
      ok: true,
      note: "fenced",
    });
  });
});

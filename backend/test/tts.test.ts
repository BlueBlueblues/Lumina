import { describe, expect, it, vi } from "vitest";
import { config } from "../src/config.js";
import { ttsSpeakRequestSchema } from "../src/schemas/lumina.schema.js";
import { sanitizeTtsText, synthesizeSpeech } from "../src/services/tts.service.js";

describe("dual-provider TTS service (MiniMax primary + SiliconFlow CosyVoice2 fallback)", () => {
  it("uses MiniMax speech-2.6-turbo primary when available and decodes hex MP3 audio", async () => {
    const sampleMp3 = Buffer.alloc(512, 0xab);
    const origPrimaryKey = config.TTS_PRIMARY_API_KEY;
    config.TTS_PRIMARY_API_KEY = "test-mm-key";
    try {
      const fetchMock = vi.fn(async (url: string | URL, init?: RequestInit) => {
        expect(String(url)).toContain("/t2a_v2");
        const body = JSON.parse(String(init?.body));
        expect(body.model).toBe("speech-2.6-turbo");
        expect(body.voice_setting.voice_id).toBe("female-shaonv");
        return new Response(
          JSON.stringify({
            base_resp: { status_code: 0, status_msg: "success" },
            data: { audio: sampleMp3.toString("hex") },
          }),
          { status: 200 },
        );
      });
      const out = await synthesizeSpeech(
        { text: "**慢一点说**没关系，我在。", scene: "shiguang", speed: 0.98 },
        { fetchFn: fetchMock as unknown as typeof fetch },
      );
      expect(out.provider).toBe("minimax");
      expect(out.model).toBe("speech-2.6-turbo");
      expect(out.audio.length).toBe(512);
    } finally {
      config.TTS_PRIMARY_API_KEY = origPrimaryKey;
    }
  });

  it("falls back automatically to SiliconFlow CosyVoice2-0.5B when MiniMax fails", async () => {
    const fallbackBytes = Buffer.alloc(640, 0xcd);
    const origPrimary = config.TTS_PRIMARY_API_KEY;
    const origFallback = config.TTS_FALLBACK_API_KEY;
    config.TTS_PRIMARY_API_KEY = "test-mm-key";
    config.TTS_FALLBACK_API_KEY = "test-sf-key";
    try {
      const calls: Array<{ url: string; body: Record<string, unknown> }> = [];
      const fetchMock = vi.fn(async (url: string | URL, init?: RequestInit) => {
        const body = JSON.parse(String(init?.body));
        calls.push({ url: String(url), body });
        if (String(url).includes("/t2a_v2")) {
          return new Response(JSON.stringify({ base_resp: { status_code: 1004, status_msg: "rate_limit" } }), {
            status: 200,
          });
        }
        return new Response(fallbackBytes, { status: 200, headers: { "Content-Type": "audio/mpeg" } });
      });
      const out = await synthesizeSpeech(
        { text: "桂花树下那张照片是舅舅拍的。", scene: "recall", speed: 0.95 },
        { fetchFn: fetchMock as unknown as typeof fetch },
      );
      expect(calls).toHaveLength(2);
      expect(calls[0]?.body).toMatchObject({ voice_setting: { voice_id: "female-yujie" } });
      expect(calls[1]?.url).toContain("/audio/speech");
      expect(calls[1]?.body).toMatchObject({
        model: "FunAudioLLM/CosyVoice2-0.5B",
        voice: "FunAudioLLM/CosyVoice2-0.5B:anna",
      });
      expect(out.provider).toBe("siliconflow");
      expect(out.audio.length).toBe(640);
    } finally {
      config.TTS_PRIMARY_API_KEY = origPrimary;
      config.TTS_FALLBACK_API_KEY = origFallback;
    }
  });

  it("throws 502 AppError when all configured TTS providers fail", async () => {
    const origPrimary = config.TTS_PRIMARY_API_KEY;
    const origFallback = config.TTS_FALLBACK_API_KEY;
    config.TTS_PRIMARY_API_KEY = "test-mm-key";
    config.TTS_FALLBACK_API_KEY = "test-sf-key";
    try {
      const fetchMock = vi.fn(async () => new Response("upstream error", { status: 503 }));
      await expect(
        synthesizeSpeech(
          { text: "测试全部失败兜底", scene: "shiguang", speed: 1 },
          { fetchFn: fetchMock as unknown as typeof fetch },
        ),
      ).rejects.toMatchObject({ statusCode: 502, code: "tts_upstream_error" });
    } finally {
      config.TTS_PRIMARY_API_KEY = origPrimary;
      config.TTS_FALLBACK_API_KEY = origFallback;
    }
  });

  it("sanitizes markdown noise cleanly before synthesis", () => {
    expect(sanitizeTtsText("### **今日回顾**\n> 记得 `晚上7点` 喝热茶。")).toBe("今日回顾 记得 晚上7点 喝热茶。");
  });

  it("enforces schema bounds on empty and overlong text", () => {
    expect(ttsSpeakRequestSchema.safeParse({ text: "   " }).success).toBe(false);
    expect(ttsSpeakRequestSchema.safeParse({ text: "字".repeat(451) }).success).toBe(false);
    expect(ttsSpeakRequestSchema.safeParse({ text: "今天窗边风很轻。", scene: "recall" }).success).toBe(true);
  });
});

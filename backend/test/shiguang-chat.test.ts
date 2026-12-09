import { describe, expect, it, vi } from "vitest";
import { chatWithShiguang, streamChatWithShiguang } from "../src/services/shiguang-chat.service.js";
import { shiguangChatRequestSchema } from "../src/schemas/lumina.schema.js";

describe("shiguang soul + rules chat service", () => {
  it("injects dynamic context and returns warm soul-aligned reply", async () => {
    const completeJson = vi.fn(async (messages) => {
      const sys = messages[0]?.content ?? "";
      expect(sys).toContain("深夜 23:20");
      expect(sys).toContain("细雨");
      expect(sys).toContain("你是住在《光影志》里的拾光");
      return {
        reply: "忙到这么晚，先喘口气吧。窗外正下着细雨，喝口热水歇一会儿，有什么想说的我听着。",
        state: "care",
      };
    });

    const input = shiguangChatRequestSchema.parse({
      message: "今天又忙到现在，好累啊",
      context: { timeOfDay: "深夜 23:20", pondWeather: "细雨" },
    });
    const out = await chatWithShiguang(input, { completeJson });
    expect(out.state).toBe("care");
    expect(out.reply).toContain("细雨");
  });

  it("forcibly overrides state to stop when rejectedCount > 0 and strips clinical labels", async () => {
    const completeJson = vi.fn(async () => ({
      reply: "先别担心抑郁症，这句话有出处。",
      state: "verified",
    }));

    const input = shiguangChatRequestSchema.parse({
      message: "帮我核对那天是不是下雨",
      toolContext: { intent: "memory_verify", rejectedCount: 2 },
    });
    const out = await chatWithShiguang(input, { completeJson });
    expect(out.state).toBe("stop");
    expect(out.reply).not.toContain("抑郁");
  });
});

describe("streamChatWithShiguang SSE streaming", () => {
  it("streams decoded reply deltas progressively and emits finalized response", async () => {
    async function* fakeStream() {
      yield '{"reply":"今晚风';
      yield '挺轻的，慢慢\\n';
      yield '喝杯热茶吧。","state":"care"}';
    }
    const input = shiguangChatRequestSchema.parse({ message: "今晚风好大" });
    const events: Array<{ type: string; text?: string; data?: { reply: string; state: string } }> = [];
    for await (const ev of streamChatWithShiguang(input, undefined, { streamText: fakeStream })) {
      events.push(ev);
    }
    const deltas = events.filter((e) => e.type === "delta").map((e) => e.text).join("");
    const done = events.find((e) => e.type === "done")?.data;
    expect(events.filter((e) => e.type === "delta").length).toBeGreaterThanOrEqual(1);
    expect(deltas).toBe("今晚风挺轻的，慢慢\n喝杯热茶吧。");
    expect(done?.state).toBe("care");
    expect(done?.reply).toBe("今晚风挺轻的，慢慢\n喝杯热茶吧。");
  });

  it("scrubs clinical labels across chunk boundaries and enforces stop when rejectedCount > 0", async () => {
    async function* fakeStream() {
      yield '{"reply":"这阵子只是有些精神';
      yield '分裂样波动，核对后先放这儿。","state":"verified"}';
    }
    const input = shiguangChatRequestSchema.parse({
      message: "帮我核对",
      toolContext: { intent: "memory_verify", rejectedCount: 1 },
    });
    const events: Array<{ type: string; text?: string; data?: { reply: string; state: string } }> = [];
    for await (const ev of streamChatWithShiguang(input, undefined, { streamText: fakeStream })) {
      events.push(ev);
    }
    const streamed = events.filter((e) => e.type === "delta").map((e) => e.text).join("");
    const done = events.find((e) => e.type === "done")?.data;
    expect(streamed).not.toContain("精神分裂");
    expect(done?.reply).not.toContain("精神分裂");
    expect(done?.state).toBe("stop");
  });
});

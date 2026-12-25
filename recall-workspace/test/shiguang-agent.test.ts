// @vitest-environment happy-dom
import { describe, expect, it, vi } from "vitest";
// @ts-expect-error Browser ES module also loaded directly by the journal shell.
import { classifyIntent, runShiguangTurn } from "../../frontend/src/agent/shiguang-agent.js";

function makeRecords() {
  const now = new Date("2026-12-08T12:00:00Z").getTime();
  const DAY = 86_400_000;
  const recs = [];
  for (let d = 14; d >= 4; d--) {
    recs.push({
      id: `mood-${d}`,
      ts: new Date(now - d * DAY).toISOString(),
      note: `第${d}天散步，天气温和。`,
      mood: { valence: 0.45, arousal: 0.1, label: "平和" },
    });
  }
  for (let d = 2; d >= 0; d--) {
    recs.push({
      id: `low-${d}`,
      ts: new Date(now - d * DAY).toISOString(),
      note: `最近第${d}天有点疲惫。`,
      mood: { valence: -0.65, arousal: -0.35, label: "低落" },
    });
  }
  recs.push({
    id: "oral-basket",
    ts: "2026-11-20T09:00:00Z",
    kind: "oral",
    oralStories: [
      {
        id: "s1",
        speaker: "外婆",
        recordedAt: "2026-12-01",
        answers: { whoTook: "舅舅拍的", vivid: "门前竹篮里放着桂花" },
        note: "那天刚下过小雨，我拎着竹篮站在门口。",
      },
      {
        id: "s2",
        speaker: "妈妈",
        recordedAt: "2026-12-02",
        answers: { whoElse: "表弟在跑" },
        note: "没有下雨呀，太阳挺大的，竹篮里是苹果。",
      },
    ],
  });
  return recs;
}

describe("shiguang Personal Agent orchestrator", () => {
  it("routes queries cleanly across chat, emotion, scan, interview, and verification intents", () => {
    expect(classifyIntent("今天好累啊，陪我聊聊")).toBe("chat");
    expect(classifyIntent("我最近一周情绪怎么样？")).toBe("emotion_review");
    expect(classifyIntent("看看家里还有哪段口述还没讲完")).toBe("family_scan");
    expect(classifyIntent("帮我列周末问外婆的追问问题")).toBe("interview_prep");
    expect(classifyIntent("竹篮里外婆和妈妈说法有什么不一样？")).toBe("memory_verify");
  });

  it("uses shiguang soul chat for warm emotional companionship without robotic phrasing", async () => {
    const fetchMock = vi.fn(async (url: string) => {
      expect(url).toBe("/api/lumina/shiguang/chat");
      return new Response(JSON.stringify({
        reply: "忙了一整天肯定累坏了，先靠着歇会儿，不用急着说什么。",
        state: "care",
      }), { status: 200 });
    });
    const res = await runShiguangTurn({
      query: "今天好累啊",
      records: makeRecords(),
      context: { timeOfDay: "深夜 23:15", pondWeather: "夜雨绵绵" },
      fetchImpl: fetchMock,
    });
    expect(res.intent).toBe("chat");
    expect(res.state).toBe("care");
    expect(res.reply).not.toMatch(/本机|单人孤证|系统绝不/);
  });

  it("computes local emotion sparkline with 0 uploaded bytes and grounded historical anchor", async () => {
    const records = makeRecords();
    const res = await runShiguangTurn({
      query: "我最近情绪怎么样？",
      records,
      mode: "local",
      now: new Date("2026-12-08T12:00:00Z"),
    });
    expect(res.state).toBe("care");
    expect(res.modeUsed).toBe("local");
    expect(res.traceSummary.sentBytes).toBe(0);
    expect(res.sparkline?.series.length).toBeGreaterThanOrEqual(8);
    expect(res.quotes[0]?.quote).toContain("散步");
    expect(res.reply).not.toMatch(/本机|检测到/);
  });

  it("generates grounded 3-question elder interview guide with no duplicate action buttons", async () => {
    const records = makeRecords();
    const res = await runShiguangTurn({
      query: "帮我准备问外婆的问题",
      records,
      mode: "local",
      activeMemoryId: "oral-basket",
    });
    expect(res.intent).toBe("interview_prep");
    expect(res.cards[0]?.questions.length).toBe(3);
    expect(res.cards[0]?.questions[0]).toContain("外婆");
    expect(res.cards[0]?.memoryId).toBe("oral-basket");
    // Must not duplicate "打开家庭追问卡" in actions when card already owns it
    expect(res.actions).toEqual([]);
    expect(res.reply).not.toMatch(/本机|系统绝不代写/);
  });

  it("runs local search seamlessly when offline", async () => {
    const records = makeRecords();
    const res = await runShiguangTurn({
      query: "竹篮",
      records,
      online: false,
    });
    expect(res.state).toBe("offline");
    expect(res.modeUsed).toBe("local");
    expect(res.traceSummary.sentBytes).toBe(0);
    expect(res.quotes.length).toBeGreaterThanOrEqual(1);
    expect(res.quotes.some((q: { speaker?: string }) => q.speaker === "外婆")).toBe(true);
  });

  it("runs end-cloud evidence tool loop and switches to stop when rejected > 0, verified when clean", async () => {
    const records = makeRecords();
    const makeFetch = (includeHallucinatedQuote: boolean) => vi.fn(async (url: string, init?: RequestInit) => {
      const body = JSON.parse(String(init?.body || "{}"));
      if (url.endsWith("/lumina/shiguang/chat")) {
        return new Response(JSON.stringify({
          reply: includeHallucinatedQuote
            ? "有一句在旧记里没找到原文，我先拦下啦。"
            : "外婆和妈妈的说法我都摆在下面了，点一下就能翻回原话。",
          state: includeHallucinatedQuote ? "stop" : "verified",
        }), { status: 200 });
      }
      if (url.endsWith("/start")) {
        return new Response(JSON.stringify({
          sessionId: "sess-1",
          phase: "tools",
          calls: [{ id: "c1", name: "search_memories", args: { terms: ["竹篮"], limit: 5 } }],
        }), { status: 200 });
      }
      if (body.results?.[0]?.callId === "c1") {
        expect(typeof body.results[0].result.total).toBe("number");
        return new Response(JSON.stringify({
          sessionId: "sess-1",
          phase: "tools",
          calls: [{ id: "c2", name: "get_memory", args: { id: "oral-basket" } }],
        }), { status: 200 });
      }
      const comparisons: any[] = [
        {
          memoryId: "oral-basket",
          clueId: "c1",
          sourceField: "oral:外婆:2026-12-01",
          status: "supported",
          sources: [{ field: "oral:外婆:2026-12-01", quote: "那天刚下过小雨，我拎着竹篮站在门口。" }],
        },
        {
          memoryId: "oral-basket",
          clueId: "c1",
          sourceField: "oral:妈妈:2026-12-02",
          status: "conflict",
          sources: [{ field: "oral:妈妈:2026-12-02", quote: "没有下雨呀，太阳挺大的，竹篮里是苹果。" }],
        },
      ];
      if (includeHallucinatedQuote) {
        comparisons.push({
          memoryId: "oral-basket",
          clueId: "c1",
          status: "supported",
          sources: [{ field: "user_note", quote: "系统编造的一句话" }],
        });
      }
      return new Response(JSON.stringify({
        phase: "done",
        result: {
          clues: [{ id: "c1", text: "竹篮那天是否下雨" }],
          comparisons,
          candidates: [{ memoryId: "oral-basket", supported: 1, conflicts: 1, complete: false }],
          status: "uncertain",
          clarification: null,
          checkedQuotes: 2,
          rejected: includeHallucinatedQuote ? 1 : 0,
        },
      }), { status: 200 });
    });

    const cleanRes = await runShiguangTurn({
      query: "竹篮那天有没有下雨？",
      records,
      mode: "cloud",
      online: true,
      fetchImpl: makeFetch(false),
    });
    expect(cleanRes.state).toBe("verified");
    expect(cleanRes.traceSummary.sentBytes).toBeGreaterThan(0);
    expect(cleanRes.traceSummary.accepted).toBe(2);
    expect(cleanRes.traceSummary.rejected).toBe(0);
    expect(cleanRes.quotes.map((q: { speaker?: string }) => q.speaker)).toEqual(["外婆", "妈妈"]);

    const blockedRes = await runShiguangTurn({
      query: "竹篮那天有没有下雨？",
      records,
      mode: "cloud",
      online: true,
      fetchImpl: makeFetch(true),
    });
    expect(blockedRes.state).toBe("stop");
    expect(blockedRes.traceSummary.rejected).toBeGreaterThan(0);
  });

  it("guides users to load family oral demo with 0 uploaded bytes when no oral records exist", async () => {
    const fetchMock = vi.fn();
    const res = await runShiguangTurn({
      query: "看看家里还有哪段口述还没讲完或有冲突",
      records: [{ id: "plain-1", ts: "2026-12-07T08:00:00Z", note: "喝了杯热豆浆。" }],
      mode: "cloud",
      online: true,
      fetchImpl: fetchMock,
    });
    expect(res.intent).toBe("family_scan");
    expect(res.traceSummary.sentBytes).toBe(0);
    expect(fetchMock).not.toHaveBeenCalled();
    expect(res.actions.some((a: { type: string }) => a.type === "load_family_demo")).toBe(true);
  });

  it("streams progressive chat deltas via /api/lumina/shiguang/chat/stream when onDelta is provided", async () => {
    const encoder = new TextEncoder();
    const ssePayload = [
      'event: delta\ndata: {"text":"先喝口"}\n\n',
      'event: delta\ndata: {"text":"热茶吧。"}\n\n',
      'event: done\ndata: {"reply":"先喝口热茶吧。","state":"care"}\n\n',
    ];
    const fetchMock = vi.fn(async (url: string) => {
      expect(url).toBe("/api/lumina/shiguang/chat/stream");
      const stream = new ReadableStream({
        start(controller) {
          for (const chunk of ssePayload) controller.enqueue(encoder.encode(chunk));
          controller.close();
        },
      });
      return new Response(stream, {
        status: 200,
        headers: { "Content-Type": "text/event-stream; charset=utf-8" },
      });
    });

    const partials: string[] = [];
    const res = await runShiguangTurn({
      query: "今天有点累",
      records: [],
      mode: "cloud",
      online: true,
      onDelta: (text: string) => partials.push(text),
      fetchImpl: fetchMock,
    });
    expect(partials).toEqual(["先喝口", "先喝口热茶吧。"]);
    expect(res.reply).toBe("先喝口热茶吧。");
    expect(res.state).toBe("care");
  });
  it("routes natural daily recall questions to memory_verify and finds freshly saved notes", async () => {
    const records = [
      ...makeRecords(),
      { id: "dinner-today", ts: "2026-12-16T19:00:00Z", kind: "text", note: "今天晚饭吃了饺子，配了一碗紫菜蛋花汤。" },
    ];
    expect(classifyIntent("我晚饭吃了什么？", { records })).toBe("memory_verify");
    expect(classifyIntent("我昨晚和朋友去了哪？", { records })).toBe("memory_verify");
    const res = await runShiguangTurn({
      query: "我晚饭吃了什么？",
      records,
      mode: "local",
    });
    expect(res.intent).toBe("memory_verify");
    expect(res.quotes.some((q: { quote: string }) => q.quote.includes("饺子"))).toBe(true);
  });

  it("prefers oral story quotes over mood labels during local fallback search", async () => {
    const records = [
      {
        id: "oral-osmanthus-1",
        ts: "2026-12-14T15:00:00Z",
        kind: "oral",
        note: "[外婆 · 2026-12-14 口述] 桂花树下老照片",
        mood: { label: "偏雀跃·中等", color: "#f2cf96" },
        oralStories: [
          {
            speaker: "外婆",
            recordedAt: "2026-12-14",
            note: "桂花树下这张是舅舅拿海鸥胶片机拍的，那天刚下过小雨。",
          },
        ],
      },
    ];
    const res = await runShiguangTurn({
      query: "桂花树下老照片是谁拍的？",
      records,
      mode: "local",
      online: false,
    });
    expect(res.quotes.length).toBeGreaterThan(0);
    expect(res.quotes[0]?.quote).toContain("海鸥胶片机");
    expect(res.quotes.some((q: { quote: string }) => q.quote.includes("偏雀跃"))).toBe(false);
  });

  it("recalls specific person/place quotes on compound emotion_review queries offline", async () => {
    const records = [
      {
        id: "rec-mood-1",
        ts: "2026-12-14T20:00:00.000Z",
        note: "满街落叶像下雨，散步回来心情平静了许多。",
        mood: { label: "平静", valence: 0.25, arousal: 0.3 },
      },
      {
        id: "rec-xiaolin-1",
        ts: "2026-11-30T17:30:00.000Z",
        note: "周五傍晚和小林去河边看晚霞，风很轻。",
        mood: { label: "愉快", valence: 0.65, arousal: 0.5 },
      },
    ];
    const turn = await runShiguangTurn({
      query: "最近我心情怎么样？还记得和小林去河边那次吗？",
      records,
      mode: "local",
      online: false,
      now: new Date("2026-12-15T12:00:00.000Z"),
    });
    expect(turn.intent).toBe("emotion_review");
    expect(turn.quotes.some((q: { quote: string }) => q.quote.includes("小林"))).toBe(true);
    expect(turn.reply).toContain("小林");
  });

  it("handles creative blessing requests without crashing or pulling unrelated park notes", () => {
    const records = [
      { id: "park-1", ts: "2026-12-10T10:00:00.000Z", note: "今天去公园散步捡到一片黄色银杏叶，夹在书里。" },
    ];
    expect(
      classifyIntent("我今天在公园捡到一片黄色的银杏叶，想留作书签。你能给我一句简短的寄语吗？", { records }),
    ).toBe("chat");
  });

  it("routes non-empty record fallback questions through searchLocalMemories without ReferenceError", () => {
    const records = [
      {
        id: "dumpling-1",
        ts: "2026-12-01T18:00:00.000Z",
        kind: "oral",
        oralStories: [
          { speaker: "奶奶", recordedAt: "2026-12-01", note: "腊月包冻饺子是韭菜猪肉馅的。" },
          { speaker: "爸爸", recordedAt: "2026-12-02", note: "腊月包冻饺子是白菜馅的。" },
        ],
      },
    ];
    expect(
      classifyIntent("腊月包冻饺子的回忆里，奶奶和爸爸各自的记忆有什么不同？", { records }),
    ).toBe("memory_verify");
  });

  it("handles question marks safely when records are empty", () => {
    expect(classifyIntent("我养过小猫吗？", { records: [] })).toBe("chat");
  });
});

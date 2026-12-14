// @vitest-environment happy-dom
import { afterEach, describe, expect, it, vi } from "vitest";
import { createApp, nextTick, type App } from "vue";
import Workspace from "../src/Workspace.vue";
import {
  checkCardFreshness,
  computeMemoryFingerprint,
  listRecallCards,
  saveRecallCard,
  setRecallCardsEphemeral,
  type SavedRecallCard,
} from "../src/recall-cards";
import { cancelBrowserOnnxEmbedder, enableBrowserOnnxEmbedder, resetBrowserOnnxEmbedderCache } from "../src/onnx-embedder";
let app: App | undefined;
function mount() { document.body.innerHTML = '<div id="test-root"></div>'; app=createApp(Workspace);app.mount(document.querySelector("#test-root")!); }
afterEach(()=>{app?.unmount();vi.unstubAllGlobals();delete window.LuminaRecords;window.localStorage.clear();});
function input(selector:string,value:string) { const el=document.querySelector<HTMLInputElement>(selector)!;el.value=value;el.dispatchEvent(new Event("input",{bubbles:true})); }
describe("evidence workspace interaction",()=>{
  it("finds and displays original text locally without calling the AI service", async () => {
    const fetcher = vi.fn();
    vi.stubGlobal("fetch", fetcher);
    window.LuminaRecords = { list: () => [
      { id: "original", note: "和小林去了河边。", final: "AI 整理文案。" },
      { id: "generated", final: "和小林去了河边。", facts: { scene: "河边" } },
    ] };
    mount();
    input("#er-query", "河边");
    await nextTick();
    document.querySelector<HTMLButtonElement>("#erLocalSearchBtn")!.click();
    await vi.waitFor(() => expect(document.querySelector(".er-local-record p")?.textContent).toBe("和小林去了河边。"));
    expect(document.querySelectorAll(".er-local-record")).toHaveLength(1);
    expect(document.querySelector(".er-local-results")?.textContent).not.toContain("AI 整理文案");
    expect(fetcher).not.toHaveBeenCalled();
  });

  it("promotes local search when offline and submits to local search with 0 network calls", async () => {
    const fetcher = vi.fn();
    vi.stubGlobal("fetch", fetcher);
    const origOnline = navigator.onLine;
    Object.defineProperty(navigator, "onLine", { value: false, configurable: true });
    window.LuminaRecords = { list: () => [{ id: "off-1", ts: "2026-11-11T15:00:00+08:00", note: "桂花树下老照片" }] };
    try {
      mount();
      window.dispatchEvent(new Event("offline"));
      await nextTick();
      expect(document.querySelector("#erLocalSearchBtn")?.className).toContain("er-primary");
      input("#er-query", "桂花");
      await nextTick();
      document.querySelector("form")!.dispatchEvent(new Event("submit", { cancelable: true, bubbles: true }));
      await vi.waitFor(() => expect(document.querySelector(".er-local-record p")?.textContent).toContain("桂花树下老照片"));
      expect(fetcher).not.toHaveBeenCalled();
    } finally {
      Object.defineProperty(navigator, "onLine", { value: origOnline, configurable: true });
    }
  });
  it("shows an honest empty state without sending empty local records",async()=>{
    const fetcher=vi.fn();vi.stubGlobal("fetch",fetcher);window.LuminaRecords={list:()=>[]};mount();input("#er-query","河边");await nextTick();document.querySelector("form")!.dispatchEvent(new Event("submit",{cancelable:true,bubbles:true}));await vi.waitFor(()=>expect(document.body.textContent).toContain("这台设备还没有记录"));expect(fetcher).not.toHaveBeenCalled();
  });
  it("distinguishes an unavailable storage bridge from an empty journal", async () => {
    delete window.LuminaRecords;
    const fetcher = vi.fn();
    vi.stubGlobal("fetch", fetcher);
    mount();
    input("#er-query", "竹篮");
    await nextTick();
    document.querySelector<HTMLButtonElement>("#erLocalSearchBtn")!.click();
    await vi.waitFor(() => expect(document.querySelector(".er-error")?.textContent).toContain("本机数据暂时无法读取"));
    expect(document.body.textContent).not.toContain("这台设备还没有可查的原文");
    expect(fetcher).not.toHaveBeenCalled();
  });
  it("executes local tools, displays original evidence, and starts a new search after correction",async()=>{
    window.LuminaRecords={list:()=>[{id:"test-river",ts:"2025-09-25T18:00:00+08:00",note:"和小林去了河边。"}]};
    const fetcher=vi.fn(async (_url: unknown,init:RequestInit)=>{
      const body=JSON.parse(String(init.body));let data;
      if(body.query)data={sessionId:"test-session",phase:"tools",calls:[{id:"search1",name:"search_memories",args:{terms:["河边"],limit:8}}]};
      else if(body.results[0].result.matches)data={sessionId:"test-session",phase:"tools",calls:[{id:"read1",name:"get_memory",args:{id:"test-river"}}]};
      else data={phase:"done",result:{clues:[{id:"c1",text:"去了河边"}],comparisons:[{memoryId:"test-river",clueId:"c1",status:"supported",sources:[{field:"user_note",quote:"和小林去了河边。"}]}],candidates:[{memoryId:"test-river",supported:1,conflicts:0,complete:true}],status:"matched",clarification:null,rejected:0,checkedQuotes:1}};
      return new Response(JSON.stringify(data),{status:200});
    });vi.stubGlobal("fetch",fetcher);mount();input("#er-query","河边");await nextTick();document.querySelector("form")!.dispatchEvent(new Event("submit",{cancelable:true,bubbles:true}));
    await vi.waitFor(()=>expect(document.body.textContent).toContain("一条记录与当前线索吻合"));
    expect(document.body.textContent).toContain("已核对逐字引用");expect(document.body.textContent).toContain("search_memories");expect(document.querySelectorAll(".er-panel")).toHaveLength(3);
    input("#er-correction","更确定是小林");await nextTick();document.querySelector(".er-refine form")!.dispatchEvent(new Event("submit",{cancelable:true,bubbles:true}));
    await vi.waitFor(()=>expect(fetcher).toHaveBeenCalledTimes(6));
    const starts=fetcher.mock.calls.map(call=>JSON.parse(String(call[1].body))).filter(body=>body.query);expect(starts).toHaveLength(2);expect(starts[1].corrections).toEqual(["更确定是小林"]);
    expect(window.LuminaRecords.list()[0].note).toBe("和小林去了河边。");
  });
  it("shows errors instead of pretending an AI request succeeded",async()=>{
    window.LuminaRecords={list:()=>[{id:"x",note:"河边"}]};vi.stubGlobal("fetch",vi.fn(async()=>new Response(JSON.stringify({error:{message:"模型暂不可用"}}),{status:502})));mount();input("#er-query","河边");await nextTick();document.querySelector("form")!.dispatchEvent(new Event("submit",{cancelable:true,bubbles:true}));await vi.waitFor(()=>expect(document.body.textContent).toContain("模型暂不可用"));expect(document.body.textContent).toContain("这次没有生成结论");expect(document.querySelector(".er-verdict")).toBeNull();
  });

  it("renders real-time AI thinking steps and supports optional browser ONNX semantic toggle", async () => {
    window.LuminaRecords = {
      list: () => [{ id: "oov-1", ts: "2025-07-04T10:20:00+08:00", note: "上午去口腔科处理阻生齿，回来腮帮子鼓起来了。" }],
    };
    const fakeEmbedCalls: string[] = [];
    (globalThis as Record<string, unknown>).__LUMINA_TRANSFORMERS_LOADER__ = async () => ({
      env: {},
      pipeline: async () => async (text: string) => {
        fakeEmbedCalls.push(text);
        return { data: new Float32Array([text.includes("智齿") || text.includes("阻生齿") ? 1 : 0.1, 0.2]) };
      },
    });
    const fetcher = vi.fn(async (_url: unknown, init: RequestInit) => {
      const body = JSON.parse(String(init.body));
      let data;
      if (body.query) data = { sessionId: "s-onnx", phase: "tools", calls: [{ id: "c1", name: "search_memories", args: { terms: ["拔智齿"], limit: 5 } }] };
      else if (body.results[0].result.matches) data = { sessionId: "s-onnx", phase: "tools", calls: [{ id: "c2", name: "get_memory", args: { id: "oov-1" } }] };
      else data = { phase: "done", result: { clues: [{ id: "q1", text: "拔智齿" }], comparisons: [{ memoryId: "oov-1", clueId: "q1", status: "supported", sources: [{ field: "user_note", quote: "处理阻生齿" }] }], candidates: [{ memoryId: "oov-1", supported: 1, conflicts: 0, complete: true }], status: "matched", clarification: null, rejected: 0, checkedQuotes: 1 } };
      return new Response(JSON.stringify(data), { status: 200 });
    });
    vi.stubGlobal("fetch", fetcher);
    mount();
    const onnxBtn = document.querySelector<HTMLButtonElement>(".er-onnx-btn")!;
    onnxBtn.click();
    await vi.waitFor(() => expect(document.body.textContent).toContain("已启用 ONNX 语义"));

    input("#er-query", "拔智齿");
    await nextTick();
    document.querySelector("form")!.dispatchEvent(new Event("submit", { cancelable: true, bubbles: true }));
    await vi.waitFor(() => expect(document.querySelector(".er-thinking")).not.toBeNull());
    await vi.waitFor(() => expect(document.body.textContent).toContain("一条记录与当前线索吻合"));
    expect(fakeEmbedCalls.length).toBeGreaterThan(0);
    expect(document.querySelectorAll(".er-step.done").length).toBe(4);

    // Disable cleanly back to zero-model mode
    onnxBtn.click();
    await nextTick();
    expect(document.body.textContent).toContain("端侧 ONNX 语义增强");
    delete (globalThis as Record<string, unknown>).__LUMINA_TRANSFORMERS_LOADER__;
  });

  it("fills quick clue pills, jumps & highlights exact quote in full source, and suggests ONNX on zero hits", async () => {
    window.LuminaRecords = {
      list: () => [{ id: "hl-1", ts: "2025-10-03T19:00:00+08:00", note: "晚上在阳台吹风，听到楼下有人弹吉他。" }],
    };
    const fetcher = vi.fn(async (_url: unknown, init: RequestInit) => {
      const body = JSON.parse(String(init.body));
      if (body.query && String(body.query).includes("阳台弹吉他")) {
        return new Response(JSON.stringify({ sessionId: "s-hl", phase: "tools", calls: [{ id: "t1", name: "get_memory", args: { id: "hl-1" } }] }), { status: 200 });
      }
      if (body.sessionId === "s-hl") {
        return new Response(JSON.stringify({
          phase: "done",
          result: {
            clues: [{ id: "q1", text: "阳台弹吉他" }],
            comparisons: [{ memoryId: "hl-1", clueId: "q1", status: "supported", sources: [{ field: "user_note", quote: "听到楼下有人弹吉他" }] }],
            candidates: [{ memoryId: "hl-1", supported: 1, conflicts: 0, complete: true }],
            status: "matched",
            clarification: null,
            rejected: 0,
            checkedQuotes: 1,
          },
        }), { status: 200 });
      }
      if (body.query && String(body.query).includes("去滑雪")) {
        return new Response(JSON.stringify({
          phase: "done",
          result: { clues: [{ id: "q2", text: "滑雪" }], comparisons: [], candidates: [], status: "no_match", clarification: null, rejected: 0, checkedQuotes: 0 },
        }), { status: 200 });
      }
      return new Response(JSON.stringify({
        phase: "done",
        result: { clues: [{ id: "q0", text: String(body.query || "示例") }], comparisons: [], candidates: [], status: "no_evidence", clarification: null, rejected: 0, checkedQuotes: 0 },
      }), { status: 200 });
    });
    vi.stubGlobal("fetch", fetcher);
    mount();

    const pill = document.querySelector<HTMLButtonElement>(".er-quick-pill")!;
    pill.click();
    await nextTick();
    expect(document.querySelector<HTMLTextAreaElement>("#er-query")!.value.length).toBeGreaterThan(3);
    await vi.waitFor(() => expect(fetcher).toHaveBeenCalledTimes(1));
    await vi.waitFor(() => expect(document.querySelector<HTMLButtonElement>(".er-primary")?.disabled).toBe(false));

    input("#er-query", "阳台弹吉他");
    await nextTick();
    document.querySelector("form")!.dispatchEvent(new Event("submit", { cancelable: true, bubbles: true }));
    await vi.waitFor(() => expect(document.querySelector(".er-quote-jump")).not.toBeNull());

    document.querySelector<HTMLButtonElement>(".er-quote-jump")!.click();
    await nextTick();
    expect(document.querySelector<HTMLDetailsElement>(".er-original")!.open).toBe(true);
    expect(document.querySelector(".er-quote-hl")?.textContent).toBe("听到楼下有人弹吉他");

    input("#er-query", "去滑雪");
    await nextTick();
    document.querySelector("form")!.dispatchEvent(new Event("submit", { cancelable: true, bubbles: true }));
    await vi.waitFor(() => expect(document.querySelector(".er-onnx-suggest")).not.toBeNull());
  });


  it("renders offline voice dictation trigger in Recall search and stays compatible with Vue v-model", async () => {
    window.LuminaRecords = { list: () => [{ id: "v1", note: "测试语音线索" }] };
    mount();
    const vbtn = document.querySelector<HTMLButtonElement>("#erVoiceBtn");
    expect(vbtn).not.toBeNull();
    expect(vbtn!.textContent).toContain("语音说线索");
    const ta = document.querySelector<HTMLTextAreaElement>("#er-query")!;
    ta.value = "上周和小林在河边";
    ta.dispatchEvent(new Event("input", { bubbles: true }));
    await nextTick();
    expect(ta.value).toBe("上周和小林在河边");
  });

  it("checks recall card freshness across valid, modified, and deleted source states", () => {
    const baseMem = {
      id: "m1",
      date: "2025-10-01",
      title: "秋夜散步",
      generated: "",
      sources: [
        { field: "record_date", origin: "metadata" as const, text: "2025-10-01" },
        { field: "user_note", origin: "user" as const, text: "傍晚沿着湖边走，风很轻。" },
      ],
    };
    const card: SavedRecallCard = {
      id: "rc_1",
      createdAt: "2025-10-02T00:00:00Z",
      query: "湖边散步",
      corrections: [],
      demo: false,
      memoryId: "m1",
      memoryDate: "2025-10-01",
      memoryTitle: "秋夜散步",
      fingerprint: computeMemoryFingerprint(baseMem),
      verdictStatus: "matched",
      resolutionNote: "",
      quotes: [{ clue: "湖边散步", field: "user_note", quote: "傍晚沿着湖边走", status: "supported" }],
    };
    expect(checkCardFreshness(card, [baseMem]).state).toBe("valid");

    const editedMem = {
      ...baseMem,
      sources: [
        baseMem.sources[0],
        { field: "user_note", origin: "user" as const, text: "傍晚改去了西街吃面。" },
      ],
    };
    const mod = checkCardFreshness(card, [editedMem]);
    expect(mod.state).toBe("modified");
    expect(mod.reason).toContain("原文已修订");

    const del = checkCardFreshness(card, []);
    expect(del.state).toBe("deleted");
    expect(del.reason).toContain("已被删除");
  });

  it("renders boundary telemetry, saves a recall card, and detects source modification live", async () => {
    let liveText = "和小林去了河边。";
    window.LuminaRecords = { list: () => [{ id: "card-r1", ts: "2025-09-25T18:00:00+08:00", note: liveText }] };
    const fetcher = vi.fn(async (_url: unknown, init: RequestInit) => {
      const body = JSON.parse(String(init.body));
      let data;
      if (body.query) data = { sessionId: "s-card", phase: "tools", calls: [{ id: "search1", name: "search_memories", args: { terms: ["河边"], limit: 8 } }] };
      else if (body.results[0].result.matches) data = { sessionId: "s-card", phase: "tools", calls: [{ id: "read1", name: "get_memory", args: { id: "card-r1" } }] };
      else data = { phase: "done", result: { clues: [{ id: "c1", text: "去河边" }], comparisons: [{ memoryId: "card-r1", clueId: "c1", status: "supported", sources: [{ field: "user_note", quote: "和小林去了河边。" }] }], candidates: [{ memoryId: "card-r1", supported: 1, conflicts: 0, complete: true }], status: "matched", clarification: null, rejected: 0, checkedQuotes: 1 } };
      return new Response(JSON.stringify(data), { status: 200 });
    });
    vi.stubGlobal("fetch", fetcher);
    mount();
    input("#er-query", "河边");
    await nextTick();
    document.querySelector("form")!.dispatchEvent(new Event("submit", { cancelable: true, bubbles: true }));
    await vi.waitFor(() => expect(document.querySelector("#erSaveCardBtn")).not.toBeNull());

    const stripText = document.querySelector(".er-boundary-strip")?.textContent ?? "";
    expect(stripText).toContain("音频上传 0 次");
    expect(stripText).toContain("原图上传 0 张");

    document.querySelector<HTMLButtonElement>("#erSaveCardBtn")!.click();
    await nextTick();
    await vi.waitFor(() => expect(document.querySelector("#erSavedCards")).not.toBeNull());
    expect(document.querySelector(".er-fresh-tag")?.getAttribute("data-state")).toBe("valid");

    liveText = "和小林去了图书馆。";
    window.dispatchEvent(new CustomEvent("lumina:records-changed"));
    await vi.waitFor(() => expect(document.querySelector(".er-fresh-tag")?.getAttribute("data-state")).toBe("modified"));
  });

  it("isolates guest recall cards strictly in RAM without touching localStorage", () => {
    window.localStorage.setItem("lumina_recall_cards_v1", JSON.stringify([{ id: "persisted_1" }]));
    setRecallCardsEphemeral(true);
    expect(listRecallCards()).toEqual([]);
    saveRecallCard({
      id: "guest_1",
      createdAt: "2026-12-13T00:00:00Z",
      query: "游客线索",
      corrections: [],
      demo: false,
      memoryId: "g1",
      memoryDate: "2026-12-13",
      memoryTitle: "游客记录",
      fingerprint: "fp1",
      verdictStatus: "matched",
      resolutionNote: "",
      quotes: [],
    });
    expect(listRecallCards().map((c) => c.id)).toEqual(["guest_1"]);
    expect(window.localStorage.getItem("lumina_recall_cards_v1")).toContain("persisted_1");
    setRecallCardsEphemeral(false);
    expect(listRecallCards().map((c) => c.id)).toEqual(["persisted_1"]);
  });

  it("toggles large text mode class and supports cancelling in-flight ONNX model load", async () => {
    window.LuminaRecords = { list: () => [{ id: "lt1", note: "测试大字模式" }] };
    mount();
    const readerBtn = document.querySelector<HTMLButtonElement>(".er-reader")!;
    readerBtn.click();
    await nextTick();
    expect(document.querySelector(".er-workspace--large")).not.toBeNull();

    resetBrowserOnnxEmbedderCache();
    let releasePipeline!: () => void;
    const seenPct: number[] = [];
    (globalThis as Record<string, unknown>).__LUMINA_TRANSFORMERS_LOADER__ = async () => ({
      env: {},
      pipeline: (_task: string, _model: string, opts?: { progress_callback?: (i: { file?: string; progress?: number }) => void }) =>
        new Promise((resolve) => {
          opts?.progress_callback?.({ file: "tokenizer.json", progress: 100 });
          opts?.progress_callback?.({ file: "model_quantized.onnx", progress: 10 });
          opts?.progress_callback?.({ file: "model_quantized.onnx", progress: 50 });
          releasePipeline = () => resolve(async () => ({ data: new Float32Array([1, 0]) }));
        }),
    });
    const loadPromise = enableBrowserOnnxEmbedder((pct) => seenPct.push(pct));
    await new Promise((r) => setTimeout(r, 15));
    for (let i = 1; i < seenPct.length; i++) {
      expect(seenPct[i]).toBeGreaterThanOrEqual(seenPct[i - 1]);
    }
    cancelBrowserOnnxEmbedder();
    releasePipeline?.();
    await expect(loadPromise).rejects.toThrow("已取消");
    delete (globalThis as Record<string, unknown>).__LUMINA_TRANSFORMERS_LOADER__;
  });


  it("invokes window.LuminaTts.speak when clicking 听原文 on saved recall card", async () => {
    window.localStorage.setItem(
      "lumina_recall_cards_v1",
      JSON.stringify([
        {
          id: "rc_tts_1",
          createdAt: "2026-12-14T00:00:00Z",
          query: "桂花树下合影",
          corrections: [],
          demo: true,
          memoryId: "demo-1",
          memoryDate: "2026-12-12",
          memoryTitle: "桂花树下",
          fingerprint: "fp1",
          verdictStatus: "matched",
          resolutionNote: "",
          quotes: [{ clue: "桂花树", field: "user_note", quote: "那天刚下过小雨，院子台阶上全是桂花。", status: "supported" }],
        },
      ]),
    );
    const speakMock = vi.fn();
    (window as unknown as Record<string, unknown>).LuminaTts = { speak: speakMock };
    window.LuminaRecords = { list: () => [] };
    mount();
    await nextTick();
    const ttsBtn = document.querySelector<HTMLButtonElement>("#erSavedCards .er-tts-btn");
    expect(ttsBtn).not.toBeNull();
    expect(ttsBtn?.textContent).toContain("听原文");
    ttsBtn!.click();
    expect(speakMock).toHaveBeenCalledTimes(1);
    expect(speakMock).toHaveBeenCalledWith(
      expect.objectContaining({
        id: "rc-rc_tts_1",
        scene: "recall",
      }),
    );
    expect(speakMock.mock.calls[0][0].text).toContain("那天刚下过小雨");
    delete (window as unknown as Record<string, unknown>).LuminaTts;
  });
});

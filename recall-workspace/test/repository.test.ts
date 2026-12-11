import { describe, expect, it } from "vitest";
import { clearVectorCache, demoMemories, searchMemories, searchMemoriesAsync, setLocalEmbedder, toMemory } from "../src/repository";
import { computeLocalSemanticVector } from "../src/hybrid-search";
describe("local evidence repository", () => {
  it("keeps AI rewriting separate from original evidence", () => { const m=toMemory({id:"x",note:"去了河边",final:"和小林看晚霞"});expect(m.sources.some(s=>s.text.includes("小林"))).toBe(false);expect(m.generated).toContain("小林"); });
  it("preserves user turns and marks image observations", () => { const m=toMemory({id:"x",chat:[{role:"me",text:"下雨了"},{role:"it",text:"和朋友吗"}],facts:{scene:"河边"}});expect(m.sources.some(s=>s.text==="下雨了"&&s.origin==="user")).toBe(true);expect(m.sources.some(s=>s.text==="和朋友吗")).toBe(false);expect(m.sources.find(s=>s.field==="image_scene")?.origin).toBe("image_model"); });
  it("recalls conflicting candidates using OR, not all clues as a hard filter", () => { const r=searchMemories(demoMemories(),{terms:["河边","小林","下雨"],limit:8});expect(r.matches.some(m=>m.id==="synthetic-rain")).toBe(true);expect(r.matches.some(m=>m.id==="synthetic-friend")).toBe(true); });
  it("applies dates and reruns after conditions change", () => { const memories=demoMemories();const year=new Date().getFullYear()-1;const a=searchMemories(memories,{terms:["河边"],from:`${year}-09-20`,limit:8});expect(a.matches.map(m=>m.id).sort()).toEqual(["synthetic-coffee","synthetic-friend"]);const b=searchMemories(memories,{terms:["桥下"],limit:8});expect(b.matches.map(m=>m.id)).toEqual(["synthetic-rain"]); });
  it("returns nothing for an unrecorded event", () => expect(searchMemories(demoMemories(),{terms:["火星旅行"],limit:8}).matches).toEqual([]));
it("recalls memories via local synonym clusters and CJK bigrams when exact words differ", () => {
    const r1 = searchMemories(demoMemories(), { terms: ["夕阳"], limit: 8 });
    expect(r1.matches.some(m => m.id === "synthetic-rain")).toBe(true);
    expect(r1.matches.some(m => m.id === "synthetic-friend")).toBe(true);
    const r2 = searchMemories(demoMemories(), { terms: ["淋雨"], limit: 8 });
    expect(r2.matches[0]?.id).toBe("synthetic-rain");
  });
  it("does not mutate the original diary when refining a query", () => {const rows=demoMemories();const before=JSON.stringify(rows);searchMemories(rows,{terms:["小林"],limit:8});expect(JSON.stringify(rows)).toBe(before);});
  it("centers excerpt around late matches in long diaries", () => {
    const longNote = "铺垫内容。".repeat(200) + "最后和小林在滨江灯塔下看到了红月亮。";
    const r = searchMemories([toMemory({ id: "long-1", ts: "2025-10-01T20:00:00+08:00", note: longNote })], { terms: ["灯塔"], limit: 8 });
    expect(r.matches[0]?.excerpt).toContain("滨江灯塔");
    expect(r.matches[0]?.excerpt.length).toBeLessThanOrEqual(500);
  });
  it("prioritizes rare discriminating entities via BM25F and semantic vector RRF", () => {
    const corpus = [
      toMemory({ id: "common-1", ts: "2025-10-10T18:00:00+08:00", note: "傍晚散步，今天很普通。" }),
      toMemory({ id: "common-2", ts: "2025-10-09T18:00:00+08:00", note: "傍晚去散步，吹了会风。" }),
      toMemory({ id: "target", ts: "2025-05-01T18:00:00+08:00", note: "沿着滨江步道走了很久，江风很凉，心里堵得慌。" }),
    ];
    const r = searchMemories(corpus, { terms: ["江边", "吹风", "心情差"], limit: 8 });
    expect(r.matches[0]?.id).toBe("target");
  });

  it("caches local semantic vectors without altering retrieval scores", () => {
    clearVectorCache();
    const text = "去年九月和小林在河边看到晚霞，微风很轻。";
    const v1 = computeLocalSemanticVector(text);
    const v2 = computeLocalSemanticVector(text);
    expect(v2).toBe(v1);
  });

  it("invokes custom local embedder in searchMemoriesAsync to rescue OOV semantic pairs", async () => {
    const corpus = [
      toMemory({ id: "oov-dental", ts: "2025-08-12T10:00:00+08:00", note: "上午去口腔科处理阻生齿，半边脸肿起来了。" }),
      toMemory({ id: "distractor", ts: "2025-08-13T18:00:00+08:00", note: "傍晚去菜市场买了西红柿和鸡蛋。" }),
    ];
    let calls = 0;
    setLocalEmbedder({
      embed(text: string) {
        calls++;
        if (text.includes("拔智齿") || text.includes("口腔科")) {
          return new Float32Array([0.99, 0.1, 0]);
        }
        return new Float32Array([0.05, 0.2, 0.98]);
      },
    });
    try {
      const res = await searchMemoriesAsync(corpus, { terms: ["拔智齿"], limit: 5 });
      expect(calls).toBeGreaterThanOrEqual(2);
      expect(res.matches[0]?.id).toBe("oov-dental");
    } finally {
      setLocalEmbedder(null);
    }
  });

  it("includes orthogonal family oral-history and AI provenance isolation traps in demoMemories()", () => {
    const rows = demoMemories();
    expect(rows.length).toBe(6);
    const oral = rows.find((m) => m.id === "synthetic-oral-osmanthus");
    expect(oral?.sources.some((s) => s.field.startsWith("oral:外婆:") && s.origin === "user")).toBe(true);
    expect(oral?.sources.some((s) => s.field.startsWith("oral:妈妈:") && s.origin === "user")).toBe(true);
    const trap = rows.find((m) => m.id === "synthetic-ai-trap");
    expect(trap?.sources.some((s) => s.origin === "user" && s.text.includes("烟花"))).toBe(false);
    expect(trap?.generated).toContain("烟花");
  });

  it("converts multi-speaker oralStories into independent user-origin sources and recalls across speakers", () => {
    const mem = toMemory({
      id: "oral-rec-1",
      ts: "2026-11-11T15:30:00+08:00",
      kind: "oral",
      oralStories: [
        {
          speaker: "外婆",
          recordedAt: "2026-11-11",
          answers: { whoTook: "舅舅拿胶片机拍的", whoElse: "妈妈也在场", vivid: "桂花洒满石凳" },
          note: "刚下过一场轻雨。",
        },
        {
          speaker: "妈妈",
          recordedAt: "2026-11-12",
          answers: { whoTook: "爸爸用数码相机拍的" },
          note: "那天没下雨，只是秋风比较凉。",
        },
      ],
    });
    expect(mem.sources.find((s) => s.field === "oral:外婆:2026-11-11" && s.origin === "user")?.text).toContain("刚下过一场轻雨。");
    expect(mem.sources.find((s) => s.field === "oral:妈妈:2026-11-12" && s.origin === "user")?.text).toContain("那天没下雨");
    const r = searchMemories([mem], { terms: ["胶片机", "桂花"], limit: 5 });
    expect(r.matches[0]?.id).toBe("oral-rec-1");
  });
});

import fs from "node:fs";
import path from "node:path";
import { performance } from "node:perf_hooks";
import { searchMemories, toMemory, type Memory, type RecordInput } from "../../recall-workspace/src/repository.ts";

const dataset = JSON.parse(fs.readFileSync(path.resolve(import.meta.dirname, "dataset-100-60.json"), "utf-8"));
const memories100: Memory[] = dataset.memories.map(toMemory);

// Legacy 13-cluster constant scorer from pre-upgrade repository.ts
const LEGACY_CLUSTERS = [
  ["下雨", "雨天", "淋雨", "雨停", "大雨", "小雨", "阵雨", "雷雨", "冒雨", "阴雨"],
  ["晴天", "晴朗", "大晴", "艳阳", "阳光", "放晴", "天晴"],
  ["晚霞", "夕阳", "日落", "黄昏", "落日", "暮色"],
  ["清晨", "早上", "早晨", "晨光", "日出", "清早"],
  ["夜里", "夜晚", "深夜", "晚上", "夜色", "月光"],
  ["河边", "江边", "河岸", "溪边", "水边", "沿河"],
  ["海边", "海岸", "沙滩", "海滩", "海风", "海浪"],
  ["咖啡", "咖啡店", "咖啡馆", "拿铁", "美式"],
  ["看书", "读书", "阅读", "书店", "翻书"],
  ["散步", "溜达", "走走", "漫步", "步行"],
  ["开心", "雀跃", "高兴", "愉快", "快乐", "喜悦"],
  ["难过", "低落", "伤心", "沮丧", "失落", "郁闷"],
  ["平静", "安宁", "安静", "宁静", "舒缓"],
];
const NEG_PRE = /(?:没有|没|未|未曾|不曾|并非|不是)[^，。！？；\n]{0,6}$/;
function incAff(text: string, term: string) {
  let idx = text.indexOf(term);
  while (idx !== -1) {
    if (!NEG_PRE.test(text.slice(Math.max(0, idx - 8), idx))) return true;
    idx = text.indexOf(term, idx + term.length);
  }
  return false;
}
function legacySearch(mems: Memory[], terms: string[], limit: number) {
  const exact = [...new Set(terms.map((s) => s.toLowerCase().trim()).filter(Boolean))];
  const exp = new Map<string, string[]>();
  for (const t of exact) {
    const rel = new Set<string>();
    for (const c of LEGACY_CLUSTERS) if (c.some((w) => t.includes(w) || w.includes(t))) for (const w of c) if (w !== t) rel.add(w);
    if (/^[\u4e00-\u9fff]{3,}$/.test(t)) for (let i = 0; i < t.length - 1; i++) rel.add(t.slice(i, i + 2));
    exp.set(t, [...rel]);
  }
  return mems.flatMap((memory) => {
    const orig = memory.sources.filter((s) => s.origin !== "image_model").map((s) => s.text).join("\n").toLowerCase();
    const img = memory.sources.filter((s) => s.origin === "image_model").map((s) => s.text).join("\n").toLowerCase();
    const gen = memory.generated.toLowerCase();
    const score = exact.reduce((n, t) => {
      if (orig.includes(t)) return n + 4;
      if (img.includes(t)) return n + 2;
      if (gen.includes(t)) return n + 1;
      const syns = exp.get(t) ?? [];
      if (syns.some((s) => incAff(orig, s))) return n + 2.5;
      if (syns.some((s) => incAff(img, s))) return n + 1.2;
      if (syns.some((s) => incAff(gen, s))) return n + 0.5;
      return n;
    }, 0);
    return score ? [{ id: memory.id, date: memory.date, score }] : [];
  }).sort((a, b) => b.score - a.score || b.date.localeCompare(a.date)).slice(0, limit).map((x) => x.id);
}

// Deterministic hard near-duplicate distractor generator (same people / same places / varied weather, dates & activities)
function buildHardDistractors(count: number): RecordInput[] {
  const people = ["小林", "阿哲", "小周", "陈晨", "室友", "学姐", "表弟", "一个人", "老张", "同学"];
  const places = ["河边步道", "图书馆三楼", "老街咖啡馆", "校园银杏路", "社区公园", "宿舍阳台", "地铁口书店", "体育场跑道", "江边长椅", "食堂二楼", "植物园小路", "画廊门口"];
  const times = ["清早", "上午", "午后", "黄昏前", "傍晚", "晚饭后", "夜里九点", "周末下午"];
  const weathers = ["多云偏凉", "风有点大", "天色灰蒙蒙", "太阳很晒", "空气潮湿", "微微起雾", "天刚放晴", "闷热无风"];
  const actions = [
    "顺手买了两个全麦面包带回去",
    "聊了半小时下周课程展示的提纲",
    "戴着耳机听完一期科技播客",
    "把相机存储卡里的旧照片导出整理",
    "点了一杯无糖乌龙茶坐着发呆",
    "慢跑了四公里出了一身汗",
    "借了两本设计史教材回来翻看",
    "修好了蓝牙键盘的配对问题",
    "在长椅上记下几条待办清单",
    "看见几只流浪猫蹲在花坛边打盹",
    "把桌上堆着的快递纸箱收拾干净",
    "复盘了本周的算法题和实验进度",
  ];
  const moods = ["平静·轻", "微倦·轻", "舒缓·中等", "略烦躁·轻", "专注·中等"];
  const out: RecordInput[] = [];
  for (let i = 0; i < count; i++) {
    const p = people[(i * 7 + 3) % people.length]!;
    const pl = places[(i * 5 + 1) % places.length]!;
    const tm = times[(i * 3 + 2) % times.length]!;
    const w = weathers[(i * 11 + 4) % weathers.length]!;
    const a1 = actions[(i * 13 + 5) % actions.length]!;
    const a2 = actions[(i * 17 + 9) % actions.length]!;
    const yr = 2024 + (i % 3);
    const mo = String(((i * 5) % 12) + 1).padStart(2, "0");
    const dy = String(((i * 9) % 28) + 1).padStart(2, "0");
    const companionText = p === "一个人" ? "独自" : `和${p}`;
    out.push({
      id: `hard_bg_${i + 1}`,
      ts: `${yr}-${mo}-${dy}T18:15:00+08:00`,
      mood: moods[i % moods.length],
      note: `${tm}${companionText}经过${pl}，天气${w}，${a1}，回程顺便${a2}。`,
    });
  }
  return out;
}

const memories500: Memory[] = [...memories100, ...buildHardDistractors(400).map(toMemory)];
const memories1000: Memory[] = [...memories100, ...buildHardDistractors(900).map(toMemory)];

// Raw natural-language auto-tokenizer (ZERO preset searchTerms!)
const NL_STOP = /^(?:记得|好像|大概|应该|那次|那天|有次|一次|以前|去年|今年|前年|时候|一起|我们|自己|是不是|有没有|帮我|找找|找一下|查一下|看看|还有|而且|但是|不过|然后|就是|好像是|似乎|可能|某个|某天|什么|哪里|哪个)$/;
function autoTermsFromQuery(query: string): string[] {
  const cleaned = query
    .replace(/[，。！？；、“”‘’（）()《》：:？?！!,.]/g, " ")
    .replace(/(?:帮我找找|帮我查查|我记得|好像是|大概是|有没有|是不是|那一次|那一天|在一起|的时候)/g, " ");
  const pieces = cleaned.split(/\s+/).filter(Boolean);
  const terms = new Set<string>();
  for (const seg of pieces) {
    if (seg.length <= 4 && !NL_STOP.test(seg)) terms.add(seg);
    // Extract 2-char and 3-char sliding phrases from longer Chinese clauses
    const runs = seg.match(/[\u4e00-\u9fff]{2,}|[a-z0-9]{2,}/gi) ?? [];
    for (const r of runs) {
      if (r.length <= 4 && !NL_STOP.test(r)) {
        terms.add(r);
      } else if (/^[\u4e00-\u9fff]+$/.test(r)) {
        for (let i = 0; i < r.length - 1; i++) {
          const bi = r.slice(i, i + 2);
          if (!NL_STOP.test(bi)) terms.add(bi);
        }
      }
    }
  }
  return [...terms].slice(0, 14);
}

const relQueries = dataset.queries.filter((q: any) => q.relevantIds.length > 0);
const paraQueries = relQueries.filter((q: any) => q.category === "paraphrase");

function pct(sorted: number[], p: number) {
  if (!sorted.length) return 0;
  return +sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * p))]!.toFixed(3);
}

function runEval(mems: Memory[], label: string, fn: (terms: string[]) => string[], useAutoNL = false) {
  const measure = (qs: any[]) => {
    let h1 = 0, r6 = 0, r12 = 0, mrr = 0;
    const latencies: number[] = [];
    const REPS = mems.length >= 1000 ? 5 : 8;
    for (let rep = 0; rep < REPS; rep++) {
      for (const q of qs) {
        const terms = useAutoNL ? autoTermsFromQuery(q.query) : q.searchTerms;
        const t0 = performance.now();
        const ids = fn(terms);
        latencies.push(performance.now() - t0);
        if (rep === 0) {
          const set = new Set(q.relevantIds);
          if (ids.slice(0, 1).some((id) => set.has(id))) h1++;
          r6 += q.relevantIds.filter((id: string) => ids.slice(0, 6).includes(id)).length / q.relevantIds.length;
          r12 += q.relevantIds.filter((id: string) => ids.slice(0, 12).includes(id)).length / q.relevantIds.length;
          const fi = ids.findIndex((id) => set.has(id));
          if (fi !== -1) mrr += 1 / (fi + 1);
        }
      }
    }
    latencies.sort((a, b) => a - b);
    const avg = latencies.reduce((s, x) => s + x, 0) / latencies.length;
    return {
      hitAt1: +(h1 / qs.length).toFixed(4),
      recallAt6: +(r6 / qs.length).toFixed(4),
      recallAt12: +(r12 / qs.length).toFixed(4),
      mrrAt12: +(mrr / qs.length).toFixed(4),
      avgLatencyMs: +avg.toFixed(3),
      p50LatencyMs: pct(latencies, 0.5),
      p95LatencyMs: pct(latencies, 0.95),
    };
  };
  return { label, corpusSize: mems.length, queryMode: useAutoNL ? "raw_nl_auto_terms" : "given_search_terms", overall: measure(relQueries), paraphrase: measure(paraQueries) };
}

const out = {
  note: "500-diary and 1000-diary stress sets use diverse same-person/same-place near-duplicate distractors (not 8-template copies). Includes both given_search_terms and raw_nl_auto_terms modes.",
  corpus100: [
    runEval(memories100, "R0_Keyword_Exact", (t) => searchMemories(memories100, { terms: t, limit: 12 }, "keyword").matches.map((m) => m.id)),
    runEval(memories100, "R1_Legacy_13Cluster_OR", (t) => legacySearch(memories100, t, 12)),
    runEval(memories100, "R2_Hybrid_BM25F_ConceptHash_RRF", (t) => searchMemories(memories100, { terms: t, limit: 12 }, "hybrid").matches.map((m) => m.id)),
  ],
  corpus500_hard: [
    runEval(memories500, "R0_Keyword_Exact", (t) => searchMemories(memories500, { terms: t, limit: 12 }, "keyword").matches.map((m) => m.id)),
    runEval(memories500, "R1_Legacy_13Cluster_OR", (t) => legacySearch(memories500, t, 12)),
    runEval(memories500, "R2_Hybrid_BM25F_ConceptHash_RRF", (t) => searchMemories(memories500, { terms: t, limit: 12 }, "hybrid").matches.map((m) => m.id)),
  ],
  corpus500_hard_rawNL: [
    runEval(memories500, "R0_Keyword_RawNL", (t) => searchMemories(memories500, { terms: t, limit: 12 }, "keyword").matches.map((m) => m.id), true),
    runEval(memories500, "R1_Legacy_RawNL", (t) => legacySearch(memories500, t, 12), true),
    runEval(memories500, "R2_Hybrid_RawNL", (t) => searchMemories(memories500, { terms: t, limit: 12 }, "hybrid").matches.map((m) => m.id), true),
  ],
  corpus1000_hard: [
    runEval(memories1000, "R2_Hybrid_BM25F_ConceptHash_RRF", (t) => searchMemories(memories1000, { terms: t, limit: 12 }, "hybrid").matches.map((m) => m.id)),
    runEval(memories1000, "R2_Hybrid_RawNL", (t) => searchMemories(memories1000, { terms: t, limit: 12 }, "hybrid").matches.map((m) => m.id), true),
  ],
};
fs.writeFileSync(path.resolve(import.meta.dirname, "results-retrieval.json"), JSON.stringify(out, null, 2));
console.log(JSON.stringify(out, null, 2));

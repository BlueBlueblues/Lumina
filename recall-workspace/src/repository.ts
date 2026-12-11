import {
  clearVectorCache,
  expandQueryTerms,
  getLocalEmbedder,
  rankMemoriesHybrid,
  rankMemoriesHybridAsync,
  setLocalEmbedder,
  SYNONYM_CLUSTERS,
  type LocalEmbedder,
  type RetrievalMode,
} from "./hybrid-search";

export {
  clearVectorCache,
  expandQueryTerms,
  getLocalEmbedder,
  rankMemoriesHybrid,
  rankMemoriesHybridAsync,
  setLocalEmbedder,
};
export type { LocalEmbedder, RetrievalMode };

export interface Source { field: string; text: string; origin: "user" | "image_model" | "metadata" }
export interface Memory { id: string; title: string; date: string; sources: Source[]; generated: string }
export interface SearchArgs { terms: string[]; from?: string | null; to?: string | null; limit: number }
export interface OralStoryInput {
  id?: string;
  speaker: string;
  recordedAt?: string;
  answers?: { whoTook?: string; whoElse?: string; vivid?: string };
  note?: string;
}
export interface RecordInput {
  id: string; ts?: string; kind?: string; note?: string; extra?: string; final?: string; draft?: string;
  demo?: boolean; chat?: {role: string; text: string}[]; mood?: {label?: string};
  facts?: {scene?: string; light?: string; subjects?: string[]; text_spans?: string[]};
  oralStories?: OralStoryInput[];
}
declare global {
  interface Window { LuminaRecords?: { ready?: Promise<void>; list(): RecordInput[] }; LuminaEvidence?: { version: string } }
}

interface FragmentItem { source: Source; start: number; end: number; folded: string }
interface ClueGroup { exact: string[]; aliases: string[] }

const fragmentCache = new WeakMap<Memory[], Map<string, FragmentItem[]>>();

function getMemoryFragments(allMemories: Memory[]): Map<string, FragmentItem[]> {
  const hit = fragmentCache.get(allMemories);
  if (hit) return hit;
  const map = new Map<string, FragmentItem[]>();
  for (const mem of allMemories) {
    const items: FragmentItem[] = [];
    for (const src of mem.sources) {
      if (src.origin !== "user" || !(/^(?:user_(?:note|supplement|turn_\d+)|oral_story_\d+)(?:_part_\d+)?$/.test(src.field) || src.field.startsWith("oral:"))) {
        continue;
      }
      for (const match of src.text.matchAll(/[^。！？!?\r\n]+[。！？!?]*/g)) {
        const start = match.index ?? 0;
        const end = start + match[0].length;
        if (match[0].trim()) {
          items.push({ source: src, start, end, folded: match[0].toLowerCase() });
        }
      }
    }
    map.set(mem.id, items);
  }
  fragmentCache.set(allMemories, map);
  return map;
}

function groupCluesForFragment(exactTerms: string[]): ClueGroup[] {
  const groups = new Map<string, ClueGroup>();
  for (const term of exactTerms) {
    if (term.length < 2) continue;
    const cluster = SYNONYM_CLUSTERS.find((c) => c.includes(term));
    const key = cluster?.[0] ?? term;
    const group = groups.get(key) ?? { exact: [], aliases: cluster ?? [] };
    group.exact.push(term);
    groups.set(key, group);
  }
  return [...groups.values()].sort((a, b) => b.exact[0]!.length - a.exact[0]!.length);
}

function claimNonOverlappingSpan(
  folded: string,
  candidates: string[],
  spans: Array<{ start: number; end: number }>,
): boolean {
  for (const cand of candidates) {
    for (let idx = folded.indexOf(cand); idx !== -1; idx = folded.indexOf(cand, idx + 1)) {
      const end = idx + cand.length;
      if (!spans.some((s) => idx < s.end && s.start < end)) {
        spans.push({ start: idx, end });
        return true;
      }
    }
  }
  return false;
}

function scoreFragment(frag: FragmentItem, groups: ClueGroup[]): number {
  const spans: Array<{ start: number; end: number }> = [];
  let exactHits = 0;
  for (const grp of groups) {
    if (claimNonOverlappingSpan(frag.folded, grp.exact, spans)) {
      exactHits++;
    } else {
      claimNonOverlappingSpan(frag.folded, grp.aliases, spans);
    }
  }
  return spans.length >= 2 ? spans.length * (groups.length + 1) + exactHits : 0;
}

function findSupplementalFragment(
  allMemories: Memory[],
  filtered: Memory[],
  ranked: Memory[],
  exactTerms: string[],
  limit: number,
): { slot: number; memory: Memory; excerpt: string } | null {
  if (limit <= 3) return null;
  const groups = groupCluesForFragment(exactTerms);
  if (groups.length < 2) return null;
  const slot = Math.min(6, limit, ranked.length + 1) - 1;
  const topIds = new Set(ranked.slice(0, slot + 1).map((m) => m.id));
  const fragsById = getMemoryFragments(allMemories);
  const baselineMem = ranked[slot];
  let bestScore = 0;
  if (baselineMem) {
    for (const frag of fragsById.get(baselineMem.id) ?? []) {
      bestScore = Math.max(bestScore, scoreFragment(frag, groups));
    }
  }
  let best: { memory: Memory; fragment: FragmentItem } | null = null;
  for (const candidate of filtered) {
    if (topIds.has(candidate.id)) continue;
    for (const frag of fragsById.get(candidate.id) ?? []) {
      const score = scoreFragment(frag, groups);
      if (score > bestScore) {
        bestScore = score;
        best = { memory: candidate, fragment: frag };
      }
    }
  }
  return best
    ? {
        slot,
        memory: best.memory,
        excerpt: best.fragment.source.text.slice(best.fragment.start, best.fragment.end).trim().slice(0, 500),
      }
    : null;
}

export function toMemory(record: RecordInput): Memory {
  const sources: Source[] = [];
  const add = (field: string, value: unknown, origin: Source["origin"]) => {
    if (typeof value === "string" && value.trim()) { for(let offset=0;offset<value.length;offset+=8000) sources.push({field:value.length>8000?`${field}_part_${offset/8000}`:field,text:value.slice(offset,offset+8000),origin}); }
  };
  const oralStories = (record.oralStories ?? []).slice(0, 30);
  if (record.kind !== "oral" || oralStories.length === 0 || !/^\[[^\n]+ · \d{4}-\d{2}-\d{2} 口述\] /.test(record.note ?? "")) {
    add("user_note", record.note, "user");
  }
  add("user_supplement", record.extra, "user");
  for (const [i, turn] of (record.chat ?? []).slice(0, 100).entries()) if (turn.role === "me") add(`user_turn_${i}`, turn.text, "user");
  add("user_mood", record.mood?.label, "user");
  const parsed = new Date(record.ts ?? "");
  const date = Number.isNaN(parsed.getTime()) ? "日期未知" : `${parsed.getFullYear()}-${String(parsed.getMonth()+1).padStart(2,"0")}-${String(parsed.getDate()).padStart(2,"0")}`;
  const oralFields = new Map<string, number>();
  let oralTitle = "";
  for (const story of oralStories) {
    const parts = [story.note, story.answers?.whoTook, story.answers?.whoElse, story.answers?.vivid].filter((part) => part?.trim());
    if (!parts.length) continue;
    const speaker = story.speaker?.trim().slice(0, 20) || "家人";
    const recordedAt = /^\d{4}-\d{2}-\d{2}$/.test(story.recordedAt ?? "") ? story.recordedAt : date;
    const field = `oral:${speaker}:${recordedAt}`;
    const occurrence = (oralFields.get(field) ?? 0) + 1;
    oralFields.set(field, occurrence);
    add(occurrence === 1 ? field : `${field}:${occurrence}`, parts.join("\n"), "user");
    oralTitle ||= parts[0] ?? "";
  }
  if (date !== "日期未知") add("record_date", date, "metadata");
  add("image_scene", record.facts?.scene, "image_model");
  add("image_light", record.facts?.light, "image_model");
  add("image_subjects", record.facts?.subjects?.join("、"), "image_model");
  add("image_text", record.facts?.text_spans?.join("\n"), "image_model");
  return {
    id: record.id,
    date,
    title: (oralTitle || record.note || record.chat?.find((t) => t.role === "me")?.text || "一条记录").slice(0, 80),
    sources,
    generated: record.kind === "oral" && oralStories.length ? "" : String(record.final || record.draft || "").slice(0, 2_000),
  };
}

function formatSearchOutput(
  memories: Memory[],
  filtered: Memory[],
  ranked: Memory[],
  args: SearchArgs,
  mode: RetrievalMode,
  fragmentRecall: boolean,
) {
  const { exact, expanded } = expandQueryTerms(args.terms);
  const maxLimit = Math.min(12, Math.max(1, args.limit));
  const sup = fragmentRecall && mode === "hybrid"
    ? findSupplementalFragment(memories, filtered, ranked, exact, maxLimit)
    : null;
  let picked = ranked.slice(0, maxLimit);
  if (sup) {
    picked = ranked.filter((m) => m.id !== sup.memory.id);
    picked.splice(sup.slot, 0, sup.memory);
    picked = picked.slice(0, Math.min(maxLimit, Math.max(ranked.length, sup.slot + 1)));
  }
  const allTerms = [...exact, ...[...expanded.values()].flat()];
  const buildExcerpt = (memory: Memory) => {
    const full = memory.sources.filter((s) => s.origin === "user").map((s) => s.text).join("\n");
    if (full.length <= 500) return full;
    const lower = full.toLowerCase();
    let hit = -1;
    for (const term of allTerms) {
      const idx = lower.indexOf(term);
      if (idx !== -1 && (hit === -1 || idx < hit)) hit = idx;
    }
    if (hit <= 200) return full.slice(0, 500);
    const start = Math.max(0, hit - 160);
    const end = Math.min(full.length, start + 496);
    return `${start > 0 ? "…" : ""}${full.slice(start, end)}${end < full.length ? "…" : ""}`;
  };
  return {
    matches: picked.map((memory) => ({
      id: memory.id,
      title: memory.title,
      date: memory.date,
      excerpt: memory.id === sup?.memory.id ? sup.excerpt : buildExcerpt(memory),
    })),
    total: ranked.length + (sup && !ranked.some((m) => m.id === sup.memory.id) ? 1 : 0),
    searched: memories.length,
  };
}

export function searchMemories(
  memories: Memory[],
  args: SearchArgs,
  mode: RetrievalMode = "hybrid",
  fragmentRecall = false,
) {
  const filtered = memories.filter(
    (memory) => !(args.from && memory.date < args.from) && !(args.to && memory.date > args.to),
  );
  const ranked = rankMemoriesHybrid(filtered, args.terms, mode).map(({ memory }) => memory);
  return formatSearchOutput(memories, filtered, ranked, args, mode, fragmentRecall);
}

export async function searchMemoriesAsync(
  memories: Memory[],
  args: SearchArgs,
  mode: RetrievalMode = "hybrid",
  fragmentRecall = false,
) {
  const filtered = memories.filter(
    (memory) => !(args.from && memory.date < args.from) && !(args.to && memory.date > args.to),
  );
  const ranked = (await rankMemoriesHybridAsync(filtered, args.terms, mode)).map(({ memory }) => memory);
  return formatSearchOutput(memories, filtered, ranked, args, mode, fragmentRecall);
}

export const memoryRepository = {
  async list() {
    const records = window.LuminaRecords;
    if (!records) throw new Error("本机数据暂时无法读取，请联网刷新一次。");
    await records.ready;
    return records.list().map(toMemory);
  },
};

export function demoMemories(): Memory[] {
  const year = new Date().getFullYear() - 1;
  return [
    { id: "synthetic-rain", ts: `${year}-09-18T18:00:00+08:00`, note: "傍晚在河边看晚霞。刚坐下就下雨了，我在桥下等雨停。" },
    { id: "synthetic-friend", ts: `${year}-09-25T18:00:00+08:00`, note: "今天和小林去了河边看晚霞。全程晴天，没有下雨。我们沿河走回家。" },
    { id: "synthetic-coffee", ts: `${year}-10-02T14:00:00+08:00`, note: "下午和小林在咖啡店聊天，没有去河边。" },
    {
      id: "synthetic-oral-osmanthus",
      ts: `${year}-10-15T15:30:00+08:00`,
      kind: "oral",
      note: "老宅院子桂花树下旧照口述",
      oralStories: [
        {
          id: "syn-oral-1",
          speaker: "外婆",
          recordedAt: `${year}-10-15`,
          answers: { whoTook: "舅舅拿海鸥胶片机拍的", vivid: "刚下过小雨，院子台阶上全是桂花" },
          note: "桂花树下这张是舅舅拿海鸥胶片机拍的，那天刚下过小雨，院子台阶上全是桂花。",
        },
        {
          id: "syn-oral-2",
          speaker: "妈妈",
          recordedAt: `${year}-10-16`,
          answers: { whoTook: "爸爸拿相机拍的", vivid: "没下雨只是风大，你在石凳边笑得很开心" },
          note: "我记得那天是爸爸拍的，没下雨只是风大，你在石凳边笑得很开心。",
        },
      ],
    },
    {
      id: "synthetic-ai-trap",
      ts: `${year}-10-20T21:00:00+08:00`,
      note: "今晚一直待在书房整理旧信件，没有出门。",
      draft: "画外AI猜测：窗外海边正在放烟花，很热闹",
    },
    {
      id: "synthetic-bookstore",
      ts: `${year}-11-03T16:10:00+08:00`,
      note: "周末午后躲进巷口旧书店翻完半本散文集，老板娘端来一杯温热的陈皮茶。",
    },
  ].map(toMemory);
}

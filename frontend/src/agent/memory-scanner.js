import { localDay } from "./emotion-trajectory.js";

const WEATHER_CONFLICT = [
  /全程(?:是)?晴|一路(?:是)?晴|一直(?:是)?晴|(?:没有|没|未曾)下雨/,
  /(?:当时|那时|那天|拍照时|全程|一直|一路)(?:都|在|正在|就|还)?下(?:着|过)?(?:大|小|中)?雨|刚下过(?:大|小|中)?雨/,
];

function accountsConflict(first, second) {
  const pair = [first, second].map(({ note, answers }) =>
    [note, answers?.whoTook, answers?.whoElse, answers?.vivid].filter(Boolean).join("。"));
  if (pair.some((text, index) => WEATHER_CONFLICT[0].test(text) &&
    !WEATHER_CONFLICT[0].test(pair[1 - index]) && WEATHER_CONFLICT[1].test(pair[1 - index]))) return true;
  // Compare explicit facts. The date a relative told the story is not the date of the photo.
  const factualFields = [
    /(?:拍于|摄于|拍摄日期[为是：:]?)\s*(\d{4}[-年]\d{1,2}[-月]\d{1,2})/,
    /(?:拍摄地点[是为：:]?|照片拍在)([\p{Script=Han}]{2,12})(?=[。；，、\n]|$)/u,
    /([\p{Script=Han}]{2,6})(?:拿[^，。]{1,12}|负责|给(?:我们|大家))拍的$/u,
  ];
  return factualFields.some((pattern, index) => {
    const facts = pair.map((text, i) => (index === 2 ? [first, second][i].answers?.whoTook ?? "" : text).match(pattern)?.[1]);
    if (facts.some((fact) => !fact)) return false;
    if (index === 0) {
      const [one, two] = facts.map((fact) => fact.split(/[-年月]/).map(Number).join("-"));
      return one !== two;
    }
    return !facts[0].includes(facts[1]) && !facts[1].includes(facts[0]);
  });
}

function hasAnniversary(record, now) {
  const date = new Date(record.photoDate || record.facts?.date || record.ts);
  if (!Number.isFinite(date.getTime())) return false;
  const raw = record.photoDate || record.facts?.date || record.ts;
  const [year, month, day] = /^\d{4}-\d{2}-\d{2}$/.test(raw)
    ? raw.split("-").map(Number) : [date.getFullYear(), date.getMonth() + 1, date.getDate()];
  const today = localDay(now);
  return [-1, 0, 1].some((offset) => {
    const anniversary = new Date(now.getFullYear() + offset, month - 1, day);
    return anniversary.getFullYear() > year && anniversary.getMonth() === month - 1 &&
      Math.abs(today - localDay(anniversary)) <= 3;
  });
}

export function scanFamilyMemories(records, { now = new Date(), verifiedConflicts = new Map() } = {}) {
  const candidates = [];
  for (const record of records) {
    const stories = Array.isArray(record.oralStories) ? record.oralStories : [];
    if (record.kind === "oral" && stories.some((story, index) => stories.slice(index + 1).some((other) =>
      story.speaker?.trim() && other.speaker?.trim() && story.speaker.trim() !== other.speaker.trim() &&
      (accountsConflict(story, other) || verifiedConflicts.get(record.id) === JSON.stringify(stories))))) {
      candidates.push({ record, priority: 1, kind: "conflict" });
    } else if (record.kind === "oral" && stories.length === 1) {
      candidates.push({ record, priority: 2, kind: "orphan", speaker: stories[0].speaker || "一位家人" });
    } else if (hasAnniversary(record, now)) {
      candidates.push({ record, priority: 3, kind: "anniversary" });
    }
  }
  return candidates;
}

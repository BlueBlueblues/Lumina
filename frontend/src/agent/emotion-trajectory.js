const DAY = 86_400_000;
const CLINICAL_LABEL = /抑郁|焦虑症|躁郁|双相|精神分裂|创伤|惊恐障碍|强迫症/;
const LEGACY_MOOD = new Map([
  ["happy", [0.65, 0.55]],
  ["calm", [0.10, -0.35]],
  ["low", [-0.40, -0.35]],
  ["sad", [-0.65, -0.55]],
]);

export function localDay(value) {
  const date = new Date(value);
  if (/^\d{4}-\d{2}-\d{2}$/.test(value ?? "")) return date.getTime() / DAY;
  return Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / DAY;
}

export function moodCoordinates(record) {
  const mood = record.mood;
  if (Number.isFinite(mood?.valence) && Number.isFinite(mood?.arousal)) {
    return [mood.valence, mood.arousal];
  }
  if (Number.isFinite(mood?.phi) && Number.isFinite(mood?.r)) {
    const radians = mood.phi * Math.PI / 180;
    return [mood.r * Math.cos(radians), mood.r * Math.sin(radians)];
  }
  return [mood, mood?.tag, mood?.key, mood?.label, record.moodTag]
    .map((label) => LEGACY_MOOD.get(label)).find(Boolean);
}

const mean = (values) => values.reduce((sum, value) => sum + value, 0) / values.length;
const ema = (values, seed = values[0]) => values.reduce((value, next) => 0.35 * next + 0.65 * value, seed);

export function emotionTrajectory(records, now = new Date()) {
  const today = localDay(now);
  const groups = new Map();
  for (const record of records) {
    const day = localDay(record.ts);
    const mood = moodCoordinates(record);
    if (!mood || !Number.isFinite(day) || day > today || day < today - 59) continue;
    const daily = groups.get(day) ?? [];
    daily.push(mood);
    groups.set(day, daily);
  }
  const history = [...groups.keys()].sort((a, b) => a - b).map((day) => ({
    day,
    valence: mean(groups.get(day).map(([valence]) => valence)),
    arousal: mean(groups.get(day).map(([, arousal]) => arousal)),
  }));
  const days = history.filter(({ day }) => day >= today - 29);
  const latest = days.at(-1);
  if (!latest || latest.day < today - 2 || days.length < 8) return { days, trigger: null };

  const recent = days.slice(-3);
  const recentStart = recent[0].day;
  const prior = history.filter(({ day }) => day < recentStart && day >= recentStart - 30).map(({ valence }) => valence);
  const baseline = mean(prior);
  const scale = Math.max(0.15, Math.sqrt(mean(prior.map((value) => (value - baseline) ** 2))));
  let smoothed = ema(prior, baseline);
  const depressed = recent.every(({ valence }) => {
    smoothed = ema([valence], smoothed);
    return smoothed < baseline - 1.1 * scale;
  });
  const previous = days.slice(-6, -1).map(({ valence }) => valence);
  const trigger = latest.valence - ema(previous) <= -0.55 ? "sudden"
    : depressed && latest.valence < -0.25 ? "sustained" : null;
  return { days, trigger };
}

export function recordOriginals(record) {
  return [
    record.kind === "oral" && record.oralStories?.length ? null : record.note,
    record.extra,
    ...(record.chat ?? []).filter(({ role }) => role === "me").map(({ text }) => text),
    ...(record.oralStories ?? []).map(({ note }) => note),
  ].filter((text) => typeof text === "string" && text.trim());
}

export function findEmotionalAnchor(records, now = new Date()) {
  const today = localDay(now);
  const scene = records.find((record) => localDay(record.ts) === today)?.facts?.scene;
  const eligible = records.filter((record) => localDay(record.ts) <= today - 14 &&
    ((moodCoordinates(record)?.[0] ?? 0) > 0.2 || (scene && record.facts?.scene === scene)));
  for (const record of eligible) {
    for (const text of recordOriginals(record)) {
      const excerpt = text.match(/[^。！？!?\n]+[。！？!?]|[^。！？!?\n]+$/g)
        ?.map((sentence) => sentence.trim())
        .find((sentence) => sentence.length > 1 && sentence.length <= 100 && !CLINICAL_LABEL.test(sentence));
      if (excerpt) return { record, excerpt };
    }
  }
  return null;
}

import { expect, it } from "vitest";
// @ts-expect-error Browser ES module also loaded directly by the journal shell.
import { emotionTrajectory, findEmotionalAnchor, moodCoordinates } from "../../frontend/src/agent/emotion-trajectory.js";

const now = new Date(2026, 11, 8, 12);
const ts = (day: number) => new Date(2026, 11, 8 + day, 12).toISOString();
const record = (day: number, valence: number) => ({ ts: ts(day), mood: { valence, arousal: 0.1 } });
const baseline = Array.from({ length: 27 }, (_, i) => record(i - 29, i % 3 / 10 - 0.1));

it("reports precision, recall and false positive rate over four 30-day fixtures", () => {
  const fixtures = [
    { records: [...baseline, record(-2, 0.02), record(-1, -0.32), record(0, 0.08)], expected: null },
    { records: [...baseline.slice(0, -2), ...[-0.28, -0.42, -0.50, -0.55, -0.60].map((v, i) => record(i - 4, v))], expected: "sustained" },
    { records: [...baseline, record(-2, 0.1), record(-1, 0.16), record(0, -0.68)], expected: "sudden" },
    { records: [record(-25, 0.1), record(-13, 0), record(0, -0.8)], expected: null },
  ];
  const outcomes = fixtures.map(({ records, expected }) => ({ actual: emotionTrajectory(records, now).trigger, expected }));
  expect(outcomes.map(({ actual }) => actual)).toEqual(fixtures.map(({ expected }) => expected));
  const tp = outcomes.filter(({ actual, expected }) => actual && expected).length;
  const fp = outcomes.filter(({ actual, expected }) => actual && !expected).length;
  const fn = outcomes.filter(({ actual, expected }) => !actual && expected).length;
  const tn = outcomes.filter(({ actual, expected }) => !actual && !expected).length;
  const metrics = { precision: tp / (tp + fp), recall: tp / (tp + fn), falsePositiveRate: fp / (fp + tn) };
  console.info("Synthetic trajectory", metrics);
  expect(metrics).toEqual({ precision: 1, recall: 1, falsePositiveRate: 0 });
});

it("includes old mood keys and averages them with newer observations on the same natural day", () => {
  const legacy = ["happy", "calm", "low", "sad"].map((mood, i) => ({ ts: ts(i - 3), mood }));
  const mixed = emotionTrajectory([...legacy, record(-3, 0.15), { ts: ts(0), mood: "missing" }], now);
  expect(mixed.days).toHaveLength(4);
  expect(mixed.days[0].valence).toBeCloseTo(0.4);
  expect(moodCoordinates({ mood: { key: "sad", valence: 0, arousal: 0 } })).toEqual([0, 0]);
  expect(moodCoordinates({ mood: { key: "happy", phi: 180, r: 0.6 } })[0]).toBeCloseTo(-0.6);
});

it("uses an older complete sentence from original text", () => {
  const older = { ...record(-16, 0.6), note: "那天看到一篇讲焦虑症的文章。阳台的花开了。拍下了一张照片。", final: "整理后的内容", id: "old" };
  const anchor = findEmotionalAnchor([older, { ...record(-2, 0.8), note: "昨天的日记。" }], now);
  expect(anchor).toEqual({ record: older, excerpt: "阳台的花开了。" });
});

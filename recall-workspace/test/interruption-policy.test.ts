import { expect, it } from "vitest";
// @ts-expect-error Browser ES module also loaded directly by the journal shell.
import { createInterruptionPolicy } from "../../frontend/src/agent/interruption-policy.js";
// @ts-expect-error Browser ES module also loaded directly by the journal shell.
import { scanFamilyMemories } from "../../frontend/src/agent/memory-scanner.js";

const DAY = 86_400_000;
const storage = () => {
  const entries = new Map<string, string>();
  return { getItem: (key: string) => entries.get(key), setItem: (key: string, value: string) => entries.set(key, value) };
};

it("simulates 30 days of budget, cooldown, and conflict-first ordering", () => {
  const policy = createInterruptionPolicy(storage());
  const candidates = [2, 2, 1, 3, 2].map((priority, i) => ({ record: { id: String(i) }, priority }));
  let baselinePopups = 0;
  let budgetedPopups = 0;
  let conflictFirst = 0;
  let conflictEligible = 0;
  for (let day = 0; day < 30; day++) {
    for (const hour of [9, 12, 17]) {
      const now = day * DAY + hour * 3_600_000;
      baselinePopups += candidates.length;
      if (!policy.allows({ now, state: "calm" })) continue;
      const candidate = policy.choose(candidates, now);
      if (!candidate) continue;
      if (policy.choose([candidates[2]], now)) conflictEligible++;
      if (candidate.priority === 1) conflictFirst++;
      budgetedPopups++;
      policy.shown(now);
      if (day === 0 || day === 7) policy.ignore(candidate.record.id, now);
    }
  }
  const summary = { baselinePopups, budgetedPopups, reduction: 1 - budgetedPopups / baselinePopups, conflictFirstRate: conflictFirst / conflictEligible };
  console.info("Synthetic 30-day interruption simulation", summary);
  expect(baselinePopups).toBe(450);
  expect(budgetedPopups).toBe(30);
  expect(summary.conflictFirstRate).toBe(1);
});

it("forces only the daily budget, never active work or a dismissed card's cooldown", () => {
  const policy = createInterruptionPolicy(storage());
  const candidate = { record: { id: "card" }, priority: 2 };
  policy.shown(1000);
  expect(policy.allows({ now: 2000, state: "calm" })).toBe(false);
  expect(policy.allows({ now: 2000, force: true, state: "calm" })).toBe(true);
  expect(policy.allows({ now: 2000, force: true, state: "think" })).toBe(false);
  expect(policy.allows({ now: 2000, force: true, state: "listen" })).toBe(false);
  policy.ignore("card", 1000);
  expect(policy.choose([candidate], 6 * DAY)).toBeUndefined();
  expect(policy.choose([candidate], 7 * DAY + 1000)).toEqual(candidate);
});

it("classifies independent family accounts, and does not infer a conflict from different retelling dates", () => {
  const orphan = { id: "orphan", kind: "oral", oralStories: [{ speaker: "妈妈", note: "记得在门口。" }] };
  const conflict = { id: "conflict", kind: "oral", oralStories: [
    { speaker: "妈妈", note: "那天一直下雨。" },
    { speaker: "外婆", note: "没有下雨。" },
  ] };
  const retellings = { id: "retellings", kind: "oral", oralStories: [
    { speaker: "妈妈", note: "那天在门口。", recordedAt: "2026-09-01" },
    { speaker: "外婆", note: "那天在院子里。", recordedAt: "2026-11-01" },
  ] };
  const anniversary = { id: "anniversary", kind: "photo", ts: "1998-12-31" };
  const candidates = scanFamilyMemories([orphan, conflict, retellings, anniversary], { now: new Date(2026, 0, 2) });
  expect(candidates.map(({ kind }: { kind: string }) => kind)).toEqual(["orphan", "conflict", "anniversary"]);
});

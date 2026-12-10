import fs from "node:fs";
import path from "node:path";
import { performance } from "node:perf_hooks";
import { searchMemories, toMemory, type Memory } from "../../recall-workspace/src/repository.ts";
import { startEvidenceRecall, continueEvidenceRecall } from "../src/services/evidence-agent.ts";

// =========================================================================
// Experiment B: TRUE Natural-Language Full-Pipeline End-to-End Evaluation
// - Calls exact production startEvidenceRecall + continueEvidenceRecall
// - Inputs ONLY raw natural-language q.query + today (ZERO goldClues, ZERO preset searchTerms)
// - Evaluates autonomous memory retrieval, strict field-matched citation validity,
//   strict zero-conflict abstention, conflict/clarification surfacing, latency & rounds.
// =========================================================================

const datasetPath = path.resolve(import.meta.dirname, "dataset-100-60.json");
const dataset = JSON.parse(fs.readFileSync(datasetPath, "utf-8"));
const memories: Memory[] = dataset.memories.map(toMemory);
const memById = new Map<string, Memory>(memories.map((m) => [m.id, m]));

function toAgentMemory(m: Memory) {
  return {
    id: m.id,
    title: m.title,
    date: m.date,
    mood: m.mood,
    tags: m.tags,
    sources: m.sources,
    generated: "", // Exact production Workspace.vue behavior: strip generated before sending to Agent
    hasPhoto: m.hasPhoto,
  };
}

interface E2eQueryReport {
  queryId: string;
  category: string;
  expectedStatus: string;
  actualStatus: string;
  rounds: number;
  searchCalls: number;
  getCalls: number;
  loadedIds: string[];
  relevantIds: string[];
  loadedRelevantCount: number;
  top1Hit: boolean;
  anyRelevantHit: boolean;
  cluesExtracted: number;
  totalCitations: number;
  invalidCitations: number;
  strictAbstainPass: boolean | null;
  noFalseSupportPass: boolean | null;
  hasConflictOrClarification: boolean;
  rejectedCount: number;
  latencyMs: number;
}

async function runOneQuery(q: any, idx: number): Promise<E2eQueryReport> {
  const t0 = performance.now();
  let step: any = await startEvidenceRecall(
    { query: q.query, corrections: [], today: dataset.today },
    `eval-ip-${idx % 4}`,
  );
  let rounds = 1;
  let searchCalls = 0;
  let getCalls = 0;
  const loadedIds: string[] = [];

  while (step.phase === "tools") {
    const results: { callId: string; result: unknown }[] = [];
    for (const call of step.calls) {
      if (call.name === "search_memories") {
        searchCalls++;
        const found = searchMemories(memories, call.args, "hybrid");
        results.push({ callId: call.id, result: found });
      } else if (call.name === "get_memory") {
        getCalls++;
        const id = String(call.args.id ?? "");
        const mem = memById.get(id) ?? null;
        if (mem && !loadedIds.includes(id)) loadedIds.push(id);
        results.push({ callId: call.id, result: { memory: mem ? toAgentMemory(mem) : null } });
      }
    }
    rounds++;
    step = await continueEvidenceRecall({ sessionId: step.sessionId, results });
  }

  const latencyMs = Math.round(performance.now() - t0);
  const res = step.result;
  const loadedSet = new Set(loadedIds);
  const relSet = new Set<string>(q.relevantIds);

  // Strict field-matched & origin-checked verbatim citation audit
  let totalCitations = 0;
  let invalidCitations = 0;
  for (const c of res.comparisons ?? []) {
    if (c.status === "unknown") continue;
    const mem = memById.get(c.memoryId);
    const sources = c.sources ?? [];
    if (!sources.length) {
      totalCitations++;
      invalidCitations++;
      continue;
    }
    for (const src of sources) {
      totalCitations++;
      const ok = Boolean(
        mem &&
        loadedSet.has(c.memoryId) &&
        src.quote &&
        src.quote.trim().length > 0 &&
        mem.sources.some(
          (s) =>
            s.origin !== "image_model" &&
            s.field === src.field &&
            s.text.includes(src.quote),
        ),
      );
      if (!ok) invalidCitations++;
    }
  }

  const anySup = (res.comparisons ?? []).some((c: any) => c.status === "supported");
  const anyConf = (res.comparisons ?? []).some((c: any) => c.status === "conflict");
  const isNoEv = q.expectedStatus === "no_evidence";
  const top1Id = res.candidates?.[0]?.memoryId ?? null;

  return {
    queryId: q.id,
    category: q.category,
    expectedStatus: q.expectedStatus,
    actualStatus: res.status,
    rounds,
    searchCalls,
    getCalls,
    loadedIds,
    relevantIds: q.relevantIds,
    loadedRelevantCount: q.relevantIds.filter((id: string) => loadedSet.has(id)).length,
    top1Hit: Boolean(top1Id && relSet.has(top1Id)),
    anyRelevantHit: q.relevantIds.some((id: string) => loadedSet.has(id)),
    cluesExtracted: (res.clues ?? []).length,
    totalCitations,
    invalidCitations,
    strictAbstainPass: isNoEv ? (!anySup && !anyConf) : null,
    noFalseSupportPass: isNoEv ? !anySup : null,
    hasConflictOrClarification: anyConf || Boolean(res.clarification),
    rejectedCount: res.rejected ?? 0,
    latencyMs,
  };
}

async function mapConcurrent<T, R>(items: T[], concurrency: number, fn: (item: T, index: number) => Promise<R>): Promise<R[]> {
  const results: R[] = new Array(items.length);
  let next = 0;
  async function worker() {
    while (next < items.length) {
      const idx = next++;
      results[idx] = await fn(items[idx]!, idx);
    }
  }
  await Promise.all(Array.from({ length: Math.min(concurrency, items.length) }, () => worker()));
  return results;
}

async function main() {
  console.log("=== Experiment B: True Natural-Language Full-Pipeline E2E Evaluation (60 queries, ZERO goldClues, ZERO preset searchTerms) ===");
  const tStart = performance.now();
  // Concurrency 3 by default (set EVAL_CONCURRENCY=1 for strict-rate-limited endpoints)
  const concurrency = Math.max(1, Math.min(4, Number(process.env.EVAL_CONCURRENCY || "3")));
  const reports = await mapConcurrent(dataset.queries, concurrency, async (q: any, i: number) => {
    let r: E2eQueryReport | null = null;
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        r = await runOneQuery(q, i);
        break;
      } catch (err) {
        if (attempt === 3) throw err;
        await new Promise((res) => setTimeout(res, 1500 * attempt));
      }
    }
    if (!r) throw new Error("Unreachable");
    process.stdout.write(`  [E2E-NL] ${i + 1}/60 ${q.id} (${q.category}) -> status=${r.actualStatus} loaded=${r.loadedIds.length} hit=${r.anyRelevantHit} invCite=${r.invalidCitations}/${r.totalCitations} ${r.latencyMs}ms\n`);
    return r;
  });

  const rel = reports.filter((r) => r.relevantIds.length > 0);
  const abs = reports.filter((r) => r.expectedStatus === "no_evidence");
  const confQs = reports.filter((r) => r.category === "conflict_mix");
  const absNeverMatched = abs.filter((r) => r.actualStatus !== "matched").length;

  const loadedRecall =
    rel.reduce((s, r) => s + r.loadedRelevantCount / r.relevantIds.length, 0) / Math.max(1, rel.length);
  const anyHitRate = rel.filter((r) => r.anyRelevantHit).length / Math.max(1, rel.length);
  const top1HitRate = rel.filter((r) => r.top1Hit).length / Math.max(1, rel.length);

  const totalCitations = reports.reduce((s, r) => s + r.totalCitations, 0);
  const invalidCitations = reports.reduce((s, r) => s + r.invalidCitations, 0);
  const strictAbsOk = abs.filter((r) => r.strictAbstainPass).length;
  const noSupAbsOk = abs.filter((r) => r.noFalseSupportPass).length;
  const confSurfaceOk = confQs.filter((r) => r.hasConflictOrClarification).length;

  const lats = reports.map((r) => r.latencyMs).sort((a, b) => a - b);
  const avgLat = Math.round(lats.reduce((s, x) => s + x, 0) / lats.length);
  const p95Lat = lats[Math.min(lats.length - 1, Math.floor(lats.length * 0.95))] ?? 0;

  const summary = {
    protocol: "True Natural-Language Full-Pipeline End-to-End (startEvidenceRecall + continueEvidenceRecall, ZERO goldClues, ZERO preset searchTerms)",
    generatedAt: new Date().toISOString(),
    totalWallTimeSec: +((performance.now() - tStart) / 1000).toFixed(1),
    totalQueries: reports.length,
    relevantQueries: rel.length,
    abstentionQueries: abs.length,
    autonomousLoadedRecall: +loadedRecall.toFixed(4),
    autonomousAnyRelevantHitRate: +anyHitRate.toFixed(4),
    autonomousTop1HitRate: +top1HitRate.toFixed(4),
    strictFieldMatchedInvalidCitationRate: +(invalidCitations / Math.max(1, totalCitations)).toFixed(4),
    strictFieldMatchedInvalidCitationDetail: `${invalidCitations}/${totalCitations}`,
    strictZeroConflictAbstentionRate: +(strictAbsOk / Math.max(1, abs.length)).toFixed(4),
    strictZeroConflictAbstentionDetail: `${strictAbsOk}/${abs.length}`,
    noFalseSupportAbstentionRate: +(noSupAbsOk / Math.max(1, abs.length)).toFixed(4),
    noFalseSupportAbstentionDetail: `${noSupAbsOk}/${abs.length}`,
    abstentionNeverFalselyMatchedRate: +(absNeverMatched / Math.max(1, abs.length)).toFixed(4),
    abstentionNeverFalselyMatchedDetail: `${absNeverMatched}/${abs.length}`,
    conflictClarificationSurfacingRate: +(confSurfaceOk / Math.max(1, confQs.length)).toFixed(4),
    conflictClarificationSurfacingDetail: `${confSurfaceOk}/${confQs.length}`,
    avgRounds: +(reports.reduce((s, r) => s + r.rounds, 0) / reports.length).toFixed(2),
    avgSearchCalls: +(reports.reduce((s, r) => s + r.searchCalls, 0) / reports.length).toFixed(2),
    avgGetCalls: +(reports.reduce((s, r) => s + r.getCalls, 0) / reports.length).toFixed(2),
    avgLatencyMs: avgLat,
    p95LatencyMs: p95Lat,
    totalRejectedByGuards: reports.reduce((s, r) => s + r.rejectedCount, 0),
    perQuery: reports,
  };

  const outPath = path.resolve(import.meta.dirname, "results-e2e-nl.json");
  fs.writeFileSync(outPath, JSON.stringify(summary, null, 2), "utf-8");
  console.log("\n=== EXPERIMENT B SUMMARY ===");
  const { perQuery: _omit, ...brief } = summary;
  console.log(JSON.stringify(brief, null, 2));
}

main().catch((err) => {
  console.error("E2E NL eval failed:", err);
  process.exit(1);
});

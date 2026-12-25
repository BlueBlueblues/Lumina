import { afterEach, expect, it, vi } from "vitest";
import { AppError } from "../src/lib/errors.js";
import { deepSeek } from "../src/providers/deepseek.provider.js";
import { continueEvidenceRecall, startEvidenceRecall } from "../src/services/evidence-agent.js";

afterEach(() => vi.restoreAllMocks());

it.each([
  { invented: true, state: "stop", rejected: 1 },
  { invented: false, state: "verified", rejected: 0 },
])("publishes $state from the verified evidence counts", async ({ invented, state, rejected }) => {
  const id = "family";
  const grandmother = { field: "oral:外婆:2025-10-01", text: "那天下了雨。", origin: "user" };
  const mother = { field: "oral:妈妈:2025-10-02", text: "那天没下雨。", origin: "user" };
  const call = (id: string, name: string, args: object) => ({
    id, type: "function" as const, function: { name, arguments: JSON.stringify(args) },
  });
  const reply = { role: "assistant" as const, content: null, refusal: null };
  vi.spyOn(deepSeek, "toolTurn")
    .mockResolvedValueOnce({ ...reply, tool_calls: [call("s", "search_memories", { terms: ["下雨"], limit: 3 })] })
    .mockResolvedValueOnce({ ...reply, tool_calls: [call("g", "get_memory", { id })] })
    .mockResolvedValueOnce(reply);
  vi.spyOn(deepSeek, "json")
    .mockResolvedValueOnce({
      clues: [{ id: "c", text: "当时下雨" }],
      comparisons: [
        { memoryId: id, clueId: "c", sourceField: grandmother.field, status: "supported", sources: [
          { field: grandmother.field, quote: grandmother.text },
          ...(invented ? [{ field: grandmother.field, quote: "原文里不存在的句子" }] : []),
        ] },
        { memoryId: id, clueId: "c", sourceField: mother.field, status: "conflict",
          sources: [{ field: mother.field, quote: mother.text }] },
      ],
      clarification: null, state: "verified",
    })
    .mockResolvedValueOnce({ approved: ["v0_0", "v1_0"] });
  const { sessionId } = await startEvidenceRecall({ query: "那天下雨了吗", corrections: [], today: "2026-12-08" }) as { sessionId: string };
  await continueEvidenceRecall({ sessionId, results: [{ callId: "s", result: {
    matches: [{ id, title: "旧照片", date: "2025-10-01", excerpt: grandmother.text }], total: 1, searched: 1,
  } }] });
  const response = await continueEvidenceRecall({ sessionId, results: [{ callId: "g", result: {
    memory: { id, title: "旧照片", date: "2025-10-01", sources: [grandmother, mother] },
  } }] });
  expect(response).toMatchObject({ phase: "done", result: { checkedQuotes: 2, rejected, state } });
  expect(JSON.stringify(response)).not.toContain("原文里不存在的句子");
  const jsonSpy = vi.mocked(deepSeek.json);
  expect(jsonSpy).toHaveBeenCalledTimes(2);
  expect(jsonSpy.mock.calls[0]?.[2]).toMatchObject({ temperature: 0 });
  expect(jsonSpy.mock.calls[1]?.[2]).toMatchObject({ temperature: 0 });
});

it("falls back to deterministic no_evidence instead of 502 when memories are empty", async () => {
  const call = (id: string, name: string, args: object) => ({
    id, type: "function" as const, function: { name, arguments: JSON.stringify(args) },
  });
  const reply = { role: "assistant" as const, content: null, refusal: null };
  vi.spyOn(deepSeek, "toolTurn")
    .mockResolvedValueOnce({ ...reply, tool_calls: [call("s", "search_memories", { terms: ["冰岛"], limit: 3 })] })
    .mockResolvedValueOnce(reply);
  vi.spyOn(deepSeek, "json").mockRejectedValueOnce(new AppError(502, "ai_invalid_response", "invalid"));
  const { sessionId } = await startEvidenceRecall({ query: "外公在冰岛蓝湖捡到的紫色潜水表？", corrections: [], today: "2026-12-25" }) as { sessionId: string };
  const response = await continueEvidenceRecall({ sessionId, results: [{ callId: "s", result: {
    matches: [], total: 0, searched: 30,
  } }] });
  expect(response).toMatchObject({
    phase: "done",
    result: { status: "no_evidence", comparisons: [], candidates: [], checkedQuotes: 0, rejected: 0 },
  });
});

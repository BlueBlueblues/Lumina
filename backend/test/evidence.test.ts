import { describe, expect, it } from "vitest";
import { validateEvidence, buildClarification, reconcileOralComparisons } from "../src/services/evidence-validation.js";
import type { EvidenceMemory, EvidenceResult } from "../src/schemas/evidence.schema.js";
const memory: EvidenceMemory = { id: "m1", date: "2025-09-25", title: "河边", generated: "和小林看晚霞", sources: [{field:"user_note",text:"今天去了河边。",origin:"user"},{field:"image_scene",text:"和小林看晚霞",origin:"image_model"}] };
function result(quote: string, field = "user_note", status: "supported" | "conflict" | "unknown" = "supported"): EvidenceResult {
  return { clues: [{id:"c1",text:"和小林在一起"}], comparisons: [{memoryId:"m1",clueId:"c1",status,sources:[{field,quote}]}], clarification:null };
}
describe("evidence quote guard", () => {
  it("retains opposite speaker accounts and refuses to treat their card as unanimous", () => {
    const first = { field: "oral:外婆:2026-12-01", text: "那天下雨了。", origin: "user" as const };
    const second = { field: "oral:妈妈:2026-12-02", text: "那天没有下雨。", origin: "user" as const };
    const row = { ...memory, sources: [first, second] };
    const response: EvidenceResult = {
      clues: [{ id: "c1", text: "那天下雨了" }],
      comparisons: [
        { memoryId: row.id, clueId: "c1", status: "supported", sources: [{ field: first.field, quote: first.text }] },
        { memoryId: row.id, clueId: "c1", sourceField: first.field, status: "supported", sources: [{ field: first.field, quote: first.text }] },
        { memoryId: row.id, clueId: "c1", sourceField: second.field, status: "conflict", sources: [{ field: second.field, quote: second.text }] },
      ],
      clarification: null,
    };
    const checked = validateEvidence(response, [row]);
    reconcileOralComparisons(checked.comparisons);
    expect(checked.comparisons.map((item) => item.status)).toEqual(["unknown", "supported", "conflict"]);
    expect(checked.comparisons[0]?.sources).toEqual([]);
    response.comparisons[2]!.sources = [{ field: first.field, quote: first.text }];
    expect(validateEvidence(response, [row]).comparisons[2]?.status).toBe("unknown");
  });
  it("accepts exact original quotes", () => expect(validateEvidence(result("今天去了河边。"),[memory]).comparisons[0]?.status).toBe("supported"));
  it("counts separately blocked quotes and retains exact quotes in the same claim", () => {
    const response = result("今天去了河边。");
    response.comparisons[0]!.sources.push(
      { field: "user_note", quote: "编造的一句" },
      { field: "image_scene", quote: "和小林看晚霞" },
    );
    const checked = validateEvidence(response, [memory]);
    expect(checked.rejected).toBe(2);
    expect(checked.comparisons[0]?.sources).toEqual([{ field: "user_note", quote: "今天去了河边。" }]);
  });
  it("counts an invented date quote even when local metadata can resolve the date", () => {
    const response = result("2025-09-24", "record_date");
    response.clues[0]!.text = "记录时间：2025年9月25日";
    const datedMemory = { ...memory, sources: [...memory.sources, { field: "record_date", text: memory.date, origin: "metadata" as const }] };
    const checked = validateEvidence(response, [datedMemory], "2026-12-08");
    expect(checked.rejected).toBe(1);
    expect(checked.comparisons[0]?.sources).toEqual([{ field: "record_date", quote: memory.date }]);
  });
  it("downgrades invented quotes instead of inventing evidence", () => expect(validateEvidence(result("和小林去了河边"),[memory]).comparisons[0]?.status).toBe("unknown"));
  it("does not use image-model observations as user evidence", () => expect(validateEvidence(result("和小林看晚霞","image_scene"),[memory]).comparisons[0]?.status).toBe("unknown"));
  it("rejects nonexistent memory IDs", () => { const r=result("今天去了河边。");r.comparisons[0]!.memoryId="fake";expect(validateEvidence(r,[memory]).comparisons.every(c=>c.status==="unknown")).toBe(true); });
  it("fills missing claims as unknown, never conflict", () => expect(validateEvidence({...result("x"),comparisons:[]},[memory]).comparisons[0]?.status).toBe("unknown"));
  it("requires an actual quote for explicit contradictions", () => expect(validateEvidence(result("从没去过河边","user_note","conflict"),[memory]).comparisons[0]?.status).toBe("unknown"));
  it("removes citations for unknown claims", () => expect(validateEvidence(result("今天去了河边。","user_note","unknown"),[memory]).comparisons[0]?.sources).toEqual([]));
  it("cannot cite generated writing as an original field", () => expect(validateEvidence(result("和小林看晚霞","generated"),[memory]).comparisons[0]?.status).toBe("unknown"));
  it("does not suggest an unrecorded alternative such as being alone", () => {const r=result("x");r.comparisons.push({memoryId:"m2",clueId:"c1",status:"unknown",sources:[]});const c=buildClarification(r,"uncertain");expect(c?.question).not.toContain("独自");expect(c?.options[0]?.text).toContain("和小林在一起");});
  it("does not fabricate clarification options when there is no evidence", () => expect(buildClarification(result("x"),"no_evidence")?.options).toEqual([]));
  it("synchronizes record-level approved oral quotes back into missing/unknown per-speaker entries", () => {
    const grandma = { field: "oral:外婆:2026-12-23", text: "桂花树下这张是舅舅拿海鸥胶片机拍的。", origin: "user" as const };
    const mom = { field: "oral:妈妈:2026-12-24", text: "爸爸拿数码相机拍的。", origin: "user" as const };
    const row = { ...memory, id: "seed_oral_osmanthus", sources: [grandma, mom] };
    const response: EvidenceResult = {
      clues: [{ id: "c1", text: "外婆和妈妈各自对拍摄者的说法" }],
      comparisons: [
        {
          memoryId: row.id,
          clueId: "c1",
          status: "supported",
          sources: [
            { field: grandma.field, quote: grandma.text },
            { field: mom.field, quote: mom.text },
          ],
        },
        { memoryId: row.id, clueId: "c1", sourceField: grandma.field, status: "supported", sources: [{ field: grandma.field, quote: grandma.text }] },
        { memoryId: row.id, clueId: "c1", sourceField: mom.field, status: "unknown", sources: [] },
      ],
      clarification: null,
    };
    const checked = validateEvidence(response, [row]);
    reconcileOralComparisons(checked.comparisons);
    const momItem = checked.comparisons.find((c) => c.sourceField === mom.field);
    expect(momItem?.status).toBe("supported");
    expect(momItem?.sources).toEqual([{ field: mom.field, quote: mom.text }]);
  });
});

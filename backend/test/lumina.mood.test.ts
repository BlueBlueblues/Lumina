import { describe, expect, it } from "vitest";
import {
  luminaInferMoodRequestSchema,
  luminaInferMoodResultSchema,
} from "../src/schemas/lumina.schema.js";
import { normalizeInferredMood } from "../src/services/lumina.service.js";

describe("Lumina Russell 2D mood inference", () => {
  it("validates infer-mood request payloads", () => {
    const ok = luminaInferMoodRequestSchema.parse({
      text: "今天其实有点撑不住，书摊在桌上没翻页",
      context: "oral",
      speaker: "外婆",
    });
    expect(ok.context).toBe("oral");
    expect(ok.speaker).toBe("外婆");

    expect(() =>
      luminaInferMoodRequestSchema.parse({ text: "   " }),
    ).toThrow();
  });

  it("strips hallucinated evidence phrases and keeps angular/radial bounds valid even across 0/360", () => {
    const sourceText = "今天其实有点撑不住，书摊在桌上没翻页";
    const parsed = luminaInferMoodResultSchema.parse({
      phi: 350,
      r: 0.72,
      phiMin: 332,
      phiMax: 12,
      rMin: 0.9,
      rMax: 0.4,
      confidence: 0.84,
      evidence: ["有点撑不住", "在地铁站哭了", "没翻页", "有点撑不住"],
      rationale: "原文透露出疲惫与无力感，建议落在低落偏强烈区间。",
    });
    const norm = normalizeInferredMood(parsed, sourceText);
    expect(norm.evidence).toEqual(["有点撑不住", "没翻页"]);
    expect(norm.phiMin).toBe(332);
    expect(norm.phiMax).toBe(12);
    expect(norm.rMin).toBeLessThan(norm.r);
    expect(norm.rMax).toBeGreaterThan(norm.r);
  });
});

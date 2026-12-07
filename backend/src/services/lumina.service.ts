import { config } from "../config.js";
import { sentenceSources, selectGroundedText, type Sentence } from "./grounded-writing.js";
import {
  LUMINA_INFER_MOOD_PROMPT,
  LUMINA_OBSERVE_PROMPT,
  LUMINA_PHOTO_QUESTION_PROMPT,
  LUMINA_TEXT_REPLY_PROMPT,
  LUMINA_WRITE_PROMPT,
} from "../prompts/lumina.prompts.js";
import { deepSeek } from "../providers/deepseek.provider.js";
import {
  luminaFactsResultSchema,
  luminaInferMoodResultSchema,
  luminaQuestionResultSchema,
  luminaReplyResultSchema,
  luminaTextResultSchema,
  type LuminaInferMoodRequest,
  type LuminaInferMoodResult,
  type LuminaObserveRequest,
  type LuminaPhotoQuestionRequest,
  type LuminaTextIntegrateRequest,
  type LuminaTextReplyRequest,
  type LuminaWriteRequest,
} from "../schemas/lumina.schema.js";

export async function observeLuminaPhoto(input: LuminaObserveRequest) {
  const userPrompt = [
    `拍摄时间：${input.iso}`,
    "请观察照片，输出画面事实 JSON。",
    "subjects 只列明确可见的主体；absence 只列值得注意的缺席；palette 给出最多 5 个主色。",
  ].join("\n");

  return deepSeek.visionJson(
    LUMINA_OBSERVE_PROMPT,
    userPrompt,
    input.image,
    luminaFactsResultSchema,
    { maxTokens: 900, model: config.DEEPSEEK_VISION_MODEL },
  );
}

export async function writeLuminaText(input: LuminaWriteRequest) {
  return deepSeek.json(
    [
      { role: "system", content: LUMINA_WRITE_PROMPT },
      {
        role: "user",
        content: JSON.stringify({
          stage: input.stage,
          variant: input.variant,
          facts: input.facts,
          mood: input.mood ?? null,
          note: input.note ?? "",
          extra: input.extra ?? "",
        }),
      },
    ],
    luminaTextResultSchema,
    { maxTokens: 800, temperature: 0.35 },
  );
}

export async function replyLuminaText(input: LuminaTextReplyRequest) {
  const result = await deepSeek.json(
    [
      { role: "system", content: LUMINA_TEXT_REPLY_PROMPT },
      {
        role: "user",
        content: JSON.stringify({
          turns: input.turns,
          mood: input.mood ?? null,
        }),
      },
    ],
    luminaReplyResultSchema,
    { maxTokens: 300, temperature: 0.3 },
  );
  const askedQuestions = new Set(
    input.turns
      .filter((t) => t.role === "it")
      .flatMap((t) => [t.question ?? "", t.text])
      .map((s) => s.trim())
      .filter(Boolean),
  );
  const cleanedQuestion = result.question.trim();
  const question = cleanedQuestion && !askedQuestions.has(cleanedQuestion) ? cleanedQuestion : "";
  return { reply: result.reply, question };
}

export async function integrateLuminaText(input: LuminaTextIntegrateRequest) {
  return selectGroundedText(sentenceSources(input.turns.filter(t=>t.role==="me").map(t=>t.text)));
}

export async function questionLuminaPhoto(
  input: LuminaPhotoQuestionRequest,
) {
  return deepSeek.json(
    [
      { role: "system", content: LUMINA_PHOTO_QUESTION_PROMPT },
      {
        role: "user",
        content: JSON.stringify({
          facts: input.facts,
          mood: input.mood ?? null,
          note: input.note,
        }),
      },
    ],
    luminaQuestionResultSchema,
    { maxTokens: 200 },
  );
}

function wrap360(deg: number): number {
  return ((deg % 360) + 360) % 360;
}

function signedAngleDiff(target: number, center: number): number {
  return ((target - center + 540) % 360) - 180;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export function normalizeInferredMood(
  raw: LuminaInferMoodResult,
  sourceText: string,
): LuminaInferMoodResult {
  const phi = wrap360(raw.phi);
  const r = Number(clamp(raw.r, 0.08, 0.96).toFixed(2));
  let d1 = signedAngleDiff(raw.phiMin, phi);
  let d2 = signedAngleDiff(raw.phiMax, phi);
  if (d1 > d2) [d1, d2] = [d2, d1];
  const offMin = clamp(d1 >= 0 ? -18 : d1, -36, -8);
  const offMax = clamp(d2 <= 0 ? 18 : d2, 8, 36);

  const rMin = Number(clamp(Math.min(raw.rMin, r - 0.08), 0.05, r - 0.04).toFixed(2));
  const rMax = Number(clamp(Math.max(raw.rMax, r + 0.08), Math.min(0.98, r + 0.04), 0.98).toFixed(2));

  const seen = new Set<string>();
  const evidence = (raw.evidence ?? [])
    .map((s) => s.trim())
    .filter((s) => {
      if (!s || seen.has(s) || !sourceText.includes(s)) return false;
      seen.add(s);
      return true;
    })
    .slice(0, 3);

  return {
    phi: Math.round(phi),
    r,
    phiMin: Math.round(wrap360(phi + offMin)),
    phiMax: Math.round(wrap360(phi + offMax)),
    rMin,
    rMax,
    confidence: Number(clamp(raw.confidence ?? 0.75, 0.1, 0.99).toFixed(2)),
    evidence,
    rationale: raw.rationale.trim(),
  };
}

export async function inferLuminaMood(input: LuminaInferMoodRequest) {
  const raw = await deepSeek.json(
    [
      { role: "system", content: LUMINA_INFER_MOOD_PROMPT },
      {
        role: "user",
        content: JSON.stringify({
          context: input.context,
          speaker: input.speaker ?? null,
          text: input.text,
        }),
      },
    ],
    luminaInferMoodResultSchema,
    { maxTokens: 360, temperature: 0.25 },
  );
  return {
    ...normalizeInferredMood(raw, input.text),
    source: "deepseek" as const,
  };
}

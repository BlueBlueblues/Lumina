import { z } from "zod";

const moodObjectSchema = z.object({
  phi: z.number().nullish(),
  r: z.number().min(0).max(1).nullish(),
  valence: z.number().min(-1).max(1).nullish(),
  arousal: z.number().min(-1).max(1).nullish(),
  anchor: z.string().max(10).nullish(),
  label: z.string().max(40).nullish(),
  color: z.string().max(20).nullish(),
});

export const BANNED_TRIGGER_RE =
  /\b(?:chinese\s+painting|calligraphy|seal|stamp|watermark|signature)\b|(?:国画|水墨画|书法|题字|印章|落款|签名)/gi;

export function sanitizeBannedVisualTriggers(input: string): string {
  return input
    .replace(BANNED_TRIGGER_RE, " ")
    .replace(/\s{2,}/g, " ")
    .trim();
}

export const postcardExtractRequestSchema = z.object({
  note: z.string().trim().min(1).max(4_000),
  mood: z.union([moodObjectSchema, z.string().max(40)]).nullable().optional(),
});

export const postcardExtractResultSchema = z.object({
  type: z.enum(["scene", "minimal"]).catch("scene"),
  imagery_zh: z.array(z.string().trim().min(1).max(30)).min(1).max(6),
  focal_motifs_en: z.string().trim().min(10).max(600),
  palette_key: z
    .enum(["watercolor_warm", "watercolor_cool", "elegant_mist", "winter_ink"])
    .catch("watercolor_warm"),
  palette_en: z.string().trim().min(5).max(400),
  mood_phrase_zh: z.string().trim().min(1).max(40).catch("安静柔和的氛围"),
  redacted_items: z.array(z.string().trim().max(30)).max(12).catch([]),
});

export const postcardGenerateRequestSchema = z
  .object({
    type: z.enum(["scene", "minimal"]).default("scene"),
    focal_motifs_en: z.string().trim().min(8).max(600),
    palette_en: z.string().trim().min(5).max(400),
  })
  .strict();

export type PostcardExtractRequest = z.infer<typeof postcardExtractRequestSchema>;
export type PostcardExtractResult = z.infer<typeof postcardExtractResultSchema>;
export type PostcardGenerateRequest = z.infer<typeof postcardGenerateRequestSchema>;

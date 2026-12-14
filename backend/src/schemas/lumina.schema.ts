import { z } from "zod";

const moodSchema = z
  .object({
    phi: z.number().nullish(),
    r: z.number().min(0).max(1).nullish(),
    valence: z.number().min(-1).max(1).nullish(),
    arousal: z.number().min(-1).max(1).nullish(),
    anchor: z.string().max(10).nullish(),
    label: z.string().max(40).nullish(),
    color: z.string().max(20).nullish(),
  })
  .nullable()
  .optional();

const factsSchema = z
  .object({
    scene: z.string().max(200).nullish(),
    time: z.string().max(50).nullish(),
    light: z.string().max(200).nullish(),
    subjects: z.array(z.string().max(100)).max(30).catch([]),
    absence: z.array(z.string().max(100)).max(30).catch([]),
    text_spans: z.array(z.string().max(200)).max(30).catch([]),
    palette: z.array(z.string().max(20)).max(10).catch([]),
    brightness: z.number().min(0).max(1).nullish(),
    saturation: z.number().min(0).max(1).nullish(),
    conf: z.number().min(0).max(1).nullish(),
  })
  .passthrough();

const turnSchema = z.object({
  role: z.enum(["me", "it"]),
  text: z.string().max(8_000).default(""),
  question: z.string().max(300).optional(),
});

export const luminaObserveRequestSchema = z.object({
  image: z
    .string()
    .max(6_000_000)
    .regex(
      /^data:image\/(?:png|jpe?g|webp);base64,[A-Za-z0-9+/=]+$/,
      "Expected a base64 image data URL",
    ),
  iso: z.string().min(1).max(100),
});

export const luminaWriteRequestSchema = z.object({
  facts: factsSchema,
  mood: moodSchema,
  note: z.string().max(4_000).optional().default(""),
  extra: z.string().max(4_000).optional().default(""),
  stage: z.enum(["draft", "memory", "final"]).default("draft"),
  variant: z.number().int().min(0).max(2).default(0),
});

export const luminaTextReplyRequestSchema = z.object({
  turns: z.array(turnSchema).min(1).max(100),
  mood: moodSchema,
});

export const luminaTextIntegrateRequestSchema = z.object({
  turns: z.array(turnSchema).min(1).max(100),
  mood: moodSchema,
});

export const luminaPhotoQuestionRequestSchema = z.object({
  facts: factsSchema,
  mood: moodSchema,
  note: z.string().max(4_000).optional().default(""),
});

export const luminaFactsResultSchema = z.object({
  scene: z.string().max(200).catch(""),
  time: z.string().max(50).catch(""),
  light: z.string().max(200).catch(""),
  subjects: z.array(z.string().max(100)).max(30).catch([]),
  absence: z.array(z.string().max(100)).max(30).catch([]),
  text_spans: z.array(z.string().max(200)).max(30).catch([]),
  palette: z.array(z.string().max(20)).max(10).catch([]),
  brightness: z.number().min(0).max(1).catch(0.5),
  saturation: z.number().min(0).max(1).catch(0.4),
  conf: z.number().min(0).max(1).catch(0.6),
});

export const luminaTextResultSchema = z.object({
  text: z.string().trim().min(1).max(4_000),
});

export const luminaReplyResultSchema = z.object({
  reply: z.string().trim().min(1).max(1_000),
  question: z.string().max(300).catch(""),
});

export const luminaQuestionResultSchema = z.object({
  question: z.string().trim().min(1).max(300),
});

export const luminaInferMoodRequestSchema = z.object({
  text: z.string().trim().min(1).max(4_000),
  context: z.enum(["journal", "oral", "photo"]).default("journal"),
  speaker: z.string().trim().max(40).optional(),
});

export const luminaInferMoodResultSchema = z.object({
  phi: z.number().min(0).max(360),
  r: z.number().min(0.08).max(0.96),
  phiMin: z.number().min(0).max(360),
  phiMax: z.number().min(0).max(360),
  rMin: z.number().min(0.05).max(0.96),
  rMax: z.number().min(0.08).max(0.98),
  confidence: z.number().min(0).max(1).catch(0.75),
  evidence: z.array(z.string().max(40)).max(4).catch([]),
  rationale: z.string().trim().min(1).max(180),
});

export type LuminaObserveRequest = z.infer<typeof luminaObserveRequestSchema>;
export type LuminaWriteRequest = z.infer<typeof luminaWriteRequestSchema>;
export type LuminaTextReplyRequest = z.infer<
  typeof luminaTextReplyRequestSchema
>;
export type LuminaTextIntegrateRequest = z.infer<
  typeof luminaTextIntegrateRequestSchema
>;
export type LuminaPhotoQuestionRequest = z.infer<
  typeof luminaPhotoQuestionRequestSchema
>;
export type LuminaInferMoodRequest = z.infer<
  typeof luminaInferMoodRequestSchema
>;
export type LuminaInferMoodResult = z.infer<typeof luminaInferMoodResultSchema>;

export const shiguangChatRequestSchema = z.object({
  message: z.string().trim().min(1).max(1_000),
  history: z.array(z.object({
    role: z.enum(["user", "assistant"]),
    text: z.string().trim().min(1).max(600),
  })).max(10).default([]),
  context: z.object({
    timeOfDay: z.string().max(40).optional(),
    pondWeather: z.string().max(40).optional(),
    emotionSummary: z.string().max(240).optional(),
    familyHint: z.string().max(240).optional(),
    userMemories: z.array(z.object({
      key: z.string().trim().min(1).max(40),
      value: z.string().trim().min(1).max(160),
    })).max(20).optional(),
  }).default({}),
  toolContext: z.object({
    intent: z.enum(["chat", "emotion_review", "family_scan", "interview_prep", "memory_verify"]).default("chat"),
    emotion: z.object({
      daysCount: z.number().int().min(0),
      baseline: z.number(),
      latestValence: z.number(),
      trigger: z.string().nullable(),
      anchor: z.object({ date: z.string(), excerpt: z.string() }).nullable().optional(),
    }).optional(),
    familyCandidates: z.array(z.object({
      title: z.string().max(120),
      kind: z.string().max(40),
      speaker: z.string().max(80).optional(),
    })).max(4).optional(),
    interviewTarget: z.object({
      title: z.string().max(120),
      speakers: z.array(z.string().max(40)).max(10),
      existingSummary: z.string().max(600).optional(),
    }).optional(),
    verifiedQuotes: z.array(z.object({
      speaker: z.string().max(40).optional(),
      date: z.string().max(40).optional(),
      quote: z.string().max(260),
      status: z.string().max(20).optional(),
    })).max(6).optional(),
    rejectedCount: z.number().int().min(0).max(64).default(0),
  }).optional(),
});

export const shiguangChatResponseSchema = z.object({
  reply: z.string().trim().min(1).max(900),
  state: z.enum(["calm", "care", "verified", "stop"]),
  questions: z.array(z.string().trim().min(2).max(140)).max(3).optional(),
});

export type ShiguangChatRequest = z.infer<typeof shiguangChatRequestSchema>;
export type ShiguangChatResponse = z.infer<typeof shiguangChatResponseSchema>;

export const asrTranscribeRequestSchema = z.object({
  audioBase64: z.string().min(16).max(9_000_000),
  mimeType: z.string().trim().max(80).default("audio/webm"),
});

export type AsrTranscribeRequest = z.infer<typeof asrTranscribeRequestSchema>;

export const ttsSpeakRequestSchema = z.object({
  text: z.string().trim().min(1, "请先提供要朗读的文字。").max(450, "单次语音播报最多支持 450 字。"),
  scene: z.enum(["shiguang", "recall"]).default("shiguang"),
  speed: z.coerce.number().min(0.75).max(1.3).default(0.98),
});

export type TtsSpeakRequest = z.infer<typeof ttsSpeakRequestSchema>;

import { z } from "zod";

export const isoDateSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Expected YYYY-MM-DD");

export const memoryIdSchema = z.string().trim().min(1).max(140);

const oralStorySchema = z.object({
  id: z.string().min(1).max(140),
  speaker: z.string().trim().min(1).max(20),
  recordedAt: isoDateSchema,
  answers: z.object({
    whoTook: z.string().max(160).optional(),
    whoElse: z.string().max(160).optional(),
    vivid: z.string().max(200).optional(),
  }),
  note: z.string().max(2_000).optional(),
  mood: z.object({
    phi: z.number().optional(),
    r: z.number().optional(),
    valence: z.number().optional(),
    arousal: z.number().optional(),
    anchor: z.string().max(20).optional(),
    label: z.string().max(40).optional(),
    color: z.string().max(40).optional(),
  }).optional(),
});

export const originalRecordSchema = z.object({
  version: z.literal(1),
  note: z.string().max(100_000),
  extra: z.string().max(50_000),
  chat: z.array(z.object({ role: z.enum(["me", "it"]), text: z.string().max(16_000), question: z.string().max(1_000).optional() })).max(100),
  kind: z.literal("oral").optional(),
  oralStories: z.array(oralStorySchema).max(30).optional(),
}).refine(value => JSON.stringify(value).length <= 200_000, "Original source text exceeds sync limit");

export const memoryContentSchema = z.object({
  title: z.string().max(200).default(""),
  content: z.union([
    z.string().max(200_000),
    z.string().max(1_000_000).regex(/^LUMINA_E2EE_V1:[A-Za-z0-9+/]{16}\.[A-Za-z0-9+/]+={0,2}$/),
  ]).default(""),
  recordDate: isoDateSchema.optional(),
  mood: z.string().trim().max(40).optional(),
  tags: z.array(z.string().trim().min(1).max(40)).max(30).default([]),
  aiFacts: z.array(z.string().trim().min(1).max(2_000)).max(50).default([]),
  supplement: z.string().max(50_000).optional(),
  original: originalRecordSchema.nullable().optional(),
  hasPhoto: z.boolean().default(false),
});

export const memorySyncSchema = memoryContentSchema.extend({
  id: memoryIdSchema,
  createdAt: z.number().int().positive(),
  updatedAt: z.number().int().positive(),
  revision: z.number().int().nonnegative(),
  deviceId: z.string().uuid(),
  deletedAt: z.number().int().nonnegative().nullable().optional(),
});

export type MemoryContent = z.infer<typeof memoryContentSchema>;
export type MemorySync = z.infer<typeof memorySyncSchema>;

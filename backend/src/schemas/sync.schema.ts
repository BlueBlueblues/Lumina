import { z } from "zod";
import {
  memoryContentSchema,
  memoryIdSchema,
  memorySyncSchema,
} from "./memory.schema.js";

const deviceNameSchema = z.string().trim().min(1).max(80);

export const pairRequestSchema = z.discriminatedUnion("mode", [
  z.object({
    mode: z.literal("create"),
    deviceName: deviceNameSchema,
  }),
  z.object({
    mode: z.literal("join"),
    code: z.string().trim().min(4).max(64),
    deviceName: deviceNameSchema,
  }),
  z.object({
    mode: z.literal("recover"),
    recoveryCode: z.string().trim().min(8).max(64),
    deviceName: deviceNameSchema,
  }),
  z.object({
    mode: z.literal("new-code"),
  }),
]);

export const pushChangeSchema = z.object({
  baseRevision: z.number().int().nonnegative(),
  memory: memorySyncSchema,
});

export const pushRequestSchema = z
  .object({
    changes: z.array(pushChangeSchema).max(50).default([]),
    e2eeEnabled: z.boolean().optional(),
  })
  .superRefine((value, ctx) => {
    if (value.changes.length === 0 && value.e2eeEnabled !== true) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "changes must contain at least 1 item unless enabling e2eeEnabled",
        path: ["changes"],
      });
    }
  });

export const pullQuerySchema = z.object({
  cursor: z.coerce.number().int().nonnegative().default(0),
  limit: z.coerce.number().int().min(1).max(200).default(100),
});

export const resolveMemorySchema = memoryContentSchema.extend({
  deletedAt: z.number().int().nonnegative().nullable().optional(),
});

export const resolveRequestSchema = z
  .object({
    memoryId: memoryIdSchema,
    baseRevision: z.number().int().nonnegative(),
    strategy: z.enum(["server", "client", "merged"]).default("merged"),
    memory: resolveMemorySchema.optional(),
  })
  .superRefine((value, ctx) => {
    if (value.strategy !== "server" && !value.memory) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "memory is required unless strategy is server",
        path: ["memory"],
      });
    }
  });

export const disableRequestSchema = z
  .object({
    purgeCloudData: z.boolean().default(false),
    confirmPurge: z.literal("DELETE").optional(),
  })
  .superRefine((value, ctx) => {
    if (value.purgeCloudData && value.confirmPurge !== "DELETE") {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'confirmPurge must be "DELETE" when purging cloud data',
        path: ["confirmPurge"],
      });
    }
  });

export type PairRequest = z.infer<typeof pairRequestSchema>;
export type PushChange = z.infer<typeof pushChangeSchema>;
export type PullQuery = z.infer<typeof pullQuerySchema>;
export type ResolveRequest = z.infer<typeof resolveRequestSchema>;
export type DisableRequest = z.infer<typeof disableRequestSchema>;

export const passportUsernameSchema = z
  .string()
  .trim()
  .min(2, "用户名至少需要 2 个字符")
  .max(32, "用户名不能超过 32 个字符")
  .regex(/^[a-zA-Z0-9_\u4e00-\u9fff.-]+$/, "用户名仅支持中英文、数字、点、下划线或连字符");

export const passportEmailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .email("请输入有效的邮箱地址")
  .max(120);

export const passportOtpCodeSchema = z
  .string()
  .trim()
  .regex(/^\d{6}$/, "请输入 6 位数字验证码");

export const passportIdentifierSchema = z
  .string()
  .trim()
  .min(2, "请输入用户名或邮箱")
  .max(120)
  .refine((v) => !/\s/.test(v), "账号不能包含空格");

export const passportSendCodeSchema = z.object({
  email: passportEmailSchema,
  purpose: z.enum(["register", "login"]).default("register"),
});

export const passportRegisterSchema = z
  .object({
    username: passportUsernameSchema,
    authVerifier: z.string().trim().regex(/^[0-9a-fA-F]{64}$/, "invalid auth verifier"),
    kdfSalt: z.string().trim().regex(/^[0-9a-fA-F]{32,64}$/, "invalid kdf salt"),
    deviceName: deviceNameSchema.default("我的浏览器"),
    email: passportEmailSchema.optional(),
    otpCode: passportOtpCodeSchema.optional(),
  })
  .superRefine((val, ctx) => {
    if (val.email && !val.otpCode) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "填写邮箱注册时请输入 6 位验证码",
        path: ["otpCode"],
      });
    }
  });

export const passportChallengeSchema = z.object({
  username: passportIdentifierSchema,
});

export const passportLoginSchema = z.object({
  username: passportIdentifierSchema,
  authVerifier: z.string().trim().regex(/^[0-9a-fA-F]{64}$/, "invalid auth verifier"),
  deviceName: deviceNameSchema.default("我的浏览器"),
});

export const shiguangStatePutSchema = z.object({
  ciphertext: z.string().min(16).max(2 * 1024 * 1024),
  updatedAt: z.number().int().nonnegative().optional(),
});

export type PassportRegisterRequest = z.infer<typeof passportRegisterSchema>;
export type PassportChallengeRequest = z.infer<typeof passportChallengeSchema>;
export type PassportLoginRequest = z.infer<typeof passportLoginSchema>;
export type ShiguangStatePutRequest = z.infer<typeof shiguangStatePutSchema>;

export type PassportSendCodeRequest = z.infer<typeof passportSendCodeSchema>;

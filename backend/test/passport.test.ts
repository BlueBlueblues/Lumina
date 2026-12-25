import { describe, expect, it, vi } from "vitest";
import { createRateLimiter } from "../src/lib/rate-limit.js";
import { asrTranscribeRequestSchema, shiguangChatRequestSchema } from "../src/schemas/lumina.schema.js";
import {
  passportChallengeSchema,
  passportLoginSchema,
  passportRegisterSchema,
  passportSendCodeSchema,
  passportUsernameSchema,
  shiguangStatePutSchema,
} from "../src/schemas/sync.schema.js";
import { chatWithShiguang } from "../src/services/shiguang-chat.service.js";
import { maskEmail } from "../src/services/email.service.js";
import {
  computeFakePassportSalt,
  createDemoSession,
  isValidShiguangCipher,
  saveShiguangState,
} from "../src/services/sync.service.js";

function makeFakeReply() {
  const headers: Record<string, string> = {};
  let statusCode = 200;
  let body: unknown = null;
  const reply = {
    header(name: string, val: string) {
      headers[name.toLowerCase()] = val;
      return reply;
    },
    status(code: number) {
      statusCode = code;
      return reply;
    },
    async send(payload: unknown) {
      body = payload;
      return reply;
    },
    getHeaders: () => headers,
    getStatus: () => statusCode,
    getBody: () => body,
  };
  return reply;
}

describe("lightweight zero-knowledge passport contracts", () => {
  it("validates username and cryptographic hex schemas", () => {
    expect(passportUsernameSchema.parse("  lumina_2026  ")).toBe("lumina_2026");
    expect(() => passportUsernameSchema.parse("a")).toThrow();
    expect(() => passportUsernameSchema.parse("bad space name")).toThrow();

    const okReg = passportRegisterSchema.parse({
      username: "lumina_user",
      authVerifier: "a".repeat(64),
      kdfSalt: "b".repeat(32),
      email: "lumina@shiyulab.xyz",
      otpCode: "123456",
    });
    expect(okReg.deviceName).toBe("我的浏览器");
    expect(() =>
      passportLoginSchema.parse({ username: "lumina_user", authVerifier: "short" }),
    ).toThrow();
    expect(passportChallengeSchema.parse({ username: "lumina_user" }).username).toBe(
      "lumina_user",
    );
    expect(
      shiguangStatePutSchema.parse({ ciphertext: "LUMINA_E2EE_V1:iv123456.cipher123456" })
        .ciphertext,
    ).toContain("LUMINA_E2EE_V1:");
  });

  it("derives deterministic anti-enumeration fake salts for unknown usernames", () => {
    const s1 = computeFakePassportSalt("UnknownUser", "pepper-test");
    const s2 = computeFakePassportSalt("unknownuser ", "pepper-test");
    const s3 = computeFakePassportSalt("otheruser", "pepper-test");
    expect(s1).toMatch(/^[0-9a-f]{32}$/);
    expect(s1).toBe(s2);
    expect(s1).not.toBe(s3);
  });

  it("enforces LUMINA_E2EE_V1 ciphertext envelope on Shiguang state uploads", async () => {
    expect(isValidShiguangCipher("LUMINA_E2EE_V1:abcdefghijkl.mnopqrstuvwx")).toBe(true);
    expect(isValidShiguangCipher('{"sessions":[]}')).toBe(false);
    expect(isValidShiguangCipher("LUMINA_E2EE_V1:broken")).toBe(false);

    await expect(
      saveShiguangState(
        { vaultId: "v1", deviceId: "d1", deviceName: "test" },
        { ciphertext: '{"plaintext":true}' },
      ),
    ).rejects.toMatchObject({ statusCode: 409, code: "e2ee_required" });
  });
});

describe("tiered rate limiter (guest vs passport)", () => {
  it("caps guests at 15/min while allowing passport token holders higher quota", async () => {
    const limiter = createRateLimiter(30, 1000, {
      guestPerMinute: 15,
      guestDailyPerIp: 80,
      passportPerMinute: 30,
    });

    for (let i = 0; i < 15; i += 1) {
      const req = { ip: "203.0.113.9", headers: {} } as never;
      const rep = makeFakeReply();
      await limiter(req, rep as never);
      expect(rep.getStatus()).toBe(200);
      expect(rep.getHeaders()["x-lumina-tier"]).toBe("guest");
    }

    const blockedGuestReq = { ip: "203.0.113.9", headers: {} } as never;
    const blockedGuestRep = makeFakeReply();
    await limiter(blockedGuestReq, blockedGuestRep as never);
    expect(blockedGuestRep.getStatus()).toBe(429);

    const forgedReq = {
      ip: "203.0.113.9",
      headers: { "x-lumina-device-token": "p".repeat(32) },
    } as never;
    const forgedRep = makeFakeReply();
    await limiter(forgedReq, forgedRep as never);
    expect(forgedRep.getStatus()).toBe(429);
    expect(forgedRep.getHeaders()["x-lumina-tier"]).toBe("guest");

    const passportToken = createDemoSession().demoToken;
    for (let i = 0; i < 20; i += 1) {
      const req = {
        ip: "203.0.113.9",
        headers: { "x-lumina-device-token": passportToken },
      } as never;
      const rep = makeFakeReply();
      await limiter(req, rep as never);
      expect(rep.getStatus()).toBe(200);
      expect(rep.getHeaders()["x-lumina-tier"]).toBe("passport");
    }
  });

  it("enforces per-IP guest daily cap cleanly", async () => {
    const limiter = createRateLimiter(100, 1000, {
      guestPerMinute: 100,
      guestDailyPerIp: 80,
      passportPerMinute: 100,
    });
    for (let i = 0; i < 80; i += 1) {
      const req = { ip: "198.51.100.2", headers: {} } as never;
      const rep = makeFakeReply();
      await limiter(req, rep as never);
      expect(rep.getStatus()).toBe(200);
    }
    const overReq = { ip: "198.51.100.2", headers: {} } as never;
    const overRep = makeFakeReply();
    await limiter(overReq, overRep as never);
    expect(overRep.getStatus()).toBe(429);
    expect(overRep.getBody()).toMatchObject({ error: { code: "guest_daily_limit" } });
  });
});

describe("shiguang isolated preference memory injection", () => {
  it("injects userMemories into companion prompt context cleanly", async () => {
    const completeJson = vi.fn(async (messages) => {
      const sys = messages[0]?.content ?? "";
      expect(sys).toContain("称呼");
      expect(sys).toContain("晨光");
      expect(sys).toContain("近况");
      expect(sys).toContain("这周在准备国赛答辩");
      return { reply: "晨光，这周答辩材料整理得怎么样了？", state: "calm" };
    });

    const input = shiguangChatRequestSchema.parse({
      message: "有点紧张",
      context: {
        userMemories: [
          { key: "称呼", value: "晨光" },
          { key: "近况", value: "这周在准备国赛答辩" },
        ],
      },
    });
    const out = await chatWithShiguang(input, { completeJson });
    expect(out.reply).toContain("晨光");
  });
});

describe("V1.8 email OTP, demo session, and cloud ASR contracts", () => {
  it("masks emails safely and requires 6-digit OTP when email is provided on register", () => {
    expect(maskEmail("alice@qq.com")).toBe("al***@qq.com");
    expect(maskEmail("a@163.com")).toBe("a***@163.com");
    expect(
      passportSendCodeSchema.parse({ email: "Alice@QQ.COM", purpose: "register" }),
    ).toEqual({ email: "alice@qq.com", purpose: "register" });
    expect(() => passportSendCodeSchema.parse({ email: "not-an-email" })).toThrow();

    expect(() =>
      passportRegisterSchema.parse({
        username: "alice_2026",
        authVerifier: "a".repeat(64),
        kdfSalt: "b".repeat(32),
      }),
    ).toThrow();

    expect(() =>
      passportRegisterSchema.parse({
        username: "alice_2026",
        authVerifier: "a".repeat(64),
        kdfSalt: "b".repeat(32),
        email: "alice@qq.com",
      }),
    ).toThrow();

    const withOtp = passportRegisterSchema.parse({
      username: "alice_2026",
      authVerifier: "a".repeat(64),
      kdfSalt: "b".repeat(32),
      email: "alice@qq.com",
      otpCode: "123456",
    });
    expect(withOtp.otpCode).toBe("123456");

    expect(
      passportLoginSchema.parse({ username: "alice@qq.com", authVerifier: "a".repeat(64) })
        .username,
    ).toBe("alice@qq.com");
  });

  it("issues valid demo session token and validates ASR payload", () => {
    const demo = createDemoSession();
    expect(demo.mode).toBe("demo");
    expect(demo.demoToken.startsWith("lumina_demo_")).toBe(true);
    expect(demo.demoToken.length).toBeGreaterThanOrEqual(20);

    const okAsr = asrTranscribeRequestSchema.parse({
      audioBase64: "AAAA".repeat(16),
      mimeType: "audio/webm",
    });
    expect(okAsr.mimeType).toBe("audio/webm");
  });
});

import { createHash, createHmac, randomBytes, randomInt, timingSafeEqual } from "node:crypto";
import { config } from "../config.js";

const CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function randomFromAlphabet(length: number): string {
  let result = "";
  for (let i = 0; i < length; i += 1) {
    result += CODE_ALPHABET.charAt(randomInt(CODE_ALPHABET.length));
  }
  return result;
}

export function randomToken(): string {
  return randomBytes(32).toString("base64url");
}

export function randomPairingCode(): string {
  return randomFromAlphabet(8);
}

export function randomRecoveryCode(): string {
  return Array.from({ length: 4 }, () => randomFromAlphabet(4)).join("-");
}

export function normalizeCode(code: string): string {
  return code.replace(/[^A-Za-z0-9]/g, "").toUpperCase();
}

export function hashSecret(secret: string): string {
  return createHash("sha256")
    .update(`${config.TOKEN_PEPPER}:${secret}`)
    .digest("hex");
}

function demoTokenSecret(): string {
  return config.TOKEN_PEPPER || "lumina-dev-demo-secret";
}

export function createSignedDemoToken(ttlSeconds = 86_400): string {
  const exp = Math.floor(Date.now() / 1000) + ttlSeconds;
  const nonce = randomBytes(8).toString("hex");
  const payload = `${exp}_${nonce}`;
  const sig = createHmac("sha256", demoTokenSecret())
    .update(`lumina_demo:${payload}`)
    .digest("hex")
    .slice(0, 24);
  return `lumina_demo_${payload}_${sig}`;
}

export function verifySignedDemoToken(token: string): boolean {
  const m = /^lumina_demo_(\d+)_([0-9a-f]{16})_([0-9a-f]{24})$/.exec(String(token || "").trim());
  if (!m) return false;
  const exp = Number(m[1]);
  if (!Number.isFinite(exp) || exp <= Math.floor(Date.now() / 1000)) return false;
  const payload = `${m[1]}_${m[2]}`;
  const expected = createHmac("sha256", demoTokenSecret())
    .update(`lumina_demo:${payload}`)
    .digest("hex")
    .slice(0, 24);
  const a = Buffer.from(m[3]!, "hex");
  const b = Buffer.from(expected, "hex");
  return a.length === b.length && timingSafeEqual(a, b);
}

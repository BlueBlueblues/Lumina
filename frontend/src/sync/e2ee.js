const E2EE_PREFIX = "LUMINA_E2EE_V1:";
const E2EE_SALT_PREFIX = "lumina-zero-knowledge-vault-v2:";
const PBKDF2_ITERATIONS = 310_000;

function toBase64(bytes) {
  let binary = "";
  const view = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  for (let i = 0; i < view.length; i += 1) {
    binary += String.fromCharCode(view[i]);
  }
  return btoa(binary);
}

function fromBase64(b64) {
  const binary = atob(b64);
  const out = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    out[i] = binary.charCodeAt(i);
  }
  return out;
}

function isCryptoKeyLike(value) {
  return Boolean(
    value &&
      typeof value === "object" &&
      "type" in value &&
      "extractable" in value &&
      "algorithm" in value,
  );
}

export async function deriveVaultKey(passphrase, vaultId = "") {
  const raw = String(passphrase ?? "").trim();
  if (!raw) throw new Error("加密口令不能为空。");
  const cryptoSubtle = globalThis.crypto?.subtle;
  if (!cryptoSubtle) throw new Error("当前运行环境不支持 Web Crypto API。");
  const encoder = new TextEncoder();
  const keyMaterial = await cryptoSubtle.importKey(
    "raw",
    encoder.encode(raw),
    { name: "PBKDF2" },
    false,
    ["deriveBits", "deriveKey"],
  );
  const salt = encoder.encode(`${E2EE_SALT_PREFIX}${vaultId}`);
  return cryptoSubtle.deriveKey(
    {
      name: "PBKDF2",
      salt,
      iterations: PBKDF2_ITERATIONS,
      hash: "SHA-256",
    },
    keyMaterial,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );
}

async function resolveCryptoKey(keyOrBase64) {
  if (isCryptoKeyLike(keyOrBase64)) return keyOrBase64;
  if (typeof keyOrBase64 === "string" && keyOrBase64.length > 0) {
    return globalThis.crypto.subtle.importKey(
      "raw",
      fromBase64(keyOrBase64),
      { name: "AES-GCM", length: 256 },
      false,
      ["encrypt", "decrypt"],
    );
  }
  throw new Error("无效的端到端加密密钥。");
}

export function isEncryptedMemory(memory) {
  return typeof memory?.content === "string" && memory.content.startsWith(E2EE_PREFIX);
}

export async function encryptMemoryPayload(payload, vaultKey) {
  if (!vaultKey || payload.deletedAt) return payload;
  const key = await resolveCryptoKey(vaultKey);
  const iv = globalThis.crypto.getRandomValues(new Uint8Array(12));
  const secretBundle = {
    v: 1,
    title: payload.title ?? "",
    content: payload.content ?? "",
    mood: payload.mood ?? null,
    tags: payload.tags ?? [],
    aiFacts: payload.aiFacts ?? [],
    supplement: payload.supplement ?? null,
    original: payload.original ?? null,
  };
  const encoded = new TextEncoder().encode(JSON.stringify(secretBundle));
  const cipherBuf = await globalThis.crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    key,
    encoded,
  );
  const envelope = `${E2EE_PREFIX}${toBase64(iv)}.${toBase64(new Uint8Array(cipherBuf))}`;
  const out = {
    ...payload,
    title: "🔒 端到端加密记录",
    content: envelope,
    tags: ["e2ee"],
    aiFacts: [],
  };
  delete out.mood;
  delete out.supplement;
  delete out.original;
  return out;
}

export async function decryptMemoryPayload(remote, vaultKey) {
  if (!isEncryptedMemory(remote) || !vaultKey) return remote;
  const body = remote.content.slice(E2EE_PREFIX.length);
  const dotIndex = body.indexOf(".");
  if (dotIndex <= 0) return remote;
  const iv = fromBase64(body.slice(0, dotIndex));
  const ciphertext = fromBase64(body.slice(dotIndex + 1));
  const key = await resolveCryptoKey(vaultKey);
  const plainBuf = await globalThis.crypto.subtle.decrypt(
    { name: "AES-GCM", iv },
    key,
    ciphertext,
  );
  const bundle = JSON.parse(new TextDecoder().decode(plainBuf));
  return {
    ...remote,
    title: bundle.title ?? "",
    content: bundle.content ?? "",
    mood: bundle.mood ?? null,
    tags: Array.isArray(bundle.tags) ? bundle.tags : [],
    aiFacts: Array.isArray(bundle.aiFacts) ? bundle.aiFacts : [],
    supplement: bundle.supplement ?? null,
    original: bundle.original ?? null,
  };
}


function toHex(bytes) {
  const view = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  let out = "";
  for (let i = 0; i < view.length; i += 1) {
    out += view[i].toString(16).padStart(2, "0");
  }
  return out;
}

export function generateKdfSaltHex() {
  const bytes = globalThis.crypto.getRandomValues(new Uint8Array(16));
  return toHex(bytes);
}

/**
 * Dual-derives client authVerifier (64 hex chars) and non-extractable AES-GCM-256 CryptoKey
 * from username + passphrase + kdfSalt via PBKDF2-SHA256 (310k) -> HKDF domain separation.
 * The raw passphrase never leaves the browser.
 */
export async function derivePassportMaterial(username, passphrase, kdfSaltHex) {
  const cleanUser = String(username ?? "").trim().toLowerCase();
  const rawPass = String(passphrase ?? "");
  const cleanSalt = String(kdfSaltHex ?? "").trim().toLowerCase();
  if (!cleanUser || !rawPass) throw new Error("用户名与口令不能为空。");
  if (!/^[0-9a-f]{32,64}$/.test(cleanSalt)) throw new Error("无效的通行证盐值。");
  const cryptoSubtle = globalThis.crypto?.subtle;
  if (!cryptoSubtle) throw new Error("当前浏览器环境不支持 Web Crypto API。");

  const encoder = new TextEncoder();
  const baseKey = await cryptoSubtle.importKey(
    "raw",
    encoder.encode(rawPass),
    { name: "PBKDF2" },
    false,
    ["deriveBits"],
  );
  const pbkdf2Salt = encoder.encode(`lumina-passport-v1:${cleanSalt}:${cleanUser}`);
  const masterBits = await cryptoSubtle.deriveBits(
    {
      name: "PBKDF2",
      salt: pbkdf2Salt,
      iterations: PBKDF2_ITERATIONS,
      hash: "SHA-256",
    },
    baseKey,
    256,
  );
  const hkdfKey = await cryptoSubtle.importKey(
    "raw",
    masterBits,
    { name: "HKDF" },
    false,
    ["deriveBits", "deriveKey"],
  );
  const authBits = await cryptoSubtle.deriveBits(
    {
      name: "HKDF",
      hash: "SHA-256",
      salt: new Uint8Array(0),
      info: encoder.encode("lumina-passport-auth-v1"),
    },
    hkdfKey,
    256,
  );
  const vaultKey = await cryptoSubtle.deriveKey(
    {
      name: "HKDF",
      hash: "SHA-256",
      salt: new Uint8Array(0),
      info: encoder.encode("lumina-passport-e2ee-v1"),
    },
    hkdfKey,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );
  return {
    authVerifier: toHex(new Uint8Array(authBits)),
    vaultKey,
  };
}

export async function encryptJsonString(data, vaultKey) {
  const key = await resolveCryptoKey(vaultKey);
  const iv = globalThis.crypto.getRandomValues(new Uint8Array(12));
  const encoded = new TextEncoder().encode(JSON.stringify(data));
  const cipherBuf = await globalThis.crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    key,
    encoded,
  );
  return `${E2EE_PREFIX}${toBase64(iv)}.${toBase64(new Uint8Array(cipherBuf))}`;
}

export async function decryptJsonString(envelope, vaultKey) {
  if (typeof envelope !== "string" || !envelope.startsWith(E2EE_PREFIX)) {
    throw new Error("云端拾光数据格式无效或未加密。");
  }
  const body = envelope.slice(E2EE_PREFIX.length);
  const dot = body.indexOf(".");
  if (dot <= 0) throw new Error("密文格式损坏。");
  const iv = fromBase64(body.slice(0, dot));
  const ciphertext = fromBase64(body.slice(dot + 1));
  const key = await resolveCryptoKey(vaultKey);
  const plainBuf = await globalThis.crypto.subtle.decrypt(
    { name: "AES-GCM", iv },
    key,
    ciphertext,
  );
  return JSON.parse(new TextDecoder().decode(plainBuf));
}

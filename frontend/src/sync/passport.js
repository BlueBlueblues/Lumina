import { kvDelete, kvGet, kvSet } from "../storage/indexeddb.js";
import {
  exportShiguangSnapshot,
  importShiguangSnapshot,
} from "../storage/shiguang-store.js";
import { syncApi } from "./api.js";
import {
  decryptJsonString,
  derivePassportMaterial,
  encryptJsonString,
  generateKdfSaltHex,
} from "./e2ee.js";
import {
  clearLocalSyncCredentials,
  installPassportVaultSession,
} from "./sync-engine.js";

const PK = {
  username: "passportUsername",
  kdfSalt: "passportKdfSalt",
  lastShiguangSync: "passportLastShiguangSync",
};

let cachedToken = null;
let cachedUsername = null;
let autoSyncTimer = null;

function defaultDeviceName() {
  const platform = typeof navigator !== "undefined" ? navigator.platform || "" : "";
  if (/Win/i.test(platform)) return "Windows 浏览器";
  if (/Mac/i.test(platform)) return "Mac 浏览器";
  if (/Linux/i.test(platform)) return "Linux 浏览器";
  return "我的浏览器";
}

async function hydrateCache() {
  const [tok, user] = await Promise.all([kvGet("syncToken"), kvGet(PK.username)]);
  cachedToken = typeof tok === "string" && tok.length >= 20 ? tok : null;
  cachedUsername = typeof user === "string" && user ? user : null;
}

void hydrateCache().catch(() => {});

/**
 * Synchronous header getter for Shiguang chat and rate-limit tier identification.
 */
export function getDeviceAuthHeader() {
  return cachedToken ? { "X-Lumina-Device-Token": cachedToken } : {};
}

export async function getPassportStatus() {
  const [token, vaultId, deviceId, username, kdfSalt, e2eeKey, lastSync] = await Promise.all([
    kvGet("syncToken"),
    kvGet("syncVaultId"),
    kvGet("syncDeviceId"),
    kvGet(PK.username),
    kvGet(PK.kdfSalt),
    kvGet("syncE2eeKey"),
    kvGet(PK.lastShiguangSync),
  ]);
  cachedToken = typeof token === "string" && token.length >= 20 ? token : null;
  cachedUsername = typeof username === "string" && username ? username : null;
  return {
    signedIn: Boolean(cachedToken && vaultId && cachedUsername),
    username: cachedUsername,
    vaultId: vaultId ?? null,
    deviceId: deviceId ?? null,
    kdfSalt: kdfSalt ?? null,
    hasCryptoKey: Boolean(e2eeKey),
    lastSync: typeof lastSync === "number" ? lastSync : null,
  };
}

export async function syncShiguangWithCloud() {
  const [token, e2eeKey, username] = await Promise.all([
    kvGet("syncToken"),
    kvGet("syncE2eeKey"),
    kvGet(PK.username),
  ]);
  if (!token || !e2eeKey || !username) {
    return { skipped: true, reason: "not_signed_in" };
  }

  let imported = { sessions: 0, memories: 0 };
  const remote = await syncApi.getShiguangState(token);
  if (remote?.ciphertext) {
    const snap = await decryptJsonString(remote.ciphertext, e2eeKey);
    imported = await importShiguangSnapshot(snap);
    window.dispatchEvent(new CustomEvent("lumina:shiguang-changed"));
  }

  const localSnap = await exportShiguangSnapshot();
  const hasContent =
    (localSnap.sessions && localSnap.sessions.length > 0) ||
    (localSnap.memories && localSnap.memories.length > 0);
  if (hasContent) {
    const ciphertext = await encryptJsonString(localSnap, e2eeKey);
    await syncApi.putShiguangState(
      { ciphertext, updatedAt: localSnap.updatedAt || Date.now() },
      token,
    );
  }
  const now = Date.now();
  await kvSet(PK.lastShiguangSync, now);
  return { ok: true, imported, updatedAt: now };
}

export function tryAutoSyncShiguang(delayMs = 1500) {
  if (!cachedToken || !cachedUsername) return;
  clearTimeout(autoSyncTimer);
  autoSyncTimer = setTimeout(() => {
    void syncShiguangWithCloud().catch(() => {});
  }, delayMs);
}

export async function registerPassportAccount({
  username,
  passphrase,
  deviceName = defaultDeviceName(),
}) {
  const cleanUser = String(username ?? "").trim();
  const cleanPass = String(passphrase ?? "");
  if (cleanUser.length < 2) throw new Error("用户名至少需要 2 个字符。");
  if (cleanPass.length < 8) throw new Error("为保证加密强度，口令请至少输入 8 位。");

  const kdfSalt = generateKdfSaltHex();
  const { authVerifier, vaultKey } = await derivePassportMaterial(
    cleanUser,
    cleanPass,
    kdfSalt,
  );
  const existingAnonToken = !cachedUsername ? await kvGet("syncToken") : null;
  const res = await syncApi.passportRegister(
    { username: cleanUser, authVerifier, kdfSalt, deviceName },
    existingAnonToken || undefined,
  );

  await installPassportVaultSession({
    vaultId: res.vaultId,
    deviceId: res.deviceId,
    deviceToken: res.deviceToken,
    deviceName,
    e2eeKey: vaultKey,
  });
  await kvSet(PK.username, res.username || cleanUser);
  await kvSet(PK.kdfSalt, kdfSalt);
  cachedToken = res.deviceToken;
  cachedUsername = res.username || cleanUser;

  await window.LuminaCloud?.refresh?.();
  await window.LuminaCloud?.syncNow?.().catch(() => {});
  await syncShiguangWithCloud().catch(() => {});
  window.dispatchEvent(
    new CustomEvent("lumina:passport-changed", {
      detail: { signedIn: true, username: cachedUsername },
    }),
  );
  return res;
}

export async function loginPassportAccount({
  username,
  passphrase,
  deviceName = defaultDeviceName(),
}) {
  const cleanUser = String(username ?? "").trim();
  const cleanPass = String(passphrase ?? "");
  if (!cleanUser || !cleanPass) throw new Error("请输入用户名和口令。");

  const challenge = await syncApi.passportChallenge({ username: cleanUser });
  const kdfSalt = challenge?.kdfSalt;
  if (!kdfSalt) throw new Error("无法获取通行证密钥盐值。");

  const { authVerifier, vaultKey } = await derivePassportMaterial(
    cleanUser,
    cleanPass,
    kdfSalt,
  );
  const res = await syncApi.passportLogin({
    username: cleanUser,
    authVerifier,
    deviceName,
  });

  await installPassportVaultSession({
    vaultId: res.vaultId,
    deviceId: res.deviceId,
    deviceToken: res.deviceToken,
    deviceName,
    e2eeKey: vaultKey,
  });
  await kvSet(PK.username, res.username || cleanUser);
  await kvSet(PK.kdfSalt, kdfSalt);
  cachedToken = res.deviceToken;
  cachedUsername = res.username || cleanUser;

  await window.LuminaCloud?.refresh?.();
  await window.LuminaCloud?.syncNow?.().catch(() => {});
  await syncShiguangWithCloud().catch(() => {});
  window.LuminaUI?.refresh?.();
  window.dispatchEvent(
    new CustomEvent("lumina:passport-changed", {
      detail: { signedIn: true, username: cachedUsername },
    }),
  );
  return res;
}

export async function logoutPassportAccount() {
  const token = (await kvGet("syncToken")) || cachedToken;
  if (token) {
    await syncApi.disable({ purgeCloudData: false }, token).catch(() => {});
  }
  clearTimeout(autoSyncTimer);
  cachedToken = null;
  cachedUsername = null;
  await kvDelete(PK.username);
  await kvDelete(PK.kdfSalt);
  await kvDelete(PK.lastShiguangSync);
  await clearLocalSyncCredentials();
  await window.LuminaCloud?.refresh?.();
  window.dispatchEvent(
    new CustomEvent("lumina:passport-changed", {
      detail: { signedIn: false, username: null },
    }),
  );
  return { signedOut: true };
}

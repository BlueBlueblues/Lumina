import { kvDelete, kvGet, kvSet } from "../storage/indexeddb.js";
import { recordsRepository } from "../storage/records.js";
import {
  clearAllMemories,
  clearAllSessions,
  exportShiguangSnapshot,
  importShiguangSnapshot,
  listMemories,
  setShiguangEphemeral,
  upsertMemory,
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
  emailMasked: "passportEmailMasked",
  lastShiguangSync: "passportLastShiguangSync",
};

const ENTRY_MODE_KEY = "lumina_entry_mode";
const DEMO_TOKEN_KEY = "lumina_demo_token";
const RECALL_CARDS_KEY = "lumina_recall_cards_v1";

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

function readSessionValue(key) {
  try {
    return typeof sessionStorage !== "undefined" ? sessionStorage.getItem(key) : null;
  } catch {
    return null;
  }
}

function writeSessionValue(key, val) {
  try {
    if (typeof sessionStorage === "undefined") return;
    if (val == null) sessionStorage.removeItem(key);
    else sessionStorage.setItem(key, String(val));
  } catch {}
}

export function getEntryMode() {
  if (cachedToken && cachedUsername) return "passport";
  const m = readSessionValue(ENTRY_MODE_KEY);
  if (m === "guest" || m === "demo" || m === "passport") return m;
  return null;
}

async function hydrateCache() {
  const [tok, user] = await Promise.all([kvGet("syncToken"), kvGet(PK.username)]);
  cachedToken = typeof tok === "string" && tok.length >= 20 ? tok : null;
  cachedUsername = typeof user === "string" && user ? user : null;
  if (cachedToken && cachedUsername) {
    writeSessionValue(ENTRY_MODE_KEY, "passport");
    writeSessionValue(DEMO_TOKEN_KEY, null);
  }
}

void hydrateCache().catch(() => {});

/**
 * Synchronous header getter for Shiguang chat and rate-limit tier identification.
 */
export function getDeviceAuthHeader() {
  if (cachedToken) return { "X-Lumina-Device-Token": cachedToken };
  const demoToken = readSessionValue(DEMO_TOKEN_KEY);
  if (demoToken && demoToken.length >= 20) return { "X-Lumina-Device-Token": demoToken };
  return {};
}

export async function getPassportStatus() {
  const [token, vaultId, deviceId, username, kdfSalt, emailMasked, e2eeKey, lastSync] = await Promise.all([
    kvGet("syncToken"),
    kvGet("syncVaultId"),
    kvGet("syncDeviceId"),
    kvGet(PK.username),
    kvGet(PK.kdfSalt),
    kvGet(PK.emailMasked),
    kvGet("syncE2eeKey"),
    kvGet(PK.lastShiguangSync),
  ]);
  cachedToken = typeof token === "string" && token.length >= 20 ? token : null;
  cachedUsername = typeof username === "string" && username ? username : null;
  const signedIn = Boolean(cachedToken && vaultId && cachedUsername);
  const entryMode = signedIn ? "passport" : readSessionValue(ENTRY_MODE_KEY);
  return {
    signedIn,
    entryMode: entryMode || null,
    demoMode: !signedIn && entryMode === "demo",
    guestMode: !signedIn && entryMode === "guest",
    username: cachedUsername,
    emailMasked: emailMasked ?? null,
    vaultId: vaultId ?? null,
    deviceId: deviceId ?? null,
    kdfSalt: kdfSalt ?? null,
    hasCryptoKey: Boolean(e2eeKey),
    lastSync: typeof lastSync === "number" ? lastSync : null,
  };
}

export async function sendPassportEmailCode(email, purpose = "register") {
  const cleanEmail = String(email ?? "").trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    throw new Error("请输入有效的邮箱地址。");
  }
  return syncApi.passportSendCode({ email: cleanEmail, purpose });
}

export async function syncShiguangWithCloud() {
  if (recordsRepository.isEphemeral?.()) return { skipped: true, reason: "guest" };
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
  if (!cachedToken || !cachedUsername || recordsRepository.isEphemeral?.()) return;
  clearTimeout(autoSyncTimer);
  autoSyncTimer = setTimeout(() => {
    void syncShiguangWithCloud().catch(() => {});
  }, delayMs);
}

export async function enterGuestEphemeralMode() {
  writeSessionValue(ENTRY_MODE_KEY, "guest");
  writeSessionValue(DEMO_TOKEN_KEY, null);
  await setShiguangEphemeral(true);
  await recordsRepository.setEphemeral(true, { resetCache: true });
  window.LuminaUI?.refresh?.();
  window.dispatchEvent(
    new CustomEvent("lumina:passport-changed", {
      detail: { signedIn: false, entryMode: "guest" },
    }),
  );
}

function seedDemoRecallCardsIfEmpty() {
  try {
    const raw = localStorage.getItem(RECALL_CARDS_KEY);
    const existing = raw ? JSON.parse(raw) : [];
    if (Array.isArray(existing) && existing.length >= 3) return;
    const year = new Date().getFullYear() - 1;
    const nowIso = new Date().toISOString();
    const demoCards = [
      {
        id: "demo_card_rain",
        createdAt: nowIso,
        query: "傍晚去河边看晚霞到底有没有下雨？",
        corrections: ["先查去年秋天的黄昏记录，核对当时天气原文"],
        demo: true,
        memoryId: "synthetic-rain",
        memoryDate: `${year}-09-18`,
        memoryTitle: "傍晚在河边看晚霞。刚坐下就下雨了",
        fingerprint: "demo-seed-rain-v18",
        verdictStatus: "matched",
        resolutionNote: "按原文确认：去年 9 月 18 日刚坐下就下雨了，在桥下等雨停。",
        quotes: [
          {
            clue: "看晚霞下雨",
            field: "user_note",
            quote: "傍晚在河边看晚霞。刚坐下就下雨了，我在桥下等雨停。",
            status: "supported",
          },
        ],
      },
      {
        id: "demo_card_friend",
        createdAt: nowIso,
        query: "和小林去河边那天是不是晴天？",
        corrections: ["区分独处那晚与小林同游那天的天气描述"],
        demo: true,
        memoryId: "synthetic-friend",
        memoryDate: `${year}-09-25`,
        memoryTitle: "今天和小林去了河边看晚霞",
        fingerprint: "demo-seed-friend-v18",
        verdictStatus: "matched",
        resolutionNote: "原文印证：与小林同行那天全程晴天，没有下雨，沿河走回家。",
        quotes: [
          {
            clue: "小林看晚霞",
            field: "user_note",
            quote: "今天和小林去了河边看晚霞。全程晴天，没有下雨。我们沿河走回家。",
            status: "supported",
          },
        ],
      },
      {
        id: "demo_card_coffee",
        createdAt: nowIso,
        query: "去年十月初我和小林是在河边还是咖啡店？",
        corrections: ["核对十月初约会地点，不把九月河边混进来"],
        demo: true,
        memoryId: "synthetic-coffee",
        memoryDate: `${year}-10-02`,
        memoryTitle: "下午和小林在咖啡店聊天",
        fingerprint: "demo-seed-coffee-v18",
        verdictStatus: "matched",
        resolutionNote: "原文明确记着是在咖啡店聊天，没有去河边。",
        quotes: [
          {
            clue: "咖啡店",
            field: "user_note",
            quote: "下午和小林在咖啡店聊天，没有去河边。",
            status: "supported",
          },
        ],
      },
    ];
    localStorage.setItem(RECALL_CARDS_KEY, JSON.stringify(demoCards));
    window.dispatchEvent(new CustomEvent("lumina:recall-cards-changed"));
  } catch {}
}

async function seedDemoRecordsAndMemories() {
  if (recordsRepository.list().length === 0) {
    const loadBtn = document.getElementById("loadDemo");
    if (loadBtn) {
      await new Promise((resolve) => {
        let settled = false;
        const finish = () => {
          if (settled) return;
          settled = true;
          resolve();
        };
        window.addEventListener("lumina:records-changed", finish, { once: true });
        loadBtn.click();
        setTimeout(finish, 900);
      });
    }
  }
  seedDemoRecallCardsIfEmpty();
  const mems = await listMemories();
  if (mems.length === 0) {
    await upsertMemory({
      key: "个人偏好",
      value: "喜欢下雨天在窗边泡一壶热茶听雨",
      enabled: true,
      source: "demo",
    });
    await upsertMemory({
      key: "家庭记忆",
      value: "老宅院子桂花树下留有外婆与妈妈的双视角口述",
      enabled: true,
      source: "demo",
    });
    await upsertMemory({
      key: "常提老友",
      value: "常和小林在河边看晚霞或去街角老店吃热汤面",
      enabled: true,
      source: "demo",
    });
    await upsertMemory({
      key: "家族待补",
      value: "凤凰牌二八大杠与重阳登高合影目前各只有一位长辈口述，周末适合继续补录",
      enabled: true,
      source: "demo",
    });
    await upsertMemory({
      key: "夜间舒缓",
      value: "加班或深夜疲惫时习惯开床头暖灯、听细雨白噪放松",
      enabled: true,
      source: "demo",
    });
  }
  window.dispatchEvent(new CustomEvent("lumina:shiguang-changed"));
}

export async function startDemoAccountSession() {
  const res = await syncApi.passportDemoSession();
  writeSessionValue(ENTRY_MODE_KEY, "demo");
  writeSessionValue(DEMO_TOKEN_KEY, res.demoToken);
  await setShiguangEphemeral(false);
  await recordsRepository.setEphemeral(false, { resetCache: false });
  await seedDemoRecordsAndMemories();
  window.LuminaUI?.refresh?.();
  window.dispatchEvent(
    new CustomEvent("lumina:passport-changed", {
      detail: { signedIn: false, entryMode: "demo", username: res.username },
    }),
  );
  return res;
}

export async function registerPassportAccount({
  username,
  passphrase,
  email,
  otpCode,
  deviceName = defaultDeviceName(),
}) {
  const cleanUser = String(username ?? "").trim();
  const cleanPass = String(passphrase ?? "");
  const cleanEmail = String(email ?? "").trim().toLowerCase();
  const cleanOtp = String(otpCode ?? "").trim();
  if (cleanUser.length < 2) throw new Error("用户名至少需要 2 个字符。");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    throw new Error("请填写有效的邮箱地址用于注册验证。");
  }
  if (!/^\d{6}$/.test(cleanOtp)) {
    throw new Error("请输入 6 位邮箱验证码。");
  }
  if (cleanPass.length < 8) throw new Error("为保证加密强度，口令请至少输入 8 位。");

  await setShiguangEphemeral(false);
  await recordsRepository.setEphemeral(false, { resetCache: false });

  const kdfSalt = generateKdfSaltHex();
  const { authVerifier, vaultKey } = await derivePassportMaterial(
    cleanUser,
    cleanPass,
    kdfSalt,
  );
  const existingAnonToken = !cachedUsername ? await kvGet("syncToken") : null;
  const payload = {
    username: cleanUser,
    email: cleanEmail,
    otpCode: cleanOtp,
    authVerifier,
    kdfSalt,
    deviceName,
  };
  const res = await syncApi.passportRegister(payload, existingAnonToken || undefined);

  await installPassportVaultSession({
    vaultId: res.vaultId,
    deviceId: res.deviceId,
    deviceToken: res.deviceToken,
    deviceName,
    e2eeKey: vaultKey,
  });
  await kvSet(PK.username, res.username || cleanUser);
  await kvSet(PK.kdfSalt, kdfSalt);
  if (res.emailMasked) await kvSet(PK.emailMasked, res.emailMasked);
  else await kvDelete(PK.emailMasked);

  cachedToken = res.deviceToken;
  cachedUsername = res.username || cleanUser;
  writeSessionValue(ENTRY_MODE_KEY, "passport");
  writeSessionValue(DEMO_TOKEN_KEY, null);

  await window.LuminaCloud?.refresh?.();
  await window.LuminaCloud?.syncNow?.().catch(() => {});
  await syncShiguangWithCloud().catch(() => {});
  window.LuminaUI?.refresh?.();
  window.dispatchEvent(
    new CustomEvent("lumina:passport-changed", {
      detail: { signedIn: true, entryMode: "passport", username: cachedUsername },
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
  if (!cleanUser || !cleanPass) throw new Error("请输入用户名/邮箱和口令。");

  await setShiguangEphemeral(false);
  await recordsRepository.setEphemeral(false, { resetCache: false });

  const challenge = await syncApi.passportChallenge({ username: cleanUser });
  const kdfSalt = challenge?.kdfSalt;
  if (!kdfSalt) throw new Error("无法获取通行证密钥盐值。");

  const resolvedUsername = challenge?.username || cleanUser;
  const { authVerifier, vaultKey } = await derivePassportMaterial(
    resolvedUsername,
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
  await kvSet(PK.username, res.username || resolvedUsername);
  await kvSet(PK.kdfSalt, kdfSalt);
  if (res.emailMasked) await kvSet(PK.emailMasked, res.emailMasked);
  else await kvDelete(PK.emailMasked);

  cachedToken = res.deviceToken;
  cachedUsername = res.username || resolvedUsername;
  writeSessionValue(ENTRY_MODE_KEY, "passport");
  writeSessionValue(DEMO_TOKEN_KEY, null);

  await window.LuminaCloud?.refresh?.();
  await window.LuminaCloud?.syncNow?.().catch(() => {});
  await syncShiguangWithCloud().catch(() => {});
  window.LuminaUI?.refresh?.();
  window.dispatchEvent(
    new CustomEvent("lumina:passport-changed", {
      detail: { signedIn: true, entryMode: "passport", username: cachedUsername },
    }),
  );
  return res;
}

export async function logoutPassportAccount() {
  clearTimeout(autoSyncTimer);
  cachedToken = null;
  cachedUsername = null;
  writeSessionValue(DEMO_TOKEN_KEY, null);
  writeSessionValue(ENTRY_MODE_KEY, null);
  await clearLocalSyncCredentials();
  await kvDelete(PK.username);
  await kvDelete(PK.kdfSalt);
  await kvDelete(PK.emailMasked);
  await kvDelete(PK.lastShiguangSync);
  await clearAllSessions().catch(() => {});
  await clearAllMemories().catch(() => {});
  await window.LuminaCloud?.refresh?.();
  window.dispatchEvent(
    new CustomEvent("lumina:passport-changed", {
      detail: { signedIn: false, entryMode: null, username: null },
    }),
  );
}

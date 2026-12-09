/**
 * Shiguang 3-Layer Local Personal Memory Store (IndexedDB primary + localStorage fallback).
 * Supports strict ephemeral in-memory RAM mode for Guest sessions and complete memory clearing.
 */

const DB_NAME = "lumina_shiguang_v1";
const DB_VERSION = 1;
const LS_SESSIONS_KEY = "lumina.shiguang.sessions.v1";
const LS_MEMORIES_KEY = "lumina.shiguang.memories.v1";
const LS_OPTIN_KEY = "lumina.shiguang.memory_optin.v1";
const LS_ACTIVE_SESSION_KEY = "lumina.shiguang.active_session.v1";

function detectInitialEphemeral() {
  try {
    return typeof sessionStorage !== "undefined" && sessionStorage.getItem("lumina_entry_mode") === "guest";
  } catch {
    return false;
  }
}

let shiguangEphemeral = detectInitialEphemeral();
let ramSessions = [];
let ramMemories = [];
let ramActiveSessionId = "";
let dbPromise = null;

export function isShiguangEphemeral() {
  return shiguangEphemeral;
}

export async function setShiguangEphemeral(flag) {
  shiguangEphemeral = Boolean(flag);
  if (shiguangEphemeral) {
    ramSessions = [];
    ramMemories = [];
    ramActiveSessionId = "";
  }
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("lumina:shiguang-changed"));
  }
}

function openDb() {
  if (shiguangEphemeral || typeof indexedDB === "undefined") return Promise.resolve(null);
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve) => {
    try {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains("sessions")) {
          db.createObjectStore("sessions", { keyPath: "id" });
        }
        if (!db.objectStoreNames.contains("memories")) {
          db.createObjectStore("memories", { keyPath: "id" });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
  return dbPromise;
}

async function idbGetAll(storeName) {
  const db = await openDb();
  if (!db) return null;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(storeName, "readonly");
      const req = tx.objectStore(storeName).getAll();
      req.onsuccess = () => resolve(Array.isArray(req.result) ? req.result : []);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function idbPut(storeName, item) {
  const db = await openDb();
  if (!db) return false;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(storeName, "readwrite");
      tx.objectStore(storeName).put(item);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    } catch {
      resolve(false);
    }
  });
}

async function idbDelete(storeName, key) {
  const db = await openDb();
  if (!db) return false;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(storeName, "readwrite");
      tx.objectStore(storeName).delete(key);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    } catch {
      resolve(false);
    }
  });
}

async function idbClear(storeName) {
  const db = await openDb();
  if (!db) return false;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(storeName, "readwrite");
      tx.objectStore(storeName).clear();
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    } catch {
      resolve(false);
    }
  });
}

function readLsArray(key) {
  if (shiguangEphemeral) return [];
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeLsArray(key, arr) {
  if (shiguangEphemeral) return;
  try {
    localStorage.setItem(key, JSON.stringify(arr));
  } catch {}
}

export function getActiveSessionId() {
  if (shiguangEphemeral) return ramActiveSessionId;
  try {
    return localStorage.getItem(LS_ACTIVE_SESSION_KEY) || "";
  } catch {
    return "";
  }
}

export function setActiveSessionId(id) {
  if (shiguangEphemeral) {
    ramActiveSessionId = id || "";
    return;
  }
  try {
    if (id) localStorage.setItem(LS_ACTIVE_SESSION_KEY, id);
    else localStorage.removeItem(LS_ACTIVE_SESSION_KEY);
  } catch {}
}

export function getMemoryOptIn() {
  try {
    return localStorage.getItem(LS_OPTIN_KEY) !== "false";
  } catch {
    return true;
  }
}

export function setMemoryOptIn(enabled) {
  try {
    localStorage.setItem(LS_OPTIN_KEY, enabled ? "true" : "false");
  } catch {}
}

export async function listSessions() {
  const list = shiguangEphemeral
    ? ramSessions
    : (await idbGetAll("sessions")) ?? readLsArray(LS_SESSIONS_KEY);
  return list
    .filter((s) => s && typeof s.id === "string")
    .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))
    .slice(0, 30);
}

export async function saveSession(session) {
  if (!session || !session.id) return session;
  const clean = {
    id: String(session.id),
    title: String(session.title || "新的陪伴对话").slice(0, 32),
    createdAt: Number(session.createdAt || Date.now()),
    updatedAt: Number(session.updatedAt || Date.now()),
    turns: Array.isArray(session.turns) ? session.turns.slice(-40) : [],
  };
  if (shiguangEphemeral) {
    ramSessions = [clean, ...ramSessions.filter((s) => s.id !== clean.id)].slice(0, 30);
    setActiveSessionId(clean.id);
    return clean;
  }
  await idbPut("sessions", clean);
  const ls = readLsArray(LS_SESSIONS_KEY).filter((s) => s.id !== clean.id);
  writeLsArray(LS_SESSIONS_KEY, [clean, ...ls].slice(0, 30));
  setActiveSessionId(clean.id);
  return clean;
}

export async function createSession(title = "新的陪伴对话") {
  const now = Date.now();
  const s = {
    id: `sg_sess_${now}_${Math.random().toString(36).slice(2, 6)}`,
    title,
    createdAt: now,
    updatedAt: now,
    turns: [],
  };
  return saveSession(s);
}

export async function deleteSession(id) {
  if (shiguangEphemeral) {
    ramSessions = ramSessions.filter((s) => s.id !== id);
    if (getActiveSessionId() === id) setActiveSessionId(ramSessions[0]?.id || "");
    return;
  }
  await idbDelete("sessions", id);
  const next = readLsArray(LS_SESSIONS_KEY).filter((s) => s.id !== id);
  writeLsArray(LS_SESSIONS_KEY, next);
  if (getActiveSessionId() === id) setActiveSessionId(next[0]?.id || "");
}

export async function clearAllSessions() {
  if (shiguangEphemeral) {
    ramSessions = [];
    setActiveSessionId("");
    return;
  }
  await idbClear("sessions");
  writeLsArray(LS_SESSIONS_KEY, []);
  setActiveSessionId("");
}

export async function listMemories() {
  const list = shiguangEphemeral
    ? ramMemories
    : (await idbGetAll("memories")) ?? readLsArray(LS_MEMORIES_KEY);
  return list
    .filter((m) => m && typeof m.id === "string" && m.value)
    .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))
    .slice(0, 40);
}

export async function upsertMemory({ id = "", key = "个人近况", value = "", enabled = true, source = "auto" }) {
  const cleanVal = String(value || "").trim().slice(0, 160);
  const cleanKey = String(key || "个人近况").trim().slice(0, 40);
  if (!cleanVal) return null;
  const existing = await listMemories();
  const match = existing.find(
    (m) => (id && m.id === id) || (m.key === cleanKey && cleanKey === "称呼") || (m.key === cleanKey && m.value === cleanVal),
  );
  const now = Date.now();
  const item = {
    id: match?.id || id || `sg_mem_${now}_${Math.random().toString(36).slice(2, 6)}`,
    key: cleanKey,
    value: cleanVal,
    enabled: Boolean(enabled),
    source,
    updatedAt: now,
  };
  if (shiguangEphemeral) {
    ramMemories = [item, ...ramMemories.filter((m) => m.id !== item.id)].slice(0, 40);
    return item;
  }
  await idbPut("memories", item);
  const next = [item, ...readLsArray(LS_MEMORIES_KEY).filter((m) => m.id !== item.id)].slice(0, 40);
  writeLsArray(LS_MEMORIES_KEY, next);
  return item;
}

export async function toggleMemory(id, enabled) {
  const all = await listMemories();
  const target = all.find((m) => m.id === id);
  if (!target) return null;
  return upsertMemory({ ...target, enabled });
}

export async function deleteMemory(id) {
  if (shiguangEphemeral) {
    ramMemories = ramMemories.filter((m) => m.id !== id);
    return;
  }
  await idbDelete("memories", id);
  const next = readLsArray(LS_MEMORIES_KEY).filter((m) => m.id !== id);
  writeLsArray(LS_MEMORIES_KEY, next);
}

export async function clearAllMemories() {
  ramMemories = [];
  if (!shiguangEphemeral) {
    await idbClear("memories");
    writeLsArray(LS_MEMORIES_KEY, []);
  }
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("lumina:shiguang-changed"));
  }
}

const BLOCKED_NICKNAME_RE =
  /爸爸|妈妈|父亲|母亲|爷爷|奶奶|外婆|外公|姥爷|姥姥|儿子|女儿|孙子|祖宗|祖父|祖母|爹|娘|老爸|老妈|你爸|你妈|你爹|谁|什么|哪位|怎样|如何|测试|演示|demo|一个|这里|那个/i;

/**
 * Deterministic Mem0-inspired atomic user-fact extractor.
 * Ignores casual banter, questions, and kinship pranks; captures explicit personal cues.
 */
export function extractCandidateMemories(userText) {
  const text = String(userText || "").trim();
  if (!text || text.length < 3 || text.length > 260) return [];
  if (/^(做个|来个|帮我|看看|我最近情绪|什么|怎么|为什么)/.test(text) && !/记住|叫我/.test(text)) {
    return [];
  }
  const out = [];
  const pushUnique = (key, value) => {
    const v = String(value || "").trim().replace(/[。！!？?，,]+$/, "").slice(0, 80);
    if (v.length >= 1 && !out.some((x) => x.key === key && x.value === v)) {
      out.push({ key, value: v });
    }
  };

  // Explicit name / nickname cues (reject kinship pranks & interrogatives)
  const nameM = text.match(/(?:记住叫我|你可以叫我|可以叫我|叫我|喊我|我叫)\s*([^\s，。！？,!?、]{1,10})/);
  const introM = !nameM ? text.match(/^我是\s*([A-Za-z0-9_一-龥]{2,6})$/) : null;
  const candidateName = (nameM?.[1] || introM?.[1] || "").trim().replace(/[。！!？?，,]+$/, "");
  if (
    candidateName &&
    !/^(在|很|有点|今天|最近|你|我|他|她|它)/.test(candidateName) &&
    !BLOCKED_NICKNAME_RE.test(candidateName)
  ) {
    pushUnique("称呼", candidateName);
  }

  // Explicit "记住..." cue
  const remM = text.match(/(?:请|帮我)?记住[：:，,\s]*(.+)$/);
  if (remM && remM[1]) {
    const rest = remM[1].trim();
    if (!BLOCKED_NICKNAME_RE.test(rest)) {
      if (!candidateName || !rest.includes(candidateName)) {
        pushUnique("主动叮嘱", rest);
      } else if (rest.length > (nameM?.[0]?.length || 0) + 2) {
        const stripped = rest.replace(nameM?.[0] || "", "").replace(/^[，,\s]+/, "");
        if (stripped.length >= 3) pushUnique("近期状态", stripped);
      }
    }
  }

  // Recent focus / project cues
  const recentM = text.match(/(?:这周|最近|这段时间|眼下)我在([^，。！？]{2,40})/);
  if (recentM) pushUnique("近期焦点", recentM[1]);

  // Preference cues
  const likeM = text.match(/(?:我平时|我最|我很|我比较)?喜欢([^，。！？]{2,32})/);
  if (likeM && !/吗|什么/.test(likeM[1])) pushUnique("个人偏好", `喜欢${likeM[1]}`);

  return out.slice(0, 3);
}

export async function exportShiguangSnapshot() {
  const [sessions, memories] = await Promise.all([listSessions(), listMemories()]);
  return {
    v: 1,
    updatedAt: Date.now(),
    optIn: getMemoryOptIn(),
    sessions,
    memories,
  };
}

export async function importShiguangSnapshot(snap) {
  if (shiguangEphemeral || !snap || typeof snap !== "object") return { sessions: 0, memories: 0 };
  const incomingSessions = Array.isArray(snap.sessions) ? snap.sessions : [];
  const incomingMemories = Array.isArray(snap.memories) ? snap.memories : [];
  const curSessions = await listSessions();
  const sessMap = new Map(curSessions.map((s) => [s.id, s]));
  let sMerged = 0;
  for (const s of incomingSessions) {
    if (!s?.id) continue;
    const prev = sessMap.get(s.id);
    if (!prev || (s.updatedAt || 0) >= (prev.updatedAt || 0)) {
      await saveSession(s);
      sMerged += 1;
    }
  }
  const curMems = await listMemories();
  const memMap = new Map(curMems.map((m) => [m.id, m]));
  let mMerged = 0;
  for (const m of incomingMemories) {
    if (!m?.id || !m.value) continue;
    const prev = memMap.get(m.id);
    if (!prev || (m.updatedAt || 0) >= (prev.updatedAt || 0)) {
      await upsertMemory(m);
      mMerged += 1;
    }
  }
  return { sessions: sMerged, memories: mMerged };
}

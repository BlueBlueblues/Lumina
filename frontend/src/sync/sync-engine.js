import { normalizeOriginal } from "../storage/record-codec.js";
import { kvDelete, kvGet, kvSet } from "../storage/indexeddb.js";
import {
  applyRemoteMemory,
  getDeviceId,
  getMemory,
  listMemories,
  resetAllRevisions,
  updateLocalRevision,
} from "../storage/memories.js";
import {
  enqueueMemory,
  hasUnsynced,
  listPending,
  markConflict,
  markPending,
  markSending,
  remove,
  removeByMemoryId,
  removeConflictItems,
} from "../storage/outbox.js";
import { syncApi } from "./api.js";
import {
  addConflict,
  clearConflicts,
  listConflicts,
  removeConflict,
} from "./conflict.js";
import {
  decryptMemoryPayload,
  deriveVaultKey,
  encryptMemoryPayload,
  isEncryptedMemory,
} from "./e2ee.js";

const K = {
  token: "syncToken",
  vault: "syncVaultId",
  device: "syncDeviceId",
  cursor: "syncCursor",
  lastAt: "syncLastAt",
  deviceName: "syncDeviceName",
  e2eeKey: "syncE2eeKey",
  vaultE2ee: "syncVaultE2ee",
};

let running = null;

export async function getSyncState() {
  const [token, vaultId, deviceId, cursor, lastAt, deviceName, e2eeKey, vaultE2ee] =
    await Promise.all([
      kvGet(K.token),
      kvGet(K.vault),
      kvGet(K.device),
      kvGet(K.cursor),
      kvGet(K.lastAt),
      kvGet(K.deviceName),
      kvGet(K.e2eeKey),
      kvGet(K.vaultE2ee),
    ]);

  const vaultRequiresE2ee = vaultE2ee === "1" || vaultE2ee === true;
  const hasLocalKey = Boolean(e2eeKey);

  return {
    token: token ?? null,
    vaultId: vaultId ?? null,
    deviceId: deviceId ?? null,
    cursor: Number(cursor) || 0,
    lastAt: typeof lastAt === "number" ? lastAt : null,
    deviceName: deviceName ?? "",
    vaultE2ee: vaultRequiresE2ee,
    e2eeEnabled: hasLocalKey,
    e2eeLocked: vaultRequiresE2ee && !hasLocalKey,
    enabled: Boolean(token && vaultId && deviceId),
  };
}

export async function enableE2eeWithPassphrase(passphrase) {
  const state = await getSyncState();
  if (!state.vaultId || !state.token) {
    throw new Error("请先开启云同步空间，再启用或解锁端到端加密。");
  }
  const key = await deriveVaultKey(passphrase, state.vaultId);
  await kvSet(K.e2eeKey, key);
  await kvSet(K.vaultE2ee, "1");
  await kvSet(K.cursor, 0);
  await enqueueAllLocalMemories();

  // Immediately enforce vault-level E2EE flag on server even when local diary count is 0
  const localMemories = await listMemories();
  if (!localMemories.length) {
    try {
      await syncApi.push([], state.token, { e2eeEnabled: true });
    } catch {
      // Will also be enforced on next sync push
    }
  }
  return { e2eeEnabled: true, vaultE2ee: true };
}

export async function disableE2ee() {
  await kvDelete(K.e2eeKey);
  return { e2eeEnabled: false };
}

async function storeCredentials(data, deviceName, passphraseForE2ee = null) {
  await kvSet(K.token, data.deviceToken);
  await kvSet(K.vault, data.vaultId);
  await kvSet(K.device, data.deviceId);
  await kvSet(K.cursor, 0);
  await kvSet(K.lastAt, null);
  await kvSet(K.vaultE2ee, data.e2eeEnabled ? "1" : "0");
  if (deviceName) await kvSet(K.deviceName, deviceName);
  if (passphraseForE2ee) {
    const key = await deriveVaultKey(passphraseForE2ee, data.vaultId);
    await kvSet(K.e2eeKey, key);
    await kvSet(K.vaultE2ee, "1");
  } else {
    await kvDelete(K.e2eeKey);
  }
}

async function enqueueAllLocalMemories() {
  const memories = await listMemories();
  for (const memory of memories) {
    await enqueueMemory(memory.id, memory.revision ?? 0);
  }
}

export async function createSyncSpace(deviceName, { e2eePassphrase = null } = {}) {
  const data = await syncApi.pair({ mode: "create", deviceName });
  await storeCredentials(data, deviceName, e2eePassphrase);
  await enqueueAllLocalMemories();
  return data;
}

export async function joinSyncSpace(code, deviceName, { e2eePassphrase = null } = {}) {
  const data = await syncApi.pair({ mode: "join", code, deviceName });
  await storeCredentials(data, deviceName, e2eePassphrase);
  if (!data.e2eeEnabled || e2eePassphrase) {
    await enqueueAllLocalMemories();
  }
  return data;
}

export async function recoverSyncSpace(recoveryCode, deviceName, { e2eePassphrase = null } = {}) {
  const data = await syncApi.pair({ mode: "recover", recoveryCode, deviceName });
  await storeCredentials(data, deviceName, e2eePassphrase);
  if (!data.e2eeEnabled || e2eePassphrase) {
    await enqueueAllLocalMemories();
  }
  return data;
}

export async function generatePairingCode() {
  const state = await getSyncState();
  if (!state.enabled) throw new Error("云同步尚未开启。");
  return syncApi.pair({ mode: "new-code" }, state.token);
}

export async function disableSync(purgeCloudData = false, confirmPurge) {
  const state = await getSyncState();

  if (state.enabled) {
    await syncApi.disable(
      {
        purgeCloudData,
        ...(purgeCloudData ? { confirmPurge } : {}),
      },
      state.token,
    );
  }

  await kvDelete(K.token);
  await kvDelete(K.vault);
  await kvDelete(K.device);
  await kvDelete(K.cursor);
  await kvDelete(K.lastAt);
  await kvDelete(K.e2eeKey);
  await kvDelete(K.vaultE2ee);

  await resetAllRevisions();
  await clearConflicts();
  await removeConflictItems();

  return { disabled: true };
}

export function syncNow() {
  if (running) return running;

  running = (async () => {
    try {
      const state = await getSyncState();
      if (!state.enabled) return { skipped: true };

      // Hard Vault-level E2EE gate: never pull ciphertext into plain DB or push plaintext
      if (state.e2eeLocked) {
        return { ok: false, locked: true, reason: "e2ee_locked", pulled: 0, pushed: 0 };
      }

      const pullRes = await pullAll(state.token);
      if (pullRes.locked) {
        return {
          ok: false,
          locked: true,
          reason: pullRes.reason,
          pulled: pullRes.applied,
          pushed: 0,
        };
      }

      // Re-check vault lock status after pull in case server upgraded to E2EE
      const postPullState = await getSyncState();
      if (postPullState.e2eeLocked) {
        return {
          ok: false,
          locked: true,
          reason: "e2ee_locked",
          pulled: pullRes.applied,
          pushed: 0,
        };
      }

      const pushed = await pushAll(state.token);
      await kvSet(K.lastAt, Date.now());
      return { ok: true, locked: false, pulled: pullRes.applied, pushed };
    } finally {
      running = null;
    }
  })();

  return running;
}

async function pullAll(token) {
  let cursor = Number(await kvGet(K.cursor)) || 0;
  const e2eeKey = await kvGet(K.e2eeKey);
  let hasMore = true;
  let pages = 0;
  let applied = 0;

  while (hasMore && pages < 20) {
    const page = await syncApi.pull(cursor, 100, token);
    if (page?.e2eeEnabled) {
      await kvSet(K.vaultE2ee, "1");
      if (!e2eeKey) {
        // Server vault enforces E2EE and this device has no key yet -> stop before touching cursor
        return { applied, locked: true, reason: "e2ee_locked" };
      }
    }

    let safeCursor = cursor;
    for (const event of page?.events ?? []) {
      const outcome = await applyRemoteEvent(event, e2eeKey);
      if (outcome.status === "locked") {
        await kvSet(K.vaultE2ee, "1");
        await kvSet(K.cursor, safeCursor);
        return { applied, locked: true, reason: "e2ee_locked" };
      }
      if (outcome.status === "wrong_key") {
        await kvSet(K.vaultE2ee, "1");
        await kvSet(K.cursor, safeCursor);
        return { applied, locked: true, reason: "e2ee_wrong_passphrase" };
      }
      if (outcome.status === "applied") {
        applied += 1;
      }
      if (typeof event?.cursor === "number" && event.cursor > safeCursor) {
        safeCursor = event.cursor;
      }
    }

    cursor = Number(page?.nextCursor) || safeCursor;
    await kvSet(K.cursor, cursor);
    hasMore = Boolean(page?.hasMore);
    pages += 1;
  }

  return { applied, locked: false, reason: null };
}

async function applyRemoteEvent(event, e2eeKey = null) {
  let memory = event?.memory;
  if (!memory?.id) return { status: "skipped" };

  if (isEncryptedMemory(memory)) {
    if (!e2eeKey) {
      return { status: "locked" };
    }
    try {
      memory = await decryptMemoryPayload(memory, e2eeKey);
    } catch {
      return { status: "wrong_key" };
    }
  }

  if (await hasUnsynced(memory.id)) return { status: "skipped" };
  await applyRemoteMemory(memory);
  return { status: "applied" };
}

async function pushAll(token) {
  const pending = await listPending(50);
  if (!pending.length) return 0;
  const e2eeKey = await kvGet(K.e2eeKey);
  const vaultE2ee = (await kvGet(K.vaultE2ee)) === "1";
  if (vaultE2ee && !e2eeKey) {
    return 0;
  }

  const sent = [];

  for (const item of pending) {
    let memory = await getMemory(item.memoryId);
    if (!memory) {
      await remove(item.seq);
      continue;
    }
    if (memory.deletedAt && (memory.revision ?? 0) === 0) {
      await remove(item.seq);
      continue;
    }
    if (!memory.deviceId) {
      memory = { ...memory, deviceId: await getDeviceId() };
    }
    const rawPayload = toSyncPayload(memory);
    const wirePayload = e2eeKey ? await encryptMemoryPayload(rawPayload, e2eeKey) : rawPayload;
    const bytes = new TextEncoder().encode(JSON.stringify(wirePayload)).length;
    const currentBytes = sent.reduce((sum, entry) => sum + entry.bytes, 0);
    if (sent.length && currentBytes + bytes > 8 * 1024 * 1024) break;
    sent.push({ item, memory, wirePayload, bytes });
    await markSending(item.seq);
  }

  if (!sent.length) return 0;

  let response;
  try {
    response = await syncApi.push(
      sent.map(({ item, memory, wirePayload }) => ({
        baseRevision: item.baseRevision ?? memory.revision ?? 0,
        memory: wirePayload,
      })),
      token,
      { e2eeEnabled: Boolean(e2eeKey) },
    );
  } catch (error) {
    if (error?.code === "e2ee_required") {
      await kvSet(K.vaultE2ee, "1");
    }
    for (const entry of sent) {
      try {
        await markPending(entry.item.seq, error?.message || "同步失败");
      } catch {
        // Keep the original error.
      }
    }
    throw error;
  }

  if (response?.e2eeEnabled) {
    await kvSet(K.vaultE2ee, "1");
  }

  let applied = 0;
  const results = Array.isArray(response?.results) ? response.results : [];

  for (let index = 0; index < sent.length; index += 1) {
    const entry = sent[index];
    const result = results[index];

    if (!result) {
      await markPending(entry.item.seq, "服务器返回结果不完整");
      continue;
    }

    if (result.status === "applied") {
      const revision =
        result.serverMemory?.revision ?? (entry.memory.revision ?? 0) + 1;
      await updateLocalRevision(entry.memory.id, revision);
      await remove(entry.item.seq);
      applied += 1;
      continue;
    }

    if (result.status === "conflict") {
      let serverMem = result.serverMemory ?? null;
      if (serverMem && isEncryptedMemory(serverMem)) {
        if (!e2eeKey) {
          await kvSet(K.vaultE2ee, "1");
          await markPending(entry.item.seq, "需先输入加密口令解锁");
          continue;
        }
        try {
          serverMem = await decryptMemoryPayload(serverMem, e2eeKey);
        } catch {
          await markPending(entry.item.seq, "加密口令不匹配，无法解开远端冲突版本");
          continue;
        }
      }
      if (serverMem && sameContent(entry.memory, serverMem)) {
        await updateLocalRevision(entry.memory.id, serverMem.revision);
        await remove(entry.item.seq);
        applied += 1;
        continue;
      }

      await markConflict(entry.item.seq);
      await addConflict({
        memoryId: entry.memory.id,
        local: entry.memory,
        server: serverMem,
        baseRevision: entry.item.baseRevision ?? entry.memory.revision ?? 0,
      });
      continue;
    }

    await markPending(entry.item.seq, "未知同步状态");
  }

  return applied;
}

export async function resolveConflictWithServer(memoryId, strategy, merged = null) {
  const state = await getSyncState();
  if (!state.enabled) throw new Error("云同步尚未开启。");
  if (state.e2eeLocked) throw new Error("该同步空间已启用端到端加密，请先输入独立口令解锁。");
  const e2eeKey = await kvGet(K.e2eeKey);

  const conflicts = await listConflicts();
  const conflict = conflicts.find((item) => item.memoryId === memoryId);
  if (!conflict) throw new Error("这条冲突已经不存在。");

  if (strategy === "server") {
    if (!conflict.server) {
      throw new Error("服务器上没有这条记录，请保留本地版本或重新同步。");
    }
    if (isEncryptedMemory(conflict.server) && !e2eeKey) {
      throw new Error("请先输入加密口令解锁后再保留云端版本。");
    }
    const serverDecoded =
      isEncryptedMemory(conflict.server) && e2eeKey
        ? await decryptMemoryPayload(conflict.server, e2eeKey)
        : conflict.server;
    await applyRemoteMemory(serverDecoded);
    await removeConflict(memoryId);
    await removeByMemoryId(memoryId);
    return { status: "server_kept", memory: serverDecoded };
  }

  const local = await getMemory(memoryId);
  const source = strategy === "merged" ? merged : local;
  if (!source) throw new Error("本地记录已不存在。");

  const rawPayload = {
    title: source.title ?? "",
    content: source.content ?? "",
    ...(source.recordDate ? { recordDate: source.recordDate } : {}),
    ...(source.mood ? { mood: source.mood } : {}),
    tags: source.tags ?? [],
    aiFacts: source.aiFacts ?? [],
    ...(source.supplement ? { supplement: source.supplement } : {}),
    ...(source.original !== undefined ? { original: source.original } : {}),
    hasPhoto: Boolean(source.hasPhoto),
    deletedAt: source.deletedAt ?? null,
  };
  const payload = e2eeKey ? await encryptMemoryPayload(rawPayload, e2eeKey) : rawPayload;

  const baseRevision = conflict.server?.revision ?? conflict.baseRevision ?? 0;

  const response = await syncApi.resolve(
    { memoryId, baseRevision, strategy, memory: payload },
    state.token,
  );

  const resolvedMem =
    isEncryptedMemory(response.memory) && e2eeKey
      ? await decryptMemoryPayload(response.memory, e2eeKey)
      : response.memory;
  await applyRemoteMemory(resolvedMem);
  await removeConflict(memoryId);
  await removeByMemoryId(memoryId);
  return { ...response, memory: resolvedMem };
}

function toSyncPayload(memory) {
  return {
    id: memory.id,
    title: memory.title ?? "",
    content: memory.content ?? "",
    ...(memory.recordDate ? { recordDate: memory.recordDate } : {}),
    ...(memory.mood ? { mood: memory.mood } : {}),
    tags: memory.tags ?? [],
    aiFacts: memory.aiFacts ?? [],
    ...(memory.supplement ? { supplement: memory.supplement } : {}),
    ...(memory.original !== undefined ? { original: memory.original } : {}),
    hasPhoto: Boolean(memory.hasPhoto),
    createdAt: memory.createdAt,
    updatedAt: memory.updatedAt,
    revision: memory.revision ?? 0,
    deviceId: memory.deviceId,
    deletedAt: memory.deletedAt ?? null,
  };
}

function normalizeContent(memory) {
  return JSON.stringify({
    title: memory.title ?? "",
    content: memory.content ?? "",
    recordDate: memory.recordDate ?? null,
    mood: memory.mood ?? null,
    tags: memory.tags ?? [],
    aiFacts: memory.aiFacts ?? [],
    supplement: memory.supplement ?? null,
    original: normalizeOriginal(memory.original),
    hasPhoto: Boolean(memory.hasPhoto),
    deletedAt: memory.deletedAt ?? null,
  });
}

function sameContent(left, right) {
  return normalizeContent(left) === normalizeContent(right);
}


export async function installPassportVaultSession({
  vaultId,
  deviceId,
  deviceToken,
  deviceName = "",
  e2eeKey,
}) {
  await kvSet(K.token, deviceToken);
  await kvSet(K.vault, vaultId);
  await kvSet(K.device, deviceId);
  await kvSet(K.cursor, 0);
  await kvSet(K.lastAt, null);
  await kvSet(K.vaultE2ee, "1");
  if (deviceName) await kvSet(K.deviceName, deviceName);
  if (e2eeKey) await kvSet(K.e2eeKey, e2eeKey);
  await resetAllRevisions();
  await clearConflicts();
  await removeConflictItems();
  await enqueueAllLocalMemories();
}

export async function clearLocalSyncCredentials() {
  await kvDelete(K.token);
  await kvDelete(K.vault);
  await kvDelete(K.device);
  await kvDelete(K.cursor);
  await kvDelete(K.lastAt);
  await kvDelete(K.e2eeKey);
  await kvDelete(K.vaultE2ee);
  await resetAllRevisions();
  await clearConflicts();
  await removeConflictItems();
}

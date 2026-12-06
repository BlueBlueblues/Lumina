import "fake-indexeddb/auto";
import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  decryptMemoryPayload,
  deriveVaultKey,
  encryptMemoryPayload,
  isEncryptedMemory,
} from "../../frontend/src/sync/e2ee.js";
import { openDb, txDone } from "../../frontend/src/storage/indexeddb.js";
import { listMemories, saveMemory } from "../../frontend/src/storage/memories.js";

async function resetLocalDb() {
  const db = await openDb();
  const names = Array.from(db.objectStoreNames);
  if (!names.length) return;
  const tx = db.transaction(names, "readwrite");
  for (const name of names) {
    tx.objectStore(name).clear();
  }
  await txDone(tx);
}

// In-memory mock server enforcing Vault-level E2EE invariant
let mockServer = null;

vi.mock("../../frontend/src/sync/api.js", () => ({
  syncApi: {
    async pair(payload) {
      if (payload.mode === "create") {
        return {
          mode: "create",
          vaultId: mockServer.vaultId,
          deviceId: "dev-a",
          deviceToken: "tok-a-00000000000000000000",
          recoveryCode: "RECO-1111-2222-3333",
          pairingCode: "PAIR-9999",
          pairingExpiresAt: Date.now() + 600_000,
          e2eeEnabled: mockServer.e2eeEnabled,
        };
      }
      if (payload.mode === "join" || payload.mode === "recover") {
        return {
          mode: payload.mode,
          vaultId: mockServer.vaultId,
          deviceId: "dev-b",
          deviceToken: "tok-b-00000000000000000000",
          e2eeEnabled: mockServer.e2eeEnabled,
        };
      }
      throw new Error("Unsupported pair mode in test");
    },
    async push(changes, _token, options = {}) {
      if (options.e2eeEnabled || changes.some((c) => isEncryptedMemory(c.memory))) {
        mockServer.e2eeEnabled = true;
      }
      if (mockServer.e2eeEnabled) {
        for (const c of changes) {
          if (!c.memory.deletedAt && !isEncryptedMemory(c.memory)) {
            const err = new Error("e2ee required");
            err.code = "e2ee_required";
            throw err;
          }
        }
      }
      const results = [];
      for (const c of changes) {
        mockServer.seq += 1;
        const stored = { ...c.memory, revision: (c.baseRevision || 0) + 1 };
        mockServer.events.push({
          cursor: mockServer.seq,
          memory: stored,
          operation: stored.deletedAt ? "delete" : "upsert",
          revision: stored.revision,
        });
        results.push({ id: stored.id, status: "applied", serverMemory: stored });
      }
      return { results, e2eeEnabled: mockServer.e2eeEnabled };
    },
    async pull(cursor) {
      const events = mockServer.events.filter((e) => e.cursor > cursor);
      const nextCursor = events.length ? events[events.length - 1].cursor : cursor;
      return {
        events,
        nextCursor,
        hasMore: false,
        e2eeEnabled: mockServer.e2eeEnabled,
      };
    },
    async resolve() {
      return { status: "resolved" };
    },
    async disable() {
      return { disabled: true };
    },
  },
}));

import {
  createSyncSpace,
  enableE2eeWithPassphrase,
  getSyncState,
  joinSyncSpace,
  syncNow,
} from "../../frontend/src/sync/sync-engine.js";

describe("client-side zero-knowledge E2EE sync envelope & multi-device lifecycle", () => {
  beforeEach(async () => {
    mockServer = {
      vaultId: "11111111-2222-4333-8444-555555555555",
      e2eeEnabled: false,
      seq: 0,
      events: [],
    };
    await resetLocalDb();
  });

  it("encrypts sensitive diary fields with non-extractable AES-256-GCM CryptoKey and round-trips cleanly", async () => {
    const key = await deriveVaultKey("Independent-Pass-2026!", "vault-uuid-1");
    expect(key.extractable).toBe(false);
    const plain = {
      id: "r1",
      title: "河边晚霞",
      content: "今天和小林去了河边看晚霞。",
      recordDate: "2025-09-25",
      mood: "偏雀跃·中等",
      tags: ["河边", "晚霞"],
      aiFacts: ["场景：河边"],
      supplement: "全程晴天",
      original: { version: 1, note: "原话记录", extra: "补充", chat: [{ role: "me", text: "你好" }] },
      hasPhoto: true,
      createdAt: 1700000000000,
      updatedAt: 1700000000000,
      revision: 1,
      deviceId: "9e10848a-3a88-4c6c-b829-07cf2ca43719",
      deletedAt: null,
    };

    const encrypted = await encryptMemoryPayload(plain, key);
    expect(isEncryptedMemory(encrypted)).toBe(true);
    expect(encrypted.content).not.toContain("小林");
    expect(encrypted.title).toBe("🔒 端到端加密记录");
    expect(encrypted.original).toBeUndefined();
    expect(encrypted.supplement).toBeUndefined();

    const decrypted = await decryptMemoryPayload(encrypted, key);
    expect(decrypted.title).toBe(plain.title);
    expect(decrypted.content).toBe(plain.content);
    expect(decrypted.mood).toBe(plain.mood);
    expect(decrypted.tags).toEqual(plain.tags);
    expect(decrypted.original).toEqual(plain.original);
  });

  it("rejects decryption when using a different vault key or different casing/symbols", async () => {
    const keyA = await deriveVaultKey("Pass-Alpha-1111!", "vault-1");
    const keyB = await deriveVaultKey("PASS-ALPHA-1111!", "vault-1");
    const keyC = await deriveVaultKey("PassAlpha1111!", "vault-1");
    const encrypted = await encryptMemoryPayload(
      { id: "r2", title: "秘密", content: "只有我知道", tags: [], aiFacts: [], hasPhoto: false },
      keyA,
    );
    await expect(decryptMemoryPayload(encrypted, keyB)).rejects.toThrow();
    await expect(decryptMemoryPayload(encrypted, keyC)).rejects.toThrow();
  });

  it("enforces Vault-level E2EE across Device A -> Device B without leaking ciphertext or advancing cursor on wrong passphrase", async () => {
    // 1. Device A creates vault, saves a private diary, enables E2EE with independent passphrase, and syncs
    await createSyncSpace("Device A");
    await saveMemory({
      id: "m-secret-1",
      title: "秋巷独白",
      content: "和小林在柿子树下喝热拿铁，没下雨。",
      recordDate: "2026-10-12",
      mood: "平淡·轻",
      tags: ["秋巷"],
      aiFacts: [],
      original: { version: 1, note: "和小林在柿子树下喝热拿铁", extra: "", chat: [{ role: "me", text: "没下雨" }] },
      hasPhoto: false,
      createdAt: 1760227200000,
      updatedAt: 1760227200000,
      revision: 0,
      deviceId: "dev-a",
      deletedAt: null,
    });
    await enableE2eeWithPassphrase("My-Secret-Pass-9876!");
    const pushRes = await syncNow();
    expect(pushRes.ok).toBe(true);
    expect(pushRes.pushed).toBe(1);
    expect(mockServer.e2eeEnabled).toBe(true);
    expect(isEncryptedMemory(mockServer.events[0].memory)).toBe(true);
    expect(mockServer.events[0].memory.content).not.toContain("小林");

    // 2. Simulate switching to fresh Device B (wipe local IndexedDB)
    await resetLocalDb();

    // Device B joins encrypted vault without passphrase -> MUST be locked, zero ciphertext saved, cursor stays 0
    const joinRes = await joinSyncSpace("PAIR-9999", "Device B");
    expect(joinRes.e2eeEnabled).toBe(true);
    const stateLocked = await getSyncState();
    expect(stateLocked.e2eeLocked).toBe(true);

    const lockedSync = await syncNow();
    expect(lockedSync.locked).toBe(true);
    expect(lockedSync.reason).toBe("e2ee_locked");
    expect(await listMemories()).toHaveLength(0);
    expect((await getSyncState()).cursor).toBe(0);

    // 3. Device B enters WRONG passphrase -> MUST fail safely, zero ciphertext written, cursor STILL 0
    await enableE2eeWithPassphrase("Wrong-Passphrase-0000!");
    const wrongSync = await syncNow();
    expect(wrongSync.locked).toBe(true);
    expect(wrongSync.reason).toBe("e2ee_wrong_passphrase");
    expect(await listMemories()).toHaveLength(0);
    expect((await getSyncState()).cursor).toBe(0);

    // 4. Device B enters RIGHT passphrase -> cleanly pulls, decrypts full original.chat, and advances cursor
    await enableE2eeWithPassphrase("My-Secret-Pass-9876!");
    const okSync = await syncNow();
    expect(okSync.ok).toBe(true);
    expect(okSync.pulled).toBe(1);
    const restored = await listMemories();
    expect(restored).toHaveLength(1);
    expect(restored[0].title).toBe("秋巷独白");
    expect(restored[0].content).toContain("热拿铁");
    expect(restored[0].original?.chat?.[0]?.text).toBe("没下雨");
    expect((await getSyncState()).cursor).toBe(1);
  });
});

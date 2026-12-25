import { createHash, randomBytes, randomInt, randomUUID, timingSafeEqual } from "node:crypto";
import type { PoolClient } from "pg";
import { config } from "../config.js";
import { maskEmail, normalizeEmail, sendOtpEmail } from "./email.service.js";
import { getPool, isDatabaseConfigured } from "../database/connection.js";
import { AppError } from "../lib/errors.js";
import {
  createSignedDemoToken,
  hashSecret,
  normalizeCode,
  randomPairingCode,
  randomRecoveryCode,
  randomToken,
  verifySignedDemoToken,
} from "../lib/tokens.js";
import type { MemorySync } from "../schemas/memory.schema.js";
import type {
  DisableRequest,
  PassportLoginRequest,
  PassportRegisterRequest,
  PushChange,
  ResolveRequest,
  ShiguangStatePutRequest,
} from "../schemas/sync.schema.js";

export interface DeviceAuth {
  vaultId: string;
  deviceId: string;
  deviceName: string;
}

interface MemoryRow {
  vault_id: string;
  id: string;
  title: string;
  content: string;
  record_date: string | null;
  mood: string | null;
  tags: string[] | null;
  ai_facts: unknown;
  supplement: string | null;
  original: MemorySync["original"];
  has_photo: boolean;
  created_at: Date | string;
  updated_at: Date | string;
  revision: number;
  device_id: string;
  deleted_at: Date | string | null;
}

interface EventRow {
  id: string;
  memory_id: string;
  revision: number;
  device_id: string;
  operation: "upsert" | "delete";
  payload: unknown;
  created_at: Date | string;
}

export type PushResult =
  | { id: string; status: "applied"; serverMemory: MemorySync }
  | {
      id: string;
      status: "conflict";
      serverMemory: MemorySync | null;
      clientMemory: MemorySync;
      serverRevision: number;
    };

export interface PairCreateResult {
  mode: "create";
  vaultId: string;
  deviceId: string;
  deviceToken: string;
  recoveryCode: string;
  pairingCode: string;
  pairingExpiresAt: number;
  e2eeEnabled: boolean;
}

export interface PairJoinResult {
  mode: "join" | "recover";
  vaultId: string;
  deviceId: string;
  deviceToken: string;
  e2eeEnabled: boolean;
}

export function isEncryptedEnvelope(memory: { content?: string } | null | undefined): boolean {
  return Boolean(memory?.content && memory.content.startsWith("LUMINA_E2EE_V1:"));
}

export interface PairingCodeResult {
  pairingCode: string;
  pairingExpiresAt: number;
}

interface WriteContent {
  title: string;
  content: string;
  recordDate: string | null;
  mood: string | null;
  tags: string[];
  aiFacts: string[];
  supplement: string | null;
  original?: MemorySync["original"];
  hasPhoto: boolean;
}

const EMPTY_CONTENT: WriteContent = {
  title: "",
  content: "",
  recordDate: null,
  mood: null,
  tags: [],
  aiFacts: [],
  supplement: null,
  original: null,
  hasPhoto: false,
};

function toMillis(value: Date | string): number {
  return value instanceof Date ? value.getTime() : new Date(value).getTime();
}

function serializeMemory(row: MemoryRow): MemorySync {
  return {
    id: row.id,
    title: row.title,
    content: row.content,
    ...(row.record_date ? { recordDate: row.record_date } : {}),
    ...(row.mood ? { mood: row.mood } : {}),
    tags: row.tags ?? [],
    aiFacts: Array.isArray(row.ai_facts)
      ? row.ai_facts.filter((value): value is string => typeof value === "string")
      : [],
    ...(row.supplement ? { supplement: row.supplement } : {}),
    ...(row.original !== undefined ? { original: row.original } : {}),
    hasPhoto: row.has_photo,
    createdAt: toMillis(row.created_at),
    updatedAt: toMillis(row.updated_at),
    revision: row.revision,
    deviceId: row.device_id,
    deletedAt: row.deleted_at ? toMillis(row.deleted_at) : null,
  };
}

function toWriteContent(memory: MemorySync, isDelete: boolean): WriteContent {
  if (isDelete) return EMPTY_CONTENT;
  return {
    title: memory.title,
    content: memory.content,
    recordDate: memory.recordDate ?? null,
    mood: memory.mood ?? null,
    tags: memory.tags,
    aiFacts: memory.aiFacts,
    supplement: memory.supplement ?? null,
    original: memory.original,
    hasPhoto: memory.hasPhoto,
  };
}

async function withTransaction<T>(
  fn: (client: PoolClient) => Promise<T>,
): Promise<T> {
  const client = await getPool().connect();
  try {
    await client.query("BEGIN");
    const result = await fn(client);
    await client.query("COMMIT");
    return result;
  } catch (error) {
    try {
      await client.query("ROLLBACK");
    } catch {
      // Ignore rollback errors; the original error matters more.
    }
    throw error;
  } finally {
    client.release();
  }
}

async function purgePlaintextEvents(
  client: PoolClient,
  vaultId: string,
  memoryId: string,
  mode: "delete" | "e2ee",
): Promise<void> {
  if (mode === "delete") {
    await client.query(
      `DELETE FROM sync_events
       WHERE vault_id = $1 AND memory_id = $2 AND operation IN ('upsert', 'conflict')`,
      [vaultId, memoryId],
    );
    return;
  }
  await client.query(
    `DELETE FROM sync_events
     WHERE vault_id = $1 AND memory_id = $2
       AND operation IN ('upsert', 'conflict')
       AND COALESCE(payload->>'content', '') NOT LIKE 'LUMINA_E2EE_V1:%'`,
    [vaultId, memoryId],
  );
}

async function insertEvent(
  client: PoolClient,
  auth: DeviceAuth,
  memoryId: string,
  revision: number,
  operation: "upsert" | "delete" | "conflict",
  payload: unknown,
): Promise<void> {
  await client.query(
    `INSERT INTO sync_events (vault_id, memory_id, revision, device_id, operation, payload)
     VALUES ($1, $2, $3, $4, $5, $6::jsonb)`,
    [
      auth.vaultId,
      memoryId,
      revision,
      auth.deviceId,
      operation,
      JSON.stringify(payload),
    ],
  );
}

export async function createVault(deviceName: string): Promise<PairCreateResult> {
  const vaultId = randomUUID();
  const deviceId = randomUUID();
  const deviceToken = randomToken();
  const recoveryCode = randomRecoveryCode();
  const pairingCode = randomPairingCode();
  const pairingExpiresAt = new Date(
    Date.now() + config.PAIRING_CODE_TTL_SECONDS * 1_000,
  );

  await withTransaction(async (client) => {
    await client.query(
      "INSERT INTO sync_vaults (id, recovery_hash) VALUES ($1, $2)",
      [vaultId, hashSecret(normalizeCode(recoveryCode))],
    );
    await client.query(
      `INSERT INTO sync_devices (id, vault_id, name, token_hash)
       VALUES ($1, $2, $3, $4)`,
      [deviceId, vaultId, deviceName, hashSecret(deviceToken)],
    );
    await client.query(
      `INSERT INTO pairing_codes (code_hash, vault_id, created_by_device, expires_at)
       VALUES ($1, $2, $3, $4)`,
      [
        hashSecret(normalizeCode(pairingCode)),
        vaultId,
        deviceId,
        pairingExpiresAt,
      ],
    );
  });

  return {
    mode: "create",
    vaultId,
    deviceId,
    deviceToken,
    recoveryCode,
    pairingCode,
    pairingExpiresAt: pairingExpiresAt.getTime(),
    e2eeEnabled: false,
  };
}

export async function joinVault(
  code: string,
  deviceName: string,
): Promise<PairJoinResult> {
  const codeHash = hashSecret(normalizeCode(code));
  const deviceId = randomUUID();
  const deviceToken = randomToken();

  return withTransaction(async (client) => {
    const claimed = await client.query<{ vault_id: string }>(
      `UPDATE pairing_codes
       SET used_at = now()
       WHERE code_hash = $1 AND used_at IS NULL AND expires_at > now()
       RETURNING vault_id`,
      [codeHash],
    );
    const row = claimed.rows[0];
    if (!row) {
      throw new AppError(
        401,
        "invalid_pairing_code",
        "Pairing code is invalid or expired.",
      );
    }

    const vaultRow = await client.query<{ e2ee_enabled: boolean }>(
      "SELECT e2ee_enabled FROM sync_vaults WHERE id = $1",
      [row.vault_id],
    );
    await client.query(
      `INSERT INTO sync_devices (id, vault_id, name, token_hash)
       VALUES ($1, $2, $3, $4)`,
      [deviceId, row.vault_id, deviceName, hashSecret(deviceToken)],
    );

    return {
      mode: "join" as const,
      vaultId: row.vault_id,
      deviceId,
      deviceToken,
      e2eeEnabled: Boolean(vaultRow.rows[0]?.e2ee_enabled),
    };
  });
}

export async function recoverVault(
  recoveryCode: string,
  deviceName: string,
): Promise<PairJoinResult> {
  const recoveryHash = hashSecret(normalizeCode(recoveryCode));
  const deviceId = randomUUID();
  const deviceToken = randomToken();

  return withTransaction(async (client) => {
    const vault = await client.query<{ id: string; e2ee_enabled: boolean }>(
      "SELECT id, e2ee_enabled FROM sync_vaults WHERE recovery_hash = $1",
      [recoveryHash],
    );
    const row = vault.rows[0];
    if (!row) {
      throw new AppError(
        401,
        "invalid_recovery_code",
        "Recovery code is invalid.",
      );
    }

    await client.query(
      `INSERT INTO sync_devices (id, vault_id, name, token_hash)
       VALUES ($1, $2, $3, $4)`,
      [deviceId, row.id, deviceName, hashSecret(deviceToken)],
    );

    return {
      mode: "recover" as const,
      vaultId: row.id,
      deviceId,
      deviceToken,
      e2eeEnabled: Boolean(row.e2ee_enabled),
    };
  });
}

export async function issuePairingCode(
  auth: DeviceAuth,
): Promise<PairingCodeResult> {
  const pairingCode = randomPairingCode();
  const pairingExpiresAt = new Date(
    Date.now() + config.PAIRING_CODE_TTL_SECONDS * 1_000,
  );

  await withTransaction(async (client) => {
    await client.query(
      "UPDATE pairing_codes SET used_at = now() WHERE vault_id = $1 AND used_at IS NULL",
      [auth.vaultId],
    );
    await client.query(
      `INSERT INTO pairing_codes (code_hash, vault_id, created_by_device, expires_at)
       VALUES ($1, $2, $3, $4)`,
      [
        hashSecret(normalizeCode(pairingCode)),
        auth.vaultId,
        auth.deviceId,
        pairingExpiresAt,
      ],
    );
  });

  return { pairingCode, pairingExpiresAt: pairingExpiresAt.getTime() };
}

export async function authenticate(token: string): Promise<DeviceAuth> {
  const result = await getPool().query<{
    id: string;
    vault_id: string;
    name: string;
  }>(
    `SELECT id, vault_id, name
     FROM sync_devices
     WHERE token_hash = $1 AND revoked_at IS NULL`,
    [hashSecret(token)],
  );
  const row = result.rows[0];
  if (!row) {
    throw new AppError(401, "invalid_device_token", "Device token is invalid.");
  }

  await getPool().query(
    "UPDATE sync_devices SET last_seen_at = now() WHERE id = $1",
    [row.id],
  );

  return {
    vaultId: row.vault_id,
    deviceId: row.id,
    deviceName: row.name,
  };
}

export async function pushChanges(
  auth: DeviceAuth,
  changes: PushChange[],
  requestEnableE2ee = false,
): Promise<{ results: PushResult[]; e2eeEnabled: boolean }> {
  return withTransaction(async (client) => {
    const vaultState = await client.query<{ e2ee_enabled: boolean }>(
      "SELECT e2ee_enabled FROM sync_vaults WHERE id = $1 FOR UPDATE",
      [auth.vaultId],
    );
    let vaultE2ee = Boolean(vaultState.rows[0]?.e2ee_enabled);
    const hasEncryptedPayload = changes.some(
      (c) => typeof c.memory.deletedAt !== "number" && isEncryptedEnvelope(c.memory),
    );
    if (!vaultE2ee && (requestEnableE2ee || hasEncryptedPayload)) {
      await client.query(
        "UPDATE sync_vaults SET e2ee_enabled = true, updated_at = now() WHERE id = $1",
        [auth.vaultId],
      );
      vaultE2ee = true;
    }
    if (vaultE2ee) {
      for (const c of changes) {
        const isDel = typeof c.memory.deletedAt === "number";
        if (!isDel && !isEncryptedEnvelope(c.memory)) {
          throw new AppError(
            409,
            "e2ee_required",
            "This sync vault enforces end-to-end encryption. Unlock with your independent passphrase before pushing.",
          );
        }
      }
    }

    const results: PushResult[] = [];

    for (const change of changes) {
      const memory = change.memory;
      const deletedAtMs =
        typeof memory.deletedAt === "number" ? memory.deletedAt : null;
      const isDelete = deletedAtMs !== null;

      const existingResult = await client.query<MemoryRow>(
        `SELECT * FROM memories
         WHERE vault_id = $1 AND id = $2
         FOR UPDATE`,
        [auth.vaultId, memory.id],
      );
      const existing = existingResult.rows[0] ?? null;

      if (!existing && change.baseRevision !== 0) {
        await insertEvent(client, auth, memory.id, 0, "conflict", {
          server: null,
          client: memory,
          baseRevision: change.baseRevision,
        });
        results.push({
          id: memory.id,
          status: "conflict",
          serverMemory: null,
          clientMemory: memory,
          serverRevision: 0,
        });
        continue;
      }

      if (existing && existing.revision !== change.baseRevision) {
        const serverMemory = serializeMemory(existing);
        await insertEvent(
          client,
          auth,
          memory.id,
          existing.revision,
          "conflict",
          { server: serverMemory, client: memory, baseRevision: change.baseRevision },
        );
        results.push({
          id: memory.id,
          status: "conflict",
          serverMemory,
          clientMemory: memory,
          serverRevision: existing.revision,
        });
        continue;
      }

      const content = toWriteContent(memory, isDelete);

      if (!existing) {
        const inserted = await client.query<MemoryRow>(
          `INSERT INTO memories (
             vault_id, id, title, content, record_date, mood, tags, ai_facts,
             supplement, has_photo, created_at, updated_at, revision, device_id, deleted_at, original
           )
           VALUES (
             $1, $2, $3, $4, $5, $6, $7, $8::jsonb,
             $9, $10, $11, $12, 1, $13, $14, $15::jsonb
           )
           RETURNING *`,
          [
            auth.vaultId,
            memory.id,
            content.title,
            content.content,
            content.recordDate,
            content.mood,
            content.tags,
            JSON.stringify(content.aiFacts),
            content.supplement,
            content.hasPhoto,
            new Date(memory.createdAt),
            new Date(memory.updatedAt),
            auth.deviceId,
            isDelete ? new Date(deletedAtMs) : null,
            JSON.stringify(content.original ?? null),
          ],
        );
        const row = inserted.rows[0];
        if (!row) throw new Error("Insert returned no row.");
        const serverMemory = serializeMemory(row);
        await insertEvent(
          client,
          auth,
          memory.id,
          serverMemory.revision,
          isDelete ? "delete" : "upsert",
          serverMemory,
        );
        results.push({ id: memory.id, status: "applied", serverMemory });
        continue;
      }

      const updated = await client.query<MemoryRow>(
        `UPDATE memories
         SET title = $3,
             content = $4,
             record_date = $5,
             mood = $6,
             tags = $7,
             ai_facts = $8::jsonb,
             supplement = $9,
             has_photo = $10,
             updated_at = $11,
             revision = revision + 1,
             device_id = $12,
             deleted_at = $13,
             original = CASE WHEN $14 THEN $15::jsonb ELSE original END
         WHERE vault_id = $1 AND id = $2
         RETURNING *`,
        [
          auth.vaultId,
          memory.id,
          content.title,
          content.content,
          content.recordDate,
          content.mood,
          content.tags,
          JSON.stringify(content.aiFacts),
          content.supplement,
          content.hasPhoto,
          new Date(memory.updatedAt),
          auth.deviceId,
          isDelete ? new Date(deletedAtMs) : null,
          isDelete || memory.original !== undefined,
          JSON.stringify(content.original ?? null),
        ],
      );
      const row = updated.rows[0];
      if (!row) throw new Error("Update returned no row.");
      const serverMemory = serializeMemory(row);
      if (isDelete) {
        await purgePlaintextEvents(client, auth.vaultId, memory.id, "delete");
      } else if (serverMemory.content.startsWith("LUMINA_E2EE_V1:")) {
        await purgePlaintextEvents(client, auth.vaultId, memory.id, "e2ee");
      }
      await insertEvent(
        client,
        auth,
        memory.id,
        serverMemory.revision,
        isDelete ? "delete" : "upsert",
        serverMemory,
      );
      results.push({ id: memory.id, status: "applied", serverMemory });
    }

    return { results, e2eeEnabled: vaultE2ee };
  });
}

export async function pullChanges(
  auth: DeviceAuth,
  cursor: number,
  limit: number,
): Promise<{
  events: Array<{
    cursor: number;
    memory: MemorySync;
    operation: "upsert" | "delete";
    revision: number;
    deviceId: string;
    createdAt: number;
  }>;
  nextCursor: number;
  hasMore: boolean;
  e2eeEnabled: boolean;
}> {
  const vaultState = await getPool().query<{ e2ee_enabled: boolean }>(
    "SELECT e2ee_enabled FROM sync_vaults WHERE id = $1",
    [auth.vaultId],
  );
  const e2eeEnabled = Boolean(vaultState.rows[0]?.e2ee_enabled);

  const result = await getPool().query<EventRow>(
    `SELECT id, memory_id, revision, device_id, operation, payload, created_at
     FROM sync_events
     WHERE vault_id = $1 AND id > $2 AND operation IN ('upsert', 'delete')
     ORDER BY id ASC
     LIMIT $3`,
    [auth.vaultId, cursor, limit + 1],
  );

  const hasMore = result.rows.length > limit;
  const rows = hasMore ? result.rows.slice(0, limit) : result.rows;
  const events = rows.map((row) => ({
    cursor: Number(row.id),
    memory: row.payload as MemorySync,
    operation: row.operation,
    revision: row.revision,
    deviceId: row.device_id,
    createdAt: toMillis(row.created_at),
  }));
  const nextCursor =
    events.length > 0 ? events[events.length - 1]!.cursor : cursor;

  return { events, nextCursor, hasMore, e2eeEnabled };
}

export async function resolveConflict(
  auth: DeviceAuth,
  input: ResolveRequest,
): Promise<{ status: "server_kept" | "resolved"; memory: MemorySync }> {
  return withTransaction(async (client) => {
    const existingResult = await client.query<MemoryRow>(
      `SELECT * FROM memories
       WHERE vault_id = $1 AND id = $2
       FOR UPDATE`,
      [auth.vaultId, input.memoryId],
    );
    const existing = existingResult.rows[0];
    if (!existing) {
      throw new AppError(404, "memory_not_found", "Memory was not found.");
    }

    if (existing.revision !== input.baseRevision) {
      throw new AppError(
        409,
        "revision_conflict",
        "Memory was updated on the server. Pull the latest version and try again.",
        {
          serverMemory: serializeMemory(existing),
          serverRevision: existing.revision,
        },
      );
    }

    if (input.strategy === "server") {
      return { status: "server_kept", memory: serializeMemory(existing) };
    }

    if (!input.memory) {
      throw new AppError(
        400,
        "validation_error",
        "Resolved memory content is required.",
      );
    }

    const deletedAtMs =
      typeof input.memory.deletedAt === "number" ? input.memory.deletedAt : null;

    const vaultState = await client.query<{ e2ee_enabled: boolean }>(
      "SELECT e2ee_enabled FROM sync_vaults WHERE id = $1 FOR UPDATE",
      [auth.vaultId],
    );
    const vaultE2ee = Boolean(vaultState.rows[0]?.e2ee_enabled);
    if (deletedAtMs === null) {
      const enc = isEncryptedEnvelope(input.memory);
      if (vaultE2ee && !enc) {
        throw new AppError(
          409,
          "e2ee_required",
          "This sync vault enforces end-to-end encryption.",
        );
      }
      if (!vaultE2ee && enc) {
        await client.query(
          "UPDATE sync_vaults SET e2ee_enabled = true, updated_at = now() WHERE id = $1",
          [auth.vaultId],
        );
      }
    }
    const content = toWriteContent(
      {
        ...input.memory,
        id: input.memoryId,
        createdAt: 1,
        updatedAt: Date.now(),
        revision: existing.revision,
        deviceId: auth.deviceId,
        deletedAt: deletedAtMs,
      },
      deletedAtMs !== null,
    );

    const updated = await client.query<MemoryRow>(
      `UPDATE memories
       SET title = $3,
           content = $4,
           record_date = $5,
           mood = $6,
           tags = $7,
           ai_facts = $8::jsonb,
           supplement = $9,
           has_photo = $10,
           updated_at = now(),
           revision = revision + 1,
           device_id = $11,
           deleted_at = $12,
           original = CASE WHEN $13 THEN $14::jsonb ELSE original END
       WHERE vault_id = $1 AND id = $2
       RETURNING *`,
      [
        auth.vaultId,
        input.memoryId,
        content.title,
        content.content,
        content.recordDate,
        content.mood,
        content.tags,
        JSON.stringify(content.aiFacts),
        content.supplement,
        content.hasPhoto,
        auth.deviceId,
        deletedAtMs !== null ? new Date(deletedAtMs) : null,
        deletedAtMs !== null || input.memory.original !== undefined,
        JSON.stringify(content.original ?? null),
      ],
    );
    const row = updated.rows[0];
    if (!row) throw new Error("Resolve update returned no row.");

    const memory = serializeMemory(row);
    if (deletedAtMs !== null) {
      await purgePlaintextEvents(client, auth.vaultId, memory.id, "delete");
    } else if (memory.content.startsWith("LUMINA_E2EE_V1:")) {
      await purgePlaintextEvents(client, auth.vaultId, memory.id, "e2ee");
    }
    await insertEvent(
      client,
      auth,
      memory.id,
      memory.revision,
      deletedAtMs !== null ? "delete" : "upsert",
      memory,
    );

    return { status: "resolved", memory };
  });
}

export async function disableSync(
  auth: DeviceAuth,
  input: DisableRequest,
): Promise<{ disabled: true; purged: boolean }> {
  if (input.purgeCloudData) {
    await getPool().query("DELETE FROM sync_vaults WHERE id = $1", [auth.vaultId]);
    return { disabled: true, purged: true };
  }

  await getPool().query(
    "UPDATE sync_devices SET revoked_at = now() WHERE id = $1 AND vault_id = $2",
    [auth.deviceId, auth.vaultId],
  );
  return { disabled: true, purged: false };
}

const DUMMY_AUTH_HASH_HEX = "0".repeat(64);

function normalizeUsername(username: string): string {
  return username.trim().toLowerCase();
}

function safeEqualHex(leftHex: string, rightHex: string): boolean {
  const left = Buffer.from(leftHex, "hex");
  const right = Buffer.from(rightHex, "hex");
  if (left.length !== right.length || left.length === 0) return false;
  return timingSafeEqual(left, right);
}

/** Validates that a Shiguang backup string uses client-side LUMINA_E2EE_V1 envelope. */
export function isValidShiguangCipher(value: unknown): value is string {
  if (typeof value !== "string" || !value.startsWith("LUMINA_E2EE_V1:")) return false;
  const body = value.slice("LUMINA_E2EE_V1:".length);
  const dot = body.indexOf(".");
  return dot > 8 && body.length - dot > 8;
}

/** Computes a deterministic non-revealing salt when a username does not exist. */
export function computeFakePassportSalt(
  username: string,
  pepper = config.TOKEN_PEPPER,
): string {
  return createHash("sha256")
    .update(`${pepper}:fake-passport-salt:${normalizeUsername(username)}`)
    .digest("hex")
    .slice(0, 32);
}

export interface PassportAuthResult {
  mode: "register" | "login";
  vaultId: string;
  deviceId: string;
  deviceToken: string;
  username: string;
  kdfSalt: string;
  e2eeEnabled: boolean;
  emailMasked?: string | null;
  recoveryCode?: string;
  shiguangUpdatedAt?: number | null;
}

export async function sendPassportOtp(
  email: string,
  purpose: "register" | "login" = "register",
): Promise<{ sent: true; cooldownSeconds: number; emailMasked: string }> {
  const cleanEmail = normalizeEmail(email);
  const eHash = hashSecret(`email:${cleanEmail}`);
  const pool = getPool();

  if (purpose === "register") {
    const existing = await pool.query<{ id: string }>(
      "SELECT id FROM sync_vaults WHERE email_hash = $1 LIMIT 1",
      [eHash],
    );
    if (existing.rows[0]) {
      throw new AppError(409, "email_taken", "该邮箱已注册通行证，请直接切换至登录。");
    }
  }

  const recent = await pool.query<{ created_at: Date }>(
    `SELECT created_at FROM email_otp_codes
     WHERE email_hash = $1 AND created_at > now() - interval '45 seconds'
     ORDER BY created_at DESC LIMIT 1`,
    [eHash],
  );
  if (recent.rows[0]) {
    throw new AppError(429, "otp_cooldown", "验证码发送太频繁，请 45 秒后再试。");
  }

  const code = String(randomInt(100_000, 1_000_000));
  await sendOtpEmail({ to: cleanEmail, code, purpose });

  await pool.query(
    `INSERT INTO email_otp_codes (id, email_hash, code_hash, purpose, expires_at)
     VALUES ($1, $2, $3, $4, now() + interval '10 minutes')`,
    [randomUUID(), eHash, hashSecret(`otp:${cleanEmail}:${code}`), purpose],
  );

  return {
    sent: true,
    cooldownSeconds: 45,
    emailMasked: maskEmail(cleanEmail),
  };
}

export async function registerPassport(
  input: PassportRegisterRequest,
  existingAuth?: DeviceAuth | null,
): Promise<PassportAuthResult> {
  const cleanName = input.username.trim();
  const normalized = normalizeUsername(cleanName);
  const authHash = hashSecret(input.authVerifier.toLowerCase());
  const kdfSalt = input.kdfSalt.toLowerCase();
  const deviceId = randomUUID();
  const deviceToken = randomToken();

  const cleanEmail = input.email ? normalizeEmail(input.email) : null;
  const emailHash = cleanEmail ? hashSecret(`email:${cleanEmail}`) : null;
  const emailMasked = cleanEmail ? maskEmail(cleanEmail) : null;

  return withTransaction(async (client) => {
    const taken = await client.query<{ id: string }>(
      "SELECT id FROM sync_vaults WHERE lower(passport_username) = $1 LIMIT 1",
      [normalized],
    );
    if (taken.rows[0]) {
      throw new AppError(409, "username_taken", "该用户名已被使用，请换一个或直接登录。");
    }

    if (cleanEmail && emailHash) {
      const emailTaken = await client.query<{ id: string }>(
        "SELECT id FROM sync_vaults WHERE email_hash = $1 LIMIT 1",
        [emailHash],
      );
      if (emailTaken.rows[0]) {
        throw new AppError(409, "email_taken", "该邮箱已注册过通行证，请直接登录。");
      }
      const otpRowRes = await client.query<{
        id: string;
        code_hash: string;
        attempts: number;
      }>(
        `SELECT id, code_hash, attempts FROM email_otp_codes
         WHERE email_hash = $1 AND purpose = 'register' AND used_at IS NULL AND expires_at > now()
         ORDER BY created_at DESC LIMIT 1 FOR UPDATE`,
        [emailHash],
      );
      const otpRow = otpRowRes.rows[0];
      if (!otpRow) {
        throw new AppError(401, "invalid_otp", "邮箱验证码无效或已过期，请重新发送。");
      }
      if (otpRow.attempts >= 5) {
        throw new AppError(429, "otp_locked", "验证码输错次数过多，请重新获取。");
      }
      const expectedHash = hashSecret(`otp:${cleanEmail}:${input.otpCode || ""}`);
      if (!safeEqualHex(expectedHash, otpRow.code_hash)) {
        await client.query("UPDATE email_otp_codes SET attempts = attempts + 1 WHERE id = $1", [otpRow.id]);
        throw new AppError(401, "invalid_otp", "邮箱验证码不正确，请核对后再试。");
      }
      await client.query("UPDATE email_otp_codes SET used_at = now() WHERE id = $1", [otpRow.id]);
    }

    if (existingAuth) {
      const lockedVault = await client.query<{
        id: string;
        passport_username: string | null;
      }>(
        "SELECT id, passport_username FROM sync_vaults WHERE id = $1 FOR UPDATE",
        [existingAuth.vaultId],
      );
      const current = lockedVault.rows[0];
      if (!current) {
        throw new AppError(404, "vault_not_found", "同步空间不存在。");
      }
      if (current.passport_username) {
        throw new AppError(409, "passport_already_bound", "当前同步空间已绑定通行证。");
      }
      await client.query(
        `UPDATE sync_vaults
         SET passport_username = $2,
             passport_auth_hash = $3,
             passport_kdf_salt = $4,
             email_hash = COALESCE($5, email_hash),
             email_masked = COALESCE($6, email_masked),
             e2ee_enabled = true,
             updated_at = now()
         WHERE id = $1`,
        [existingAuth.vaultId, cleanName, authHash, kdfSalt, emailHash, emailMasked],
      );
      await client.query(
        "INSERT INTO sync_devices (id, vault_id, name, token_hash) VALUES ($1, $2, $3, $4)",
        [deviceId, existingAuth.vaultId, input.deviceName, hashSecret(deviceToken)],
      );
      return {
        mode: "register",
        vaultId: existingAuth.vaultId,
        deviceId,
        deviceToken,
        username: cleanName,
        kdfSalt,
        e2eeEnabled: true,
        emailMasked,
        shiguangUpdatedAt: null,
      };
    }

    const vaultId = randomUUID();
    const recoveryCode = randomRecoveryCode();
    await client.query(
      `INSERT INTO sync_vaults (
         id, recovery_hash, e2ee_enabled,
         passport_username, passport_auth_hash, passport_kdf_salt,
         email_hash, email_masked
       ) VALUES ($1, $2, true, $3, $4, $5, $6, $7)`,
      [
        vaultId,
        hashSecret(normalizeCode(recoveryCode)),
        cleanName,
        authHash,
        kdfSalt,
        emailHash,
        emailMasked,
      ],
    );
    await client.query(
      "INSERT INTO sync_devices (id, vault_id, name, token_hash) VALUES ($1, $2, $3, $4)",
      [deviceId, vaultId, input.deviceName, hashSecret(deviceToken)],
    );

    return {
      mode: "register",
      vaultId,
      deviceId,
      deviceToken,
      recoveryCode,
      username: cleanName,
      kdfSalt,
      e2eeEnabled: true,
      emailMasked,
      shiguangUpdatedAt: null,
    };
  });
}

function identifierLookup(identifier: string): { norm: string; eHash: string | null } {
  const norm = normalizeUsername(identifier);
  const eHash = norm.includes("@") ? hashSecret(`email:${norm}`) : null;
  return { norm, eHash };
}

export async function getPassportChallenge(
  identifier: string,
): Promise<{ kdfSalt: string; username?: string }> {
  const { norm, eHash } = identifierLookup(identifier);
  const result = await getPool().query<{
    passport_kdf_salt: string | null;
    passport_username: string | null;
  }>(
    eHash
      ? "SELECT passport_kdf_salt, passport_username FROM sync_vaults WHERE lower(passport_username) = $1 OR email_hash = $2 LIMIT 1"
      : "SELECT passport_kdf_salt, passport_username FROM sync_vaults WHERE lower(passport_username) = $1 LIMIT 1",
    eHash ? [norm, eHash] : [norm],
  );
  const row = result.rows[0];
  const kdfSalt = row?.passport_kdf_salt || computeFakePassportSalt(identifier);
  return row?.passport_username
    ? { kdfSalt, username: row.passport_username }
    : { kdfSalt };
}

export async function loginPassport(
  input: PassportLoginRequest,
): Promise<PassportAuthResult> {
  const { norm, eHash } = identifierLookup(input.username);
  const candidateHash = hashSecret(input.authVerifier.toLowerCase());
  const deviceId = randomUUID();
  const deviceToken = randomToken();

  return withTransaction(async (client) => {
    const result = await client.query<{
      id: string;
      passport_username: string | null;
      passport_auth_hash: string | null;
      passport_kdf_salt: string | null;
      email_masked: string | null;
      e2ee_enabled: boolean;
      shiguang_updated_at: Date | null;
    }>(
      eHash
        ? `SELECT id, passport_username, passport_auth_hash, passport_kdf_salt, email_masked, e2ee_enabled, shiguang_updated_at
           FROM sync_vaults
           WHERE lower(passport_username) = $1 OR email_hash = $2
           LIMIT 1`
        : `SELECT id, passport_username, passport_auth_hash, passport_kdf_salt, email_masked, e2ee_enabled, shiguang_updated_at
           FROM sync_vaults
           WHERE lower(passport_username) = $1
           LIMIT 1`,
      eHash ? [norm, eHash] : [norm],
    );
    const row = result.rows[0];
    const matched = safeEqualHex(
      candidateHash,
      row?.passport_auth_hash || DUMMY_AUTH_HASH_HEX,
    );
    if (!row || !row.passport_auth_hash || !matched) {
      throw new AppError(
        401,
        "invalid_passport_credentials",
        "账号或口令不正确，或该通行证尚未创建。",
      );
    }

    await client.query(
      "INSERT INTO sync_devices (id, vault_id, name, token_hash) VALUES ($1, $2, $3, $4)",
      [deviceId, row.id, input.deviceName, hashSecret(deviceToken)],
    );

    return {
      mode: "login",
      vaultId: row.id,
      deviceId,
      deviceToken,
      username: row.passport_username || input.username.trim(),
      kdfSalt: row.passport_kdf_salt || "",
      emailMasked: row.email_masked ?? null,
      e2eeEnabled: Boolean(row.e2ee_enabled),
      shiguangUpdatedAt: row.shiguang_updated_at ? row.shiguang_updated_at.getTime() : null,
    };
  });
}

export async function getPassportProfile(auth: DeviceAuth): Promise<{
  vaultId: string;
  deviceId: string;
  deviceName: string;
  username: string | null;
  emailMasked: string | null;
  e2eeEnabled: boolean;
  shiguangUpdatedAt: number | null;
}> {
  const result = await getPool().query<{
    passport_username: string | null;
    email_masked: string | null;
    e2ee_enabled: boolean;
    shiguang_updated_at: Date | null;
  }>(
    "SELECT passport_username, email_masked, e2ee_enabled, shiguang_updated_at FROM sync_vaults WHERE id = $1 LIMIT 1",
    [auth.vaultId],
  );
  const row = result.rows[0];
  return {
    vaultId: auth.vaultId,
    deviceId: auth.deviceId,
    deviceName: auth.deviceName,
    username: row?.passport_username ?? null,
    emailMasked: row?.email_masked ?? null,
    e2eeEnabled: Boolean(row?.e2ee_enabled),
    shiguangUpdatedAt: row?.shiguang_updated_at ? row.shiguang_updated_at.getTime() : null,
  };
}

export function createDemoSession(): {
  mode: "demo";
  demoToken: string;
  username: string;
  displayName: string;
} {
  return {
    mode: "demo",
    demoToken: createSignedDemoToken(),
    username: "lumina_demo",
    displayName: "评审演示账号",
  };
}

const TOKEN_TIER_CACHE_MAX = 2000;
const tokenTierCache = new Map<string, { valid: boolean; expiresAt: number }>();

export async function verifyPassportTierToken(token: string): Promise<boolean> {
  const clean = String(token || "").trim();
  if (clean.length < 20 || clean.length > 200) return false;
  if (clean.startsWith("lumina_demo_")) {
    return verifySignedDemoToken(clean);
  }
  if (!isDatabaseConfigured()) return false;
  const key = hashSecret(clean);
  const now = Date.now();
  const cached = tokenTierCache.get(key);
  if (cached && cached.expiresAt > now) {
    return cached.valid;
  }
  let valid = false;
  try {
    const res = await getPool().query(
      "SELECT 1 FROM sync_devices WHERE token_hash = $1 AND revoked_at IS NULL LIMIT 1",
      [key],
    );
    valid = Boolean(res.rows[0]);
  } catch {
    return false;
  }
  if (tokenTierCache.size >= TOKEN_TIER_CACHE_MAX) {
    const oldest = tokenTierCache.keys().next().value;
    if (oldest !== undefined) tokenTierCache.delete(oldest);
  }
  tokenTierCache.set(key, { valid, expiresAt: now + (valid ? 60_000 : 15_000) });
  return valid;
}

export async function getShiguangState(auth: DeviceAuth): Promise<{
  ciphertext: string | null;
  updatedAt: number | null;
}> {
  const result = await getPool().query<{
    shiguang_cipher: string | null;
    shiguang_updated_at: Date | null;
  }>(
    "SELECT shiguang_cipher, shiguang_updated_at FROM sync_vaults WHERE id = $1 LIMIT 1",
    [auth.vaultId],
  );
  const row = result.rows[0];
  return {
    ciphertext: row?.shiguang_cipher ?? null,
    updatedAt: row?.shiguang_updated_at ? row.shiguang_updated_at.getTime() : null,
  };
}

export async function saveShiguangState(
  auth: DeviceAuth,
  input: ShiguangStatePutRequest,
): Promise<{ ok: true; updatedAt: number }> {
  if (!isValidShiguangCipher(input.ciphertext)) {
    throw new AppError(
      409,
      "e2ee_required",
      "拾光云端备份必须先在本地完成端到端加密（LUMINA_E2EE_V1:）。",
    );
  }
  const ts = new Date(input.updatedAt ?? Date.now());
  const result = await getPool().query<{ shiguang_updated_at: Date }>(
    `UPDATE sync_vaults
     SET shiguang_cipher = $2,
         shiguang_updated_at = $3,
         updated_at = now()
     WHERE id = $1
     RETURNING shiguang_updated_at`,
    [auth.vaultId, input.ciphertext, ts],
  );
  const updatedAt = result.rows[0]?.shiguang_updated_at?.getTime() ?? ts.getTime();
  return { ok: true, updatedAt };
}

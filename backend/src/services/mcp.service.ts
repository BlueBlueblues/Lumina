import { z } from "zod";
import { getPool } from "../database/connection.js";
import { AppError } from "../lib/errors.js";
import { validateEvidence } from "./evidence-validation.js";
import { authenticate, isEncryptedEnvelope } from "./sync.service.js";
import type { EvidenceMemory } from "../schemas/evidence.schema.js";

export interface McpToolSpec {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
}

export type McpScope = "all" | "30d" | "7d";

export interface VaultMcpPolicy {
  readOnlyEnabled: boolean;
  scope: McpScope;
  excludeDemo: boolean;
}

export interface McpCallOptions {
  headerScope?: string;
  today?: string;
}

export const mcpPolicySchema = z.object({
  readOnlyEnabled: z.boolean(),
  scope: z.enum(["all", "30d", "7d"]),
  excludeDemo: z.boolean(),
});

export const MCP_TOOLS: McpToolSpec[] = [
  {
    name: "lumina_search_memories",
    description:
      "Search a user's synced Lumina memories by keyword and optional date bounds (requires Bearer device token; zero-knowledge E2EE ciphertexts are masked and vault MCP policy is enforced server-side).",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Keywords to search inside diary title/content/supplement." },
        dateFrom: { type: "string", description: "Optional inclusive YYYY-MM-DD start date." },
        dateTo: { type: "string", description: "Optional inclusive YYYY-MM-DD end date." },
        limit: { type: "integer", minimum: 1, maximum: 20, description: "Max returned entries (default 8)." },
      },
      required: ["query"],
    },
  },
  {
    name: "lumina_get_memory",
    description:
      "Fetch a single Lumina memory's original user sources and metadata by memory ID (requires Bearer device token; enforces vault MCP policy).",
    inputSchema: {
      type: "object",
      properties: {
        id: { type: "string", description: "Memory ID in the authenticated vault." },
      },
      required: ["id"],
    },
  },
  {
    name: "lumina_verify_claim",
    description:
      "Stateless deterministic evidence verification: checks whether a quoted substring strictly exists in user sources and passes date/negation/semantic-opposite rules.",
    inputSchema: {
      type: "object",
      properties: {
        claim: { type: "string", description: "The memory clue or claim to verify." },
        memoryDate: { type: "string", description: "Record date in YYYY-MM-DD format." },
        userTexts: {
          type: "array",
          items: { type: "string" },
          description: "Array of original user-authored diary texts/turns.",
        },
        quote: { type: "string", description: "Exact verbatim substring claimed as evidence." },
        status: { type: "string", enum: ["supported", "conflict"], description: "Proposed stance." },
        today: { type: "string", description: "Optional reference date YYYY-MM-DD." },
      },
      required: ["claim", "memoryDate", "userTexts", "quote", "status"],
    },
  },
];

const searchArgsSchema = z.object({
  query: z.string().trim().min(1).max(400),
  dateFrom: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  dateTo: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  limit: z.number().int().min(1).max(20).optional(),
});

const getArgsSchema = z.object({
  id: z.string().trim().min(1).max(128),
});

const verifyArgsSchema = z.object({
  claim: z.string().trim().min(1).max(500),
  memoryDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  userTexts: z.array(z.string().max(10_000)).min(1).max(20),
  quote: z.string().max(1_000),
  status: z.enum(["supported", "conflict"]),
  today: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
});

interface VaultPolicyRow {
  e2ee_enabled?: boolean;
  mcp_readonly_enabled?: boolean | null;
  mcp_scope?: string | null;
  mcp_exclude_demo?: boolean | null;
}

interface VaultMemoryDbRow extends VaultPolicyRow {
  id: string;
  title: string;
  content: string;
  record_date: string | null;
  supplement: string | null;
  original: { note?: string; extra?: string; chat?: string[] } | null;
  has_photo: boolean;
}

const SCOPE_RANK: Record<McpScope, number> = { "7d": 1, "30d": 2, all: 3 };

function normalizeScope(raw: string | null | undefined, fallback: McpScope = "30d"): McpScope {
  return raw === "all" || raw === "30d" || raw === "7d" ? raw : fallback;
}

function resolveEffectiveScope(persisted: McpScope, headerScope?: string): McpScope {
  const candidate = normalizeScope(headerScope?.trim().toLowerCase(), persisted);
  // Header may only narrow permissions, never widen beyond persisted vault scope.
  return SCOPE_RANK[candidate] < SCOPE_RANK[persisted] ? candidate : persisted;
}

export function policyCutoffDate(scope: McpScope, todayIso?: string): string | null {
  if (scope === "all") return null;
  const days = scope === "7d" ? 7 : 30;
  const base = todayIso && /^\d{4}-\d{2}-\d{2}$/.test(todayIso)
    ? new Date(`${todayIso}T00:00:00Z`)
    : new Date();
  const cutoff = new Date(base.getTime() - days * 86_400_000);
  return cutoff.toISOString().slice(0, 10);
}

export function isDemoMemoryId(id: string): boolean {
  return /^(?:demo|sample)[_-]/i.test(id);
}

function extractVaultPolicy(row: VaultPolicyRow | undefined, legacyMockFallback: McpScope = "all"): VaultMcpPolicy {
  return {
    readOnlyEnabled: row?.mcp_readonly_enabled !== false,
    scope: normalizeScope(row?.mcp_scope, row?.mcp_scope === undefined ? legacyMockFallback : "30d"),
    excludeDemo: row?.mcp_exclude_demo !== false,
  };
}

export async function getVaultMcpPolicy(token: string): Promise<VaultMcpPolicy> {
  const auth = await authenticate(token);
  const res = await getPool().query<VaultPolicyRow>(
    `SELECT mcp_readonly_enabled, mcp_scope, mcp_exclude_demo
     FROM sync_vaults
     WHERE id = $1`,
    [auth.vaultId],
  );
  return extractVaultPolicy(res.rows[0], "30d");
}

export async function updateVaultMcpPolicy(token: string, rawPolicy: unknown): Promise<VaultMcpPolicy> {
  const auth = await authenticate(token);
  const policy = mcpPolicySchema.parse(rawPolicy);
  const res = await getPool().query<VaultPolicyRow>(
    `UPDATE sync_vaults
     SET mcp_readonly_enabled = $2,
         mcp_scope = $3,
         mcp_exclude_demo = $4,
         updated_at = now()
     WHERE id = $1
     RETURNING mcp_readonly_enabled, mcp_scope, mcp_exclude_demo`,
    [auth.vaultId, policy.readOnlyEnabled, policy.scope, policy.excludeDemo],
  );
  if (!res.rows[0]) {
    throw new AppError(404, "vault_not_found", "Sync vault not found.");
  }
  return extractVaultPolicy(res.rows[0], "30d");
}

export async function runSearchMemoriesTool(token: string, rawArgs: unknown, options: McpCallOptions = {}) {
  const args = searchArgsSchema.parse(rawArgs);
  const auth = await authenticate(token);
  const pool = getPool();

  const vaultRes = await pool.query<VaultPolicyRow>(
    `SELECT e2ee_enabled, mcp_readonly_enabled, mcp_scope, mcp_exclude_demo
     FROM sync_vaults
     WHERE id = $1`,
    [auth.vaultId],
  );
  const policy = extractVaultPolicy(vaultRes.rows[0]);
  if (!policy.readOnlyEnabled) {
    throw new AppError(403, "mcp_access_disabled", "Vault owner has disabled external MCP read-only access.");
  }

  const effectiveScope = resolveEffectiveScope(policy.scope, options.headerScope);
  const dateFloor = policyCutoffDate(effectiveScope, options.today);

  const rowsRes = await pool.query<VaultMemoryDbRow>(
    `SELECT id, title, content, record_date, supplement, original, has_photo
     FROM memories
     WHERE vault_id = $1 AND deleted_at IS NULL
     ORDER BY COALESCE(record_date, '') DESC, updated_at DESC
     LIMIT 300`,
    [auth.vaultId],
  );

  const e2eeCount = rowsRes.rows.filter((r) => isEncryptedEnvelope(r)).length;
  if (vaultRes.rows[0]?.e2ee_enabled || e2eeCount > 0) {
    return {
      e2eeProtected: true,
      encryptedRecords: e2eeCount || rowsRes.rows.length,
      matches: [],
      appliedPolicy: { ...policy, scope: effectiveScope, dateFloor },
      note: "This vault has zero-knowledge E2EE enabled. Plaintext diaries are unreadable server-side; search in the unlocked browser workspace.",
    };
  }

  const tokens = args.query
    .toLowerCase()
    .split(/[\s,，。！？、;；]+/)
    .filter(Boolean);
  const limit = args.limit ?? 8;
  const effectiveFrom = [args.dateFrom, dateFloor].filter((v): v is string => Boolean(v)).sort().pop() ?? null;

  const matches = rowsRes.rows
    .filter((row) => {
      if (policy.excludeDemo && isDemoMemoryId(row.id)) return false;
      if (effectiveFrom && (!row.record_date || row.record_date < effectiveFrom)) return false;
      if (args.dateTo && (!row.record_date || row.record_date > args.dateTo)) return false;
      const haystack = [
        row.title,
        row.original?.note ?? "",
        row.original?.extra ?? "",
        ...(row.original?.chat ?? []),
        row.supplement ?? "",
        row.content,
      ]
        .join("\n")
        .toLowerCase();
      return tokens.some((tok) => haystack.includes(tok));
    })
    .slice(0, limit)
    .map((row) => ({
      id: row.id,
      date: row.record_date,
      title: row.title,
      hasPhoto: row.has_photo,
      snippet: (row.original?.note || row.content).slice(0, 240),
    }));

  return {
    e2eeProtected: false,
    totalScanned: rowsRes.rows.length,
    appliedPolicy: { ...policy, scope: effectiveScope, dateFloor },
    matches,
  };
}

export async function runGetMemoryTool(token: string, rawArgs: unknown, options: McpCallOptions = {}) {
  const args = getArgsSchema.parse(rawArgs);
  const auth = await authenticate(token);
  const pool = getPool();

  const res = await pool.query<VaultMemoryDbRow>(
    `SELECT m.id, m.title, m.content, m.record_date, m.supplement, m.original, m.has_photo,
            v.e2ee_enabled, v.mcp_readonly_enabled, v.mcp_scope, v.mcp_exclude_demo
     FROM memories m
     JOIN sync_vaults v ON v.id = m.vault_id
     WHERE m.vault_id = $1 AND m.id = $2 AND m.deleted_at IS NULL`,
    [auth.vaultId, args.id],
  );
  const row = res.rows[0];
  if (!row) throw new AppError(404, "memory_not_found", "Memory not found.");

  const policy = extractVaultPolicy(row);
  if (!policy.readOnlyEnabled) {
    throw new AppError(403, "mcp_access_disabled", "Vault owner has disabled external MCP read-only access.");
  }
  const effectiveScope = resolveEffectiveScope(policy.scope, options.headerScope);
  const dateFloor = policyCutoffDate(effectiveScope, options.today);

  if (isEncryptedEnvelope(row)) {
    return {
      id: row.id,
      date: row.record_date,
      e2eeProtected: true,
      hasPhoto: row.has_photo,
      sources: [],
      appliedPolicy: { ...policy, scope: effectiveScope, dateFloor },
      note: "Zero-knowledge encrypted payload cannot be decrypted on the server.",
    };
  }

  if (policy.excludeDemo && isDemoMemoryId(row.id)) {
    throw new AppError(403, "mcp_demo_excluded", "Vault MCP policy excludes demo or sample records.");
  }
  if (dateFloor && (!row.record_date || row.record_date < dateFloor)) {
    throw new AppError(403, "mcp_scope_restricted", `Vault MCP policy limits reading to records on or after ${dateFloor}.`);
  }

  const sources: { field: string; origin: "user" | "metadata"; text: string }[] = [];
  if (row.record_date) sources.push({ field: "record_date", origin: "metadata", text: row.record_date });
  if (row.original?.note) sources.push({ field: "user_note", origin: "user", text: row.original.note });
  if (row.original?.extra) sources.push({ field: "user_supplement", origin: "user", text: row.original.extra });
  for (const [i, turn] of (row.original?.chat ?? []).entries()) {
    if (turn) sources.push({ field: `user_turn_${i}`, origin: "user", text: turn });
  }
  if (!row.original && row.content) {
    sources.push({ field: "user_note", origin: "user", text: row.content });
  }
  return {
    id: row.id,
    date: row.record_date,
    title: row.title,
    hasPhoto: row.has_photo,
    e2eeProtected: false,
    appliedPolicy: { ...policy, scope: effectiveScope, dateFloor },
    sources,
  };
}

export function runVerifyClaimTool(rawArgs: unknown) {
  const args = verifyArgsSchema.parse(rawArgs);
  const sources: EvidenceMemory["sources"] = [
    { field: "record_date", origin: "metadata", text: args.memoryDate },
    ...args.userTexts.map((text, index) => ({
      field: index === 0 ? "user_note" : `user_turn_${index}`,
      origin: "user" as const,
      text,
    })),
  ];
  const memory: EvidenceMemory = {
    id: "mcp_mem",
    date: args.memoryDate,
    title: "",
    generated: "",
    sources,
  };
  const checked = validateEvidence(
    {
      clues: [{ id: "c1", text: args.claim }],
      comparisons: [
        {
          memoryId: "mcp_mem",
          clueId: "c1",
          status: args.status,
          sources: sources
            .filter((s) => s.origin === "user")
            .map((s) => ({ field: s.field, quote: args.quote })),
        },
      ],
      clarification: null,
    },
    [memory],
    args.today ?? new Date().toISOString().slice(0, 10),
  );
  const comp = checked.comparisons[0];
  return {
    claim: args.claim,
    proposedStatus: args.status,
    verifiedStatus: comp?.status ?? "unknown",
    approvedSources: comp?.sources ?? [],
    rejectedCount: checked.rejected,
  };
}

const WRITE_TOOL_NAME_RE = /delete|remove|drop|write|update|create|mutate|edit|purge|clear|set/i;

export async function callMcpTool(name: string, args: unknown, token?: string, options: McpCallOptions = {}) {
  if (name === "lumina_verify_claim") {
    return runVerifyClaimTool(args);
  }
  if (name !== "lumina_search_memories" && name !== "lumina_get_memory") {
    if (WRITE_TOOL_NAME_RE.test(name)) {
      throw new AppError(
        403,
        "mcp_readonly_violation",
        `Tool '${name}' is forbidden: Lumina MCP exposes read-only tools only.`,
      );
    }
    throw new AppError(404, "unknown_mcp_tool", `Unknown MCP tool: ${name}`);
  }
  if (!token) {
    throw new AppError(401, "missing_device_token", `Tool '${name}' requires Authorization Bearer device token (or LUMINA_MCP_TOKEN).`);
  }
  if (name === "lumina_search_memories") return runSearchMemoriesTool(token, args, options);
  return runGetMemoryTool(token, args, options);
}

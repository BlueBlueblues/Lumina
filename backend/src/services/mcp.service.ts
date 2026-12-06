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

export const MCP_TOOLS: McpToolSpec[] = [
  {
    name: "lumina_search_memories",
    description:
      "Search a user's synced Lumina memories by keyword and optional date bounds (requires Bearer device token; zero-knowledge E2EE ciphertexts are masked).",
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
      "Fetch a single Lumina memory's original user sources and metadata by memory ID (requires Bearer device token).",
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

interface VaultMemoryDbRow {
  id: string;
  title: string;
  content: string;
  record_date: string | null;
  supplement: string | null;
  original: { note?: string; extra?: string; chat?: string[] } | null;
  has_photo: boolean;
}

export async function runSearchMemoriesTool(token: string, rawArgs: unknown) {
  const args = searchArgsSchema.parse(rawArgs);
  const auth = await authenticate(token);
  const pool = getPool();

  const vaultRes = await pool.query<{ e2ee_enabled: boolean }>(
    "SELECT e2ee_enabled FROM sync_vaults WHERE id = $1",
    [auth.vaultId],
  );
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
      note: "This vault has zero-knowledge E2EE enabled. Plaintext diaries are unreadable server-side; search in the unlocked browser workspace.",
    };
  }

  const tokens = args.query
    .toLowerCase()
    .split(/[\s,，。！？、;；]+/)
    .filter(Boolean);
  const limit = args.limit ?? 8;

  const matches = rowsRes.rows
    .filter((row) => {
      if (args.dateFrom && (!row.record_date || row.record_date < args.dateFrom)) return false;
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

  return { e2eeProtected: false, totalScanned: rowsRes.rows.length, matches };
}

export async function runGetMemoryTool(token: string, rawArgs: unknown) {
  const args = getArgsSchema.parse(rawArgs);
  const auth = await authenticate(token);
  const pool = getPool();
  const res = await pool.query<VaultMemoryDbRow>(
    `SELECT id, title, content, record_date, supplement, original, has_photo
     FROM memories
     WHERE vault_id = $1 AND id = $2 AND deleted_at IS NULL`,
    [auth.vaultId, args.id],
  );
  const row = res.rows[0];
  if (!row) throw new AppError(404, "memory_not_found", "Memory not found.");
  if (isEncryptedEnvelope(row)) {
    return {
      id: row.id,
      date: row.record_date,
      e2eeProtected: true,
      hasPhoto: row.has_photo,
      sources: [],
      note: "Zero-knowledge encrypted payload cannot be decrypted on the server.",
    };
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

export async function callMcpTool(name: string, args: unknown, token?: string) {
  if (name === "lumina_verify_claim") {
    return runVerifyClaimTool(args);
  }
  if (!token) {
    throw new AppError(401, "missing_device_token", `Tool '${name}' requires Authorization Bearer device token (or LUMINA_MCP_TOKEN).`);
  }
  if (name === "lumina_search_memories") return runSearchMemoriesTool(token, args);
  if (name === "lumina_get_memory") return runGetMemoryTool(token, args);
  throw new AppError(404, "unknown_mcp_tool", `Unknown MCP tool: ${name}`);
}

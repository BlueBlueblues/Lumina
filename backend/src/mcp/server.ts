import "dotenv/config";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import {
  runGetMemoryTool,
  runSearchMemoriesTool,
  runVerifyClaimTool,
} from "../services/mcp.service.js";

const server = new McpServer({
  name: "lumina-mcp",
  version: "1.2.0",
});

const vaultToken = () => process.env.LUMINA_MCP_TOKEN?.trim() || "";

server.registerTool(
  "lumina_search_memories",
  {
    description:
      "Search synced Lumina memories by keyword/date range (requires LUMINA_MCP_TOKEN; masks zero-knowledge E2EE vaults).",
    inputSchema: {
      query: z.string().min(1),
      dateFrom: z.string().optional(),
      dateTo: z.string().optional(),
      limit: z.number().int().min(1).max(20).optional(),
    },
  },
  async (args) => {
    const token = vaultToken();
    if (!token) {
      return {
        isError: true,
        content: [{ type: "text", text: "Missing LUMINA_MCP_TOKEN environment variable." }],
      };
    }
    const res = await runSearchMemoriesTool(token, args);
    return { content: [{ type: "text", text: JSON.stringify(res, null, 2) }] };
  },
);

server.registerTool(
  "lumina_get_memory",
  {
    description: "Fetch original user sources for a single Lumina memory ID (requires LUMINA_MCP_TOKEN).",
    inputSchema: { id: z.string().min(1) },
  },
  async (args) => {
    const token = vaultToken();
    if (!token) {
      return {
        isError: true,
        content: [{ type: "text", text: "Missing LUMINA_MCP_TOKEN environment variable." }],
      };
    }
    const res = await runGetMemoryTool(token, args);
    return { content: [{ type: "text", text: JSON.stringify(res, null, 2) }] };
  },
);

server.registerTool(
  "lumina_verify_claim",
  {
    description:
      "Stateless deterministic Lumina evidence check: verifies verbatim quote substring, date bounds, negation isolation, and semantic opposites.",
    inputSchema: {
      claim: z.string().min(1),
      memoryDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
      userTexts: z.array(z.string()).min(1),
      quote: z.string(),
      status: z.enum(["supported", "conflict"]),
      today: z.string().optional(),
    },
  },
  async (args) => {
    const res = runVerifyClaimTool(args);
    return { content: [{ type: "text", text: JSON.stringify(res, null, 2) }] };
  },
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((err) => {
  console.error("lumina-mcp fatal:", err);
  process.exit(1);
});

import type { FastifyPluginAsync } from "fastify";
import { z } from "zod";
import { config } from "../config.js";
import { AppError } from "../lib/errors.js";
import { getSharedAiRateLimiter } from "../lib/rate-limit.js";
import {
  MCP_TOOLS,
  callMcpTool,
  getVaultMcpPolicy,
  updateVaultMcpPolicy,
} from "../services/mcp.service.js";

const rpcRequestSchema = z.object({
  jsonrpc: z.literal("2.0").optional(),
  id: z.union([z.string(), z.number(), z.null()]).optional(),
  method: z.string().min(1).max(120),
  params: z.record(z.unknown()).optional(),
});

function bearerToken(header: string | undefined): string | undefined {
  if (!header) return undefined;
  const match = header.match(/^Bearer\s+(.+)$/i);
  return match?.[1]?.trim() || undefined;
}

export const mcpRoutes: FastifyPluginAsync = async (app) => {
  const rateLimit = getSharedAiRateLimiter(config.AI_RATE_LIMIT_PER_MINUTE, config.AI_DAILY_LIMIT);

  app.get("/tools", async () => ({
    protocolVersion: "2024-11-05",
    serverInfo: { name: "lumina-mcp", version: "1.5.0" },
    tools: MCP_TOOLS,
  }));

  app.get("/policy", async (request) => {
    const token = bearerToken(request.headers.authorization);
    if (!token) {
      throw new AppError(401, "missing_device_token", "Authorization Bearer device token is required.");
    }
    return getVaultMcpPolicy(token);
  });

  app.put("/policy", async (request) => {
    const token = bearerToken(request.headers.authorization);
    if (!token) {
      throw new AppError(401, "missing_device_token", "Authorization Bearer device token is required.");
    }
    return updateVaultMcpPolicy(token, request.body);
  });

  app.post("/", { preHandler: rateLimit }, async (request, reply) => {
    const parsed = rpcRequestSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.status(400).send({
        jsonrpc: "2.0",
        id: null,
        error: { code: -32600, message: "Invalid JSON-RPC request." },
      });
    }

    const { id = null, method, params = {} } = parsed.data;
    if (method === "notifications/initialized") {
      return reply.status(202).send();
    }
    if (method === "initialize") {
      return {
        jsonrpc: "2.0",
        id,
        result: {
          protocolVersion: "2024-11-05",
          capabilities: { tools: { listChanged: false } },
          serverInfo: { name: "lumina-mcp", version: "1.5.0" },
        },
      };
    }
    if (method === "tools/list") {
      return {
        jsonrpc: "2.0",
        id,
        result: { tools: MCP_TOOLS },
      };
    }
    if (method === "tools/call") {
      const toolName = typeof params.name === "string" ? params.name : "";
      const token = bearerToken(request.headers.authorization);
      const headerScopeRaw = request.headers["x-lumina-mcp-scope"];
      const headerScope = Array.isArray(headerScopeRaw) ? headerScopeRaw[0] : headerScopeRaw;
      try {
        const result = await callMcpTool(toolName, params.arguments ?? {}, token, { headerScope });
        return {
          jsonrpc: "2.0",
          id,
          result: {
            content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
            structuredContent: result,
          },
        };
      } catch (error) {
        const msg = error instanceof Error ? error.message : "Tool execution failed.";
        const statusCode = error instanceof AppError ? error.statusCode : 400;
        const httpCode = statusCode === 401 || statusCode === 403 || statusCode === 503 ? statusCode : 200;
        return reply.status(httpCode).send({
          jsonrpc: "2.0",
          id,
          result: {
            isError: true,
            content: [{ type: "text", text: msg }],
          },
        });
      }
    }

    return reply.status(400).send({
      jsonrpc: "2.0",
      id,
      error: { code: -32601, message: `Method not found: ${method}` },
    });
  });
};

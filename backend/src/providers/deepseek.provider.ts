import OpenAI from "openai";
import type { ChatCompletionMessageParam, ChatCompletionTool } from "openai/resources/chat/completions";
import { z, type ZodTypeAny } from "zod";
import { config } from "../config.js";
import { AppError, ServiceUnavailableError } from "../lib/errors.js";

export interface TextMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

interface CompletionOptions {
  model?: string;
  temperature?: number;
  maxTokens?: number;
}

export function thinkingOverride(
  baseUrl: string = config.DEEPSEEK_BASE_URL,
  disableThinking: boolean = config.AI_DISABLE_THINKING,
): Record<string, unknown> {
  if (!disableThinking) return {};
  const lower = String(baseUrl || "").toLowerCase();
  if (lower.includes("siliconflow.cn")) {
    return { enable_thinking: false };
  }
  if (lower.includes("bigmodel.cn") || lower.includes("api.deepseek.com") || lower.includes("antdigital.com")) {
    return { thinking: { type: "disabled" } };
  }
  return {};
}

export class DeepSeekProvider {
  private readonly client: OpenAI | null;
  private readonly fallbackClient: OpenAI | null;
  private readonly visionClient: OpenAI | null;
  private readonly visionFallbackClient: OpenAI | null;

  constructor(deps?: {
    client?: OpenAI | null;
    fallbackClient?: OpenAI | null;
    visionClient?: OpenAI | null;
    visionFallbackClient?: OpenAI | null;
  }) {
    this.visionClient =
      deps?.visionClient !== undefined
        ? deps.visionClient
        : config.VISION_API_KEY && config.VISION_BASE_URL
          ? new OpenAI({
              apiKey: config.VISION_API_KEY,
              baseURL: config.VISION_BASE_URL,
              timeout: 45_000,
              maxRetries: 1,
            })
          : null;
    this.visionFallbackClient =
      deps?.visionFallbackClient !== undefined
        ? deps.visionFallbackClient
        : config.VISION_FALLBACK_API_KEY && config.VISION_FALLBACK_BASE_URL
          ? new OpenAI({
              apiKey: config.VISION_FALLBACK_API_KEY,
              baseURL: config.VISION_FALLBACK_BASE_URL,
              timeout: 45_000,
              maxRetries: 1,
            })
          : null;
    this.client =
      deps?.client !== undefined
        ? deps.client
        : config.DEEPSEEK_API_KEY
          ? new OpenAI({
              apiKey: config.DEEPSEEK_API_KEY,
              baseURL: config.DEEPSEEK_BASE_URL,
              timeout: 45_000,
              maxRetries: 1,
            })
          : null;
    this.fallbackClient =
      deps?.fallbackClient !== undefined
        ? deps.fallbackClient
        : config.AI_FALLBACK_API_KEY && config.AI_FALLBACK_BASE_URL
          ? new OpenAI({
              apiKey: config.AI_FALLBACK_API_KEY,
              baseURL: config.AI_FALLBACK_BASE_URL,
              timeout: 45_000,
              maxRetries: 1,
            })
          : null;
  }

  get configured(): boolean {
    return this.client !== null;
  }

  get visionConfigured(): boolean {
    return this.visionClient !== null || this.visionFallbackClient !== null || this.client !== null;
  }

  private requireClient(): OpenAI {
    if (!this.client) {
      throw new ServiceUnavailableError(
        "ai_unavailable",
        "AI provider is not configured on this server.",
      );
    }
    return this.client;
  }

  private async complete(
    messages: ChatCompletionMessageParam[],
    options: CompletionOptions & { json?: boolean; useVision?: boolean },
  ): Promise<string> {
    const useDedicatedVision = Boolean(options.useVision && this.visionClient);
    const client = useDedicatedVision ? (this.visionClient as OpenAI) : this.requireClient();
    const activeBaseUrl =
      useDedicatedVision && config.VISION_BASE_URL ? config.VISION_BASE_URL : config.DEEPSEEK_BASE_URL;
    const retryDelays = [1200, 2600];
    let lastError: unknown = null;
    for (let attempt = 0; attempt <= retryDelays.length; attempt++) {
      try {
        const response = await client.chat.completions.create({
          model: options.model ?? config.DEEPSEEK_CHAT_MODEL,
          messages,
          temperature: options.temperature ?? config.AI_TEMPERATURE,
          ...(options.maxTokens ? { max_tokens: options.maxTokens } : {}),
          ...(options.json ? { response_format: { type: "json_object" as const } } : {}),
          ...thinkingOverride(activeBaseUrl),
        });
        const content = response.choices[0]?.message?.content;
        if (!content?.trim()) {
          throw new Error("AI provider returned an empty response.");
        }
        return content;
      } catch (error) {
        if (error instanceof AppError) throw error;
        lastError = error;
        const status = (error as { status?: number }).status;
        const retryable = status === 429 || status === 502 || status === 503 || status === 504 || !status;
        if (attempt < retryDelays.length && retryable) {
          console.warn(
            `[deepseek] retry ${attempt + 1}/${retryDelays.length} after ${status || (error instanceof Error ? error.message : "error")}`,
          );
          await new Promise((r) => setTimeout(r, retryDelays[attempt]!));
          continue;
        }
      }
    }

    const fbClient = useDedicatedVision ? this.visionFallbackClient : this.fallbackClient;
    const fbBaseUrl = useDedicatedVision
      ? (config.VISION_FALLBACK_BASE_URL ?? config.DEEPSEEK_BASE_URL)
      : (config.AI_FALLBACK_BASE_URL ?? config.DEEPSEEK_BASE_URL);
    const fbModel = useDedicatedVision
      ? (config.VISION_FALLBACK_MODEL ?? "Qwen/Qwen3-VL-8B-Instruct")
      : (config.AI_FALLBACK_MODEL ?? config.DEEPSEEK_CHAT_MODEL);

    if (fbClient) {
      try {
        console.warn(`[deepseek] primary failed, failing over to fallback model ${fbModel}`);
        const response = await fbClient.chat.completions.create({
          model: fbModel,
          messages,
          temperature: options.temperature ?? config.AI_TEMPERATURE,
          ...(options.maxTokens ? { max_tokens: options.maxTokens } : {}),
          ...(options.json ? { response_format: { type: "json_object" as const } } : {}),
          ...thinkingOverride(fbBaseUrl),
        });
        const content = response.choices[0]?.message?.content;
        if (content?.trim()) {
          return content;
        }
      } catch (fbErr) {
        lastError = fbErr;
        console.error("[deepseek] fallback provider also failed:", fbErr instanceof Error ? fbErr.message : fbErr);
      }
    }

    const finalStatus = (lastError as { status?: number } | null)?.status;
    console.error(
      `[deepseek] request failed${finalStatus ? ` (HTTP ${finalStatus})` : ""}:`,
      lastError instanceof Error ? lastError.message : lastError,
    );
    throw new AppError(
      502,
      "ai_provider_error",
      finalStatus === 429
        ? "AI provider rate limit reached. Please try again later."
        : "AI provider request failed.",
    );
  }

  async text(messages: TextMessage[], options: CompletionOptions = {}): Promise<string> {
    const sdkMessages = messages.map((message) => ({
      role: message.role,
      content: message.content,
    })) as ChatCompletionMessageParam[];
    return this.complete(sdkMessages, options);
  }

  async *streamText(messages: TextMessage[], options: CompletionOptions = {}, signal?: AbortSignal) {
    let yieldedAny = false;
    try {
      const stream = await this.requireClient().chat.completions.create(
        {
          model: options.model ?? config.DEEPSEEK_CHAT_MODEL,
          messages: messages as ChatCompletionMessageParam[],
          temperature: options.temperature ?? 0,
          max_tokens: options.maxTokens ?? 500,
          response_format: { type: "json_object" },
          stream: true,
          ...thinkingOverride(config.DEEPSEEK_BASE_URL),
        },
        { signal },
      );
      try {
        for await (const chunk of stream) {
          const text = chunk.choices[0]?.delta?.content;
          if (text) {
            yieldedAny = true;
            yield text;
          }
        }
        return;
      } finally {
        stream.controller.abort();
      }
    } catch (err) {
      if (yieldedAny || signal?.aborted || !this.fallbackClient || !config.AI_FALLBACK_MODEL) {
        throw err;
      }
      console.warn(
        `[deepseek] streamText failing over to fallback ${config.AI_FALLBACK_MODEL}:`,
        err instanceof Error ? err.message : err,
      );
      const fbBase = config.AI_FALLBACK_BASE_URL ?? config.DEEPSEEK_BASE_URL;
      const fbStream = await this.fallbackClient.chat.completions.create(
        {
          model: config.AI_FALLBACK_MODEL,
          messages: messages as ChatCompletionMessageParam[],
          temperature: options.temperature ?? 0,
          max_tokens: options.maxTokens ?? 500,
          response_format: { type: "json_object" },
          stream: true,
          ...thinkingOverride(fbBase),
        },
        { signal },
      );
      try {
        for await (const chunk of fbStream) {
          const text = chunk.choices[0]?.delta?.content;
          if (text) yield text;
        }
      } finally {
        fbStream.controller.abort();
      }
    }
  }

  async toolTurn(messages: ChatCompletionMessageParam[], tools: ChatCompletionTool[], choice: "auto" | "required") {
    const retryDelays = [1200, 2600];
    let lastError: unknown = null;
    for (let attempt = 0; attempt <= retryDelays.length; attempt++) {
      try {
        const result = await this.requireClient().chat.completions.create({
          model: config.DEEPSEEK_CHAT_MODEL,
          messages,
          tools,
          tool_choice: choice,
          temperature: 0,
          max_tokens: 1_500,
          ...thinkingOverride(config.DEEPSEEK_BASE_URL),
        });
        const message = result.choices[0]?.message;
        if (!message) throw new Error("Empty tool response");
        return message;
      } catch (error) {
        if (error instanceof AppError) throw error;
        lastError = error;
        const status = (error as { status?: number }).status;
        const retryable = status === 429 || status === 502 || status === 503 || status === 504 || !status;
        if (attempt < retryDelays.length && retryable) {
          console.warn(
            `[deepseek] toolTurn retry ${attempt + 1}/${retryDelays.length} after ${status || (error instanceof Error ? error.message : "error")}`,
          );
          await new Promise((r) => setTimeout(r, retryDelays[attempt]!));
          continue;
        }
      }
    }

    if (this.fallbackClient && config.AI_FALLBACK_MODEL) {
      try {
        console.warn(`[deepseek] toolTurn failing over to fallback model ${config.AI_FALLBACK_MODEL}`);
        const fbBase = config.AI_FALLBACK_BASE_URL ?? config.DEEPSEEK_BASE_URL;
        const result = await this.fallbackClient.chat.completions.create({
          model: config.AI_FALLBACK_MODEL,
          messages,
          tools,
          tool_choice: choice,
          temperature: 0,
          max_tokens: 1_500,
          ...thinkingOverride(fbBase),
        });
        const message = result.choices[0]?.message;
        if (message) return message;
      } catch (fbErr) {
        lastError = fbErr;
        console.error("[deepseek] fallback toolTurn also failed:", fbErr instanceof Error ? fbErr.message : fbErr);
      }
    }
    console.error("[deepseek] toolTurn failed:", lastError instanceof Error ? lastError.message : lastError);
    throw new AppError(502, "tool_provider_error", "模型工具调用失败，请稍后重试。");
  }

  private async completeFallback(
    messages: ChatCompletionMessageParam[],
    options: CompletionOptions & { json?: boolean; useVision?: boolean },
  ): Promise<string | null> {
    const useDedicatedVision = Boolean(options.useVision && this.visionClient);
    const fbClient = useDedicatedVision ? this.visionFallbackClient : this.fallbackClient;
    if (!fbClient) return null;
    const fbBaseUrl = useDedicatedVision
      ? (config.VISION_FALLBACK_BASE_URL ?? config.DEEPSEEK_BASE_URL)
      : (config.AI_FALLBACK_BASE_URL ?? config.DEEPSEEK_BASE_URL);
    const fbModel = useDedicatedVision
      ? (config.VISION_FALLBACK_MODEL ?? "MiniCPM-V-4.7-35B-A3B")
      : (config.AI_FALLBACK_MODEL ?? config.DEEPSEEK_CHAT_MODEL);
    console.warn(`[deepseek] schema mismatch on primary, failing over to fallback model ${fbModel}`);
    const response = await fbClient.chat.completions.create({
      model: fbModel,
      messages,
      temperature: options.temperature ?? config.AI_TEMPERATURE,
      ...(options.maxTokens ? { max_tokens: options.maxTokens } : {}),
      ...(options.json ? { response_format: { type: "json_object" as const } } : {}),
      ...thinkingOverride(fbBaseUrl),
    });
    const content = response.choices[0]?.message?.content;
    return content?.trim() ? content : null;
  }

  async json<S extends ZodTypeAny>(
    messages: TextMessage[],
    schema: S,
    options: CompletionOptions = {},
  ): Promise<z.infer<S>> {
    const sdkMessages = messages.map((message) => ({
      role: message.role,
      content: message.content,
    })) as ChatCompletionMessageParam[];
    const raw = await this.complete(sdkMessages, { ...options, json: true });
    try {
      return parseJson(raw, schema);
    } catch (err) {
      if (!(err instanceof AppError) || !this.fallbackClient) throw err;
      const fbRaw = await this.completeFallback(sdkMessages, { ...options, json: true });
      if (!fbRaw) throw err;
      return parseJson(fbRaw, schema);
    }
  }

  async visionJson<S extends ZodTypeAny>(
    systemPrompt: string,
    userPrompt: string,
    imageDataUrl: string,
    schema: S,
    options: CompletionOptions = {},
  ): Promise<z.infer<S>> {
    const messages: ChatCompletionMessageParam[] = [
      { role: "system", content: systemPrompt },
      {
        role: "user",
        content: [
          { type: "text", text: userPrompt },
          { type: "image_url", image_url: { url: imageDataUrl } },
        ],
      },
    ];
    const resolvedModel =
      options.model ?? (this.visionClient ? config.VISION_MODEL : config.DEEPSEEK_VISION_MODEL);
    const raw = await this.complete(messages, {
      ...options,
      model: resolvedModel,
      json: true,
      useVision: true,
    });
    try {
      return parseJson(raw, schema);
    } catch (err) {
      if (!(err instanceof AppError) || !this.visionFallbackClient) throw err;
      const fbRaw = await this.completeFallback(messages, { ...options, json: true, useVision: true });
      if (!fbRaw) throw err;
      return parseJson(fbRaw, schema);
    }
  }
}

export function parseJson<S extends ZodTypeAny>(raw: string, schema: S): z.infer<S> {
  const text = raw.trim();
  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fenced?.[1]?.trim() ?? text;

  let parsed: unknown;
  try {
    parsed = JSON.parse(candidate);
  } catch {
    const start = candidate.indexOf("{");
    const end = candidate.lastIndexOf("}");
    if (start < 0 || end <= start) {
      throw invalidResponse();
    }
    try {
      parsed = JSON.parse(candidate.slice(start, end + 1));
    } catch {
      throw invalidResponse();
    }
  }

  const result = schema.safeParse(parsed);
  if (!result.success) {
    console.error("[deepseek] response failed schema validation:", result.error.issues);
    throw invalidResponse();
  }
  return result.data;
}

function invalidResponse(): AppError {
  return new AppError(
    502,
    "ai_invalid_response",
    "AI provider returned an unexpected response.",
  );
}

export const deepSeek = new DeepSeekProvider();

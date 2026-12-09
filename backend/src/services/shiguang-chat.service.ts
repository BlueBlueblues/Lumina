import { z } from "zod";
import { deepSeek, parseJson, type TextMessage } from "../providers/deepseek.provider.js";
import { buildShiguangSystemPrompt } from "../prompts/shiguang-prompt-loader.js";
import {
  shiguangChatResponseSchema,
  type ShiguangChatRequest,
  type ShiguangChatResponse,
} from "../schemas/lumina.schema.js";

const CLINICAL_GUARD = /抑郁症?|焦虑症?|躁郁症?|双相情感障碍|精神分裂|创伤后应激|惊恐障碍|强迫症/g;
const STREAM_TAIL_GUARD = 8;

const JSON_PROTOCOL = `
# 回复格式（输出严格 JSON，不加 markdown 代码块）
{
  "reply": "用「拾光」的口吻回复（通常 2-4 句，温和有人情味，绝不用“本机”“系统”“数据库”“算法”“单人孤证”“检测到”“作为 AI”等词）",
  "state": "calm | care | verified | stop",
  "questions": ["仅在 intent=interview_prep 时给出 3 句适合跟长辈面对面拉家常聊出的温柔追问，其余情况省略"]
}

硬约束补充：
- toolContext 里提供的是可信摘要数据（quotes/anchor 已经过原文核对），只可轻声转述其中确实存在的句子与人名/日期，不可编造任何未出现的话。
- 若 rejectedCount > 0，state 必须为 "stop"，并在 reply 里坦诚轻声说明有说法没在原文找着出处，先没放进去。`;

function buildShiguangMessages(input: ShiguangChatRequest): TextMessage[] {
  const systemPrompt = `${buildShiguangSystemPrompt(input.context)}\n${JSON_PROTOCOL}`;
  const messages: TextMessage[] = [{ role: "system", content: systemPrompt }];

  for (const turn of input.history.slice(-6)) {
    messages.push({ role: turn.role, content: turn.text });
  }

  const userPayload = input.toolContext
    ? { userMessage: input.message, toolContext: input.toolContext }
    : { userMessage: input.message };

  messages.push({
    role: "user",
    content: JSON.stringify(userPayload),
  });
  return messages;
}

function finalizeShiguangResponse(
  raw: z.infer<typeof shiguangChatResponseSchema>,
  rejectedCount: number,
): ShiguangChatResponse {
  const enforcedState: ShiguangChatResponse["state"] = rejectedCount > 0 ? "stop" : raw.state;
  return {
    reply: raw.reply.replace(CLINICAL_GUARD, "低落波动"),
    state: enforcedState,
    ...(raw.questions?.length ? { questions: raw.questions.slice(0, 3) } : {}),
  };
}

export async function chatWithShiguang(
  input: ShiguangChatRequest,
  deps: {
    completeJson?: <S extends z.ZodTypeAny>(
      messages: TextMessage[],
      schema: S,
      options?: { temperature?: number; maxTokens?: number },
    ) => Promise<z.infer<S>>;
  } = {},
): Promise<ShiguangChatResponse> {
  const messages = buildShiguangMessages(input);
  const completeJson = deps.completeJson ?? ((m, s, o) => deepSeek.json(m, s, o));
  let raw: z.infer<typeof shiguangChatResponseSchema>;
  try {
    raw = await completeJson(messages, shiguangChatResponseSchema, {
      temperature: 0.65,
      maxTokens: 800,
    });
  } catch {
    raw = await completeJson(
      [...messages, { role: "user", content: "请仅返回合法 JSON 对象，含 reply 和 state 字段。" }],
      shiguangChatResponseSchema,
      { temperature: 0.45, maxTokens: 800 },
    );
  }

  return finalizeShiguangResponse(raw, input.toolContext?.rejectedCount ?? 0);
}

export type ShiguangStreamEvent =
  | { type: "delta"; text: string }
  | { type: "done"; data: ShiguangChatResponse };

export async function* streamChatWithShiguang(
  input: ShiguangChatRequest,
  signal?: AbortSignal,
  deps: {
    streamText?: (
      messages: TextMessage[],
      options?: { temperature?: number; maxTokens?: number },
      signal?: AbortSignal,
    ) => AsyncIterable<string>;
  } = {},
): AsyncGenerator<ShiguangStreamEvent> {
  const messages = buildShiguangMessages(input);
  const streamText =
    deps.streamText ?? ((m, o, s) => deepSeek.streamText(m, o, s));

  let rawAll = "";
  let inReply = false;
  let replyClosed = false;
  let scanIdx = 0;
  let pending = "";
  let emittedReply = "";

  const flushSafe = (force: boolean): string | null => {
    if (!pending) return null;
    const cleaned = pending.replace(CLINICAL_GUARD, "低落波动");
    if (force) {
      pending = "";
      emittedReply += cleaned;
      return cleaned || null;
    }
    if (cleaned.length <= STREAM_TAIL_GUARD) {
      pending = cleaned;
      return null;
    }
    const cut = cleaned.length - STREAM_TAIL_GUARD;
    const out = cleaned.slice(0, cut);
    pending = cleaned.slice(cut);
    emittedReply += out;
    return out || null;
  };

  for await (const chunk of streamText(messages, { temperature: 0.65, maxTokens: 800 }, signal)) {
    if (signal?.aborted) break;
    rawAll += chunk;

    if (!inReply && !replyClosed) {
      const m = /"reply"\s*:\s*"/.exec(rawAll);
      if (m) {
        inReply = true;
        scanIdx = m.index + m[0].length;
      }
    }

    while (inReply && !replyClosed && scanIdx < rawAll.length) {
      const ch = rawAll[scanIdx]!;
      if (ch === "\\") {
        if (scanIdx + 1 >= rawAll.length) break;
        const esc = rawAll[scanIdx + 1]!;
        if (esc === "u") {
          if (scanIdx + 5 >= rawAll.length) break;
          const code = Number.parseInt(rawAll.slice(scanIdx + 2, scanIdx + 6), 16);
          pending += Number.isFinite(code) ? String.fromCharCode(code) : rawAll.slice(scanIdx, scanIdx + 6);
          scanIdx += 6;
        } else {
          pending +=
            esc === "n" ? "\n" :
            esc === "r" ? "\r" :
            esc === "t" ? "\t" :
            esc;
          scanIdx += 2;
        }
      } else if (ch === '"') {
        replyClosed = true;
        scanIdx += 1;
        break;
      } else {
        pending += ch;
        scanIdx += 1;
      }
    }

    const out = flushSafe(replyClosed);
    if (out) yield { type: "delta", text: out };
  }

  const tailOut = flushSafe(true);
  if (tailOut) yield { type: "delta", text: tailOut };

  let parsed: z.infer<typeof shiguangChatResponseSchema>;
  try {
    parsed = parseJson(rawAll, shiguangChatResponseSchema);
  } catch {
    const cleanFallback = (emittedReply || rawAll.replace(CLINICAL_GUARD, "低落波动")).trim() || "我在这儿听着呢，你慢慢说。";
    parsed = { reply: cleanFallback, state: "calm" };
  }

  const finalized = finalizeShiguangResponse(parsed, input.toolContext?.rejectedCount ?? 0);
  yield { type: "done", data: finalized };
}

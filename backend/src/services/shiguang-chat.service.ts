import { z } from "zod";
import { deepSeek, type TextMessage } from "../providers/deepseek.provider.js";
import { buildShiguangSystemPrompt } from "../prompts/shiguang-prompt-loader.js";
import {
  shiguangChatResponseSchema,
  type ShiguangChatRequest,
  type ShiguangChatResponse,
} from "../schemas/lumina.schema.js";

const CLINICAL_GUARD = /抑郁症?|焦虑症?|躁郁症?|双相情感障碍|精神分裂|创伤后应激|惊恐障碍|强迫症/g;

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

  const rejectedCount = input.toolContext?.rejectedCount ?? 0;
  const enforcedState: ShiguangChatResponse["state"] = rejectedCount > 0 ? "stop" : raw.state;

  return {
    reply: raw.reply.replace(CLINICAL_GUARD, "低落波动"),
    state: enforcedState,
    ...(raw.questions?.length ? { questions: raw.questions.slice(0, 3) } : {}),
  };
}

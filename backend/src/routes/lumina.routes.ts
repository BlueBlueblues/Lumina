import type { FastifyPluginAsync } from "fastify";
import { sentenceSources, streamGroundedText } from "../services/grounded-writing.js";
import { config } from "../config.js";
import { parseWith } from "../lib/parse.js";
import { createRateLimiter, getSharedAiRateLimiter, type RequestWithTier } from "../lib/rate-limit.js";
import {
  luminaInferMoodRequestSchema,
  luminaObserveRequestSchema,
  luminaPhotoQuestionRequestSchema,
  luminaTextIntegrateRequestSchema,
  luminaTextReplyRequestSchema,
  luminaWriteRequestSchema,
  asrTranscribeRequestSchema,
  shiguangChatRequestSchema,
  ttsSpeakRequestSchema,
} from "../schemas/lumina.schema.js";
import { transcribeCloudAudio } from "../services/asr.service.js";
import { synthesizeSpeech } from "../services/tts.service.js";
import { chatWithShiguang, streamChatWithShiguang } from "../services/shiguang-chat.service.js";
import {
  inferLuminaMood,
  integrateLuminaText,
  observeLuminaPhoto,
  questionLuminaPhoto,
  replyLuminaText,
  writeLuminaText,
} from "../services/lumina.service.js";
import {
  postcardExtractRequestSchema,
  postcardGenerateRequestSchema,
} from "../schemas/postcard.schema.js";
import {
  extractPostcardImagery,
  generatePostcardImage,
} from "../services/postcard.service.js";

export const luminaRoutes: FastifyPluginAsync = async (app) => {
  const rateLimit = getSharedAiRateLimiter(config.AI_RATE_LIMIT_PER_MINUTE, config.AI_DAILY_LIMIT, { guestPerMinute: 15, guestDailyPerIp: 80, passportPerMinute: config.AI_RATE_LIMIT_PER_MINUTE });
  const imageRateLimit = createRateLimiter(
    config.IMAGE_RATE_LIMIT_PER_MINUTE,
    config.IMAGE_DAILY_LIMIT,
  );

  app.post("/observe", { preHandler: rateLimit }, async (request) => {
    const input = parseWith(
      luminaObserveRequestSchema,
      request.body,
      "observe request",
    );
    return observeLuminaPhoto(input);
  });

  app.post("/write", { preHandler: rateLimit }, async (request) => {
    const input = parseWith(
      luminaWriteRequestSchema,
      request.body,
      "write request",
    );
    return writeLuminaText(input);
  });

  app.post("/text/reply", { preHandler: rateLimit }, async (request) => {
    const input = parseWith(
      luminaTextReplyRequestSchema,
      request.body,
      "text reply request",
    );
    return replyLuminaText(input);
  });

  app.post("/text/integrate", { preHandler: rateLimit }, async (request) => {
    const input = parseWith(
      luminaTextIntegrateRequestSchema,
      request.body,
      "text integrate request",
    );
    return integrateLuminaText(input);
  });

  app.post("/text/integrate/stream", { preHandler: rateLimit }, async (request, reply) => {
    const input=parseWith(luminaTextIntegrateRequestSchema,request.body,"text integrate request");
    const sources=sentenceSources(input.turns.filter(t=>t.role==="me").map(t=>t.text));
    const controller=new AbortController();
    const abort=()=>controller.abort();
    reply.hijack();
    reply.raw.writeHead(200,{"Content-Type":"text/event-stream; charset=utf-8","Cache-Control":"no-store","X-Accel-Buffering":"no","X-Lumina-Tier":(request as RequestWithTier).luminaTier||"guest"});
    reply.raw.on("close",abort);
    const heartbeat=setInterval(()=>{if(!reply.raw.destroyed)reply.raw.write(": keepalive\n\n");},15_000); heartbeat.unref();
    const send=(event:string,data:unknown)=>{if(!reply.raw.destroyed)reply.raw.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);};
    send("stage",{text:"正在按原句整理…"});
    try { for await(const event of streamGroundedText(sources,controller.signal)) send(event.type,event); }
    catch { if(!controller.signal.aborted)send("error",{message:"这次整理未完成，请重试；原话仍保留。"}); }
    finally { clearInterval(heartbeat);reply.raw.off("close",abort);reply.raw.end(); }
  });

  app.post("/photo/question", { preHandler: rateLimit }, async (request) => {
    const input = parseWith(
      luminaPhotoQuestionRequestSchema,
      request.body,
      "photo question request",
    );
    return questionLuminaPhoto(input);
  });

  app.post("/asr/transcribe", { preHandler: rateLimit }, async (request) => {
    const input = parseWith(asrTranscribeRequestSchema, request.body, "asr transcribe");
    return transcribeCloudAudio(input);
  });

  app.post("/tts/speak", { preHandler: rateLimit }, async (request, reply) => {
    const input = parseWith(ttsSpeakRequestSchema, request.body, "tts speak");
    const out = await synthesizeSpeech(input);
    return reply
      .header("Content-Type", out.contentType)
      .header("Cache-Control", "no-store")
      .header("X-Lumina-Tts-Provider", out.provider)
      .header("X-Lumina-Tts-Model", out.model)
      .send(out.audio);
  });

  app.post("/infer-mood", { preHandler: rateLimit }, async (request) => {
    const input = parseWith(
      luminaInferMoodRequestSchema,
      request.body,
      "infer mood request",
    );
    return inferLuminaMood(input);
  });

  app.post("/postcard/extract", { preHandler: rateLimit }, async (request) => {
    const input = parseWith(
      postcardExtractRequestSchema,
      request.body,
      "postcard extract request",
    );
    return extractPostcardImagery(input);
  });

  app.post("/postcard/generate", { preHandler: imageRateLimit }, async (request) => {
    const input = parseWith(
      postcardGenerateRequestSchema,
      request.body,
      "postcard generate request",
    );
    return generatePostcardImage(input);
  });

  app.post("/shiguang/chat", { preHandler: rateLimit }, async (request) => {
    const input = parseWith(
      shiguangChatRequestSchema,
      request.body,
      "shiguang chat request",
    );
    return chatWithShiguang(input);
  });

  app.post("/shiguang/chat/stream", { preHandler: rateLimit }, async (request, reply) => {
    const input = parseWith(
      shiguangChatRequestSchema,
      request.body,
      "shiguang chat request",
    );
    const controller = new AbortController();
    const abort = () => controller.abort();
    reply.hijack();
    reply.raw.writeHead(200, {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Accel-Buffering": "no",
      "X-Lumina-Tier": (request as RequestWithTier).luminaTier || "guest",
    });
    reply.raw.on("close", abort);
    const heartbeat = setInterval(() => {
      if (!reply.raw.destroyed) reply.raw.write(": keepalive\n\n");
    }, 15_000);
    heartbeat.unref();
    const send = (event: string, data: unknown) => {
      if (!reply.raw.destroyed) {
        reply.raw.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
      }
    };
    try {
      for await (const ev of streamChatWithShiguang(input, controller.signal)) {
        send(ev.type, ev.type === "done" ? ev.data : { text: ev.text });
      }
    } catch {
      if (!controller.signal.aborted) {
        send("error", { message: "这次对话响应未完成，请重试。" });
      }
    } finally {
      clearInterval(heartbeat);
      reply.raw.off("close", abort);
      reply.raw.end();
    }
  });
};

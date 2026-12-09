import type { FastifyPluginAsync, FastifyRequest } from "fastify";
import { AppError } from "../lib/errors.js";
import { parseWith } from "../lib/parse.js";
import { createRateLimiter } from "../lib/rate-limit.js";
import {
  disableRequestSchema,
  pairRequestSchema,
  passportChallengeSchema,
  passportLoginSchema,
  passportRegisterSchema,
  passportSendCodeSchema,
  pullQuerySchema,
  pushRequestSchema,
  resolveRequestSchema,
  shiguangStatePutSchema,
} from "../schemas/sync.schema.js";
import {
  authenticate,
  createDemoSession,
  createVault,
  disableSync,
  getPassportChallenge,
  getPassportProfile,
  getShiguangState,
  issuePairingCode,
  joinVault,
  loginPassport,
  pullChanges,
  pushChanges,
  recoverVault,
  registerPassport,
  resolveConflict,
  saveShiguangState,
  sendPassportOtp,
} from "../services/sync.service.js";

function requireBearer(request: FastifyRequest): string {
  const header = request.headers.authorization;
  if (!header?.startsWith("Bearer ")) {
    throw new AppError(401, "unauthorized", "Device token is required.");
  }
  const token = header.slice("Bearer ".length).trim();
  if (token.length < 20 || token.length > 200) {
    throw new AppError(401, "unauthorized", "Device token is invalid.");
  }
  return token;
}

export const syncRoutes: FastifyPluginAsync = async (app) => {
  const pairingRateLimit = createRateLimiter(30);

  app.addHook("onSend", async (_request, reply, payload) => {
    reply.header("Cache-Control", "no-store");
    return payload;
  });

  app.post("/pair", { preHandler: pairingRateLimit }, async (request) => {
    const input = parseWith(pairRequestSchema, request.body, "pair request");

    switch (input.mode) {
      case "create":
        return createVault(input.deviceName);
      case "join":
        return joinVault(input.code, input.deviceName);
      case "recover":
        return recoverVault(input.recoveryCode, input.deviceName);
      case "new-code": {
        const auth = await authenticate(requireBearer(request));
        return issuePairingCode(auth);
      }
    }
  });

  app.post("/passport/send-code", { preHandler: pairingRateLimit }, async (request) => {
    const input = parseWith(passportSendCodeSchema, request.body, "passport send-code");
    return sendPassportOtp(input.email, input.purpose);
  });

  app.post("/passport/demo-session", { preHandler: pairingRateLimit }, async () =>
    createDemoSession(),
  );

  app.post("/passport/register", { preHandler: pairingRateLimit }, async (request) => {
    const input = parseWith(passportRegisterSchema, request.body, "passport register");
    const existingAuth = request.headers.authorization
      ? await authenticate(requireBearer(request))
      : null;
    return registerPassport(input, existingAuth);
  });

  app.post("/passport/challenge", { preHandler: pairingRateLimit }, async (request) => {
    const input = parseWith(passportChallengeSchema, request.body, "passport challenge");
    return getPassportChallenge(input.username);
  });

  app.post("/passport/login", { preHandler: pairingRateLimit }, async (request) => {
    const input = parseWith(passportLoginSchema, request.body, "passport login");
    return loginPassport(input);
  });

  app.get("/passport/me", async (request) => {
    const auth = await authenticate(requireBearer(request));
    return getPassportProfile(auth);
  });

  app.get("/shiguang-state", async (request) => {
    const auth = await authenticate(requireBearer(request));
    return getShiguangState(auth);
  });

  app.put("/shiguang-state", async (request) => {
    const auth = await authenticate(requireBearer(request));
    const input = parseWith(shiguangStatePutSchema, request.body, "shiguang state");
    return saveShiguangState(auth, input);
  });

  app.post("/push", async (request) => {
    const auth = await authenticate(requireBearer(request));
    const input = parseWith(pushRequestSchema, request.body, "push request");
    return pushChanges(auth, input.changes, Boolean(input.e2eeEnabled));
  });

  app.get("/pull", async (request) => {
    const auth = await authenticate(requireBearer(request));
    const query = parseWith(pullQuerySchema, request.query, "pull query");
    return pullChanges(auth, query.cursor, query.limit);
  });

  app.post("/resolve", async (request) => {
    const auth = await authenticate(requireBearer(request));
    const input = parseWith(resolveRequestSchema, request.body, "resolve request");
    return resolveConflict(auth, input);
  });

  app.post("/disable", async (request) => {
    const auth = await authenticate(requireBearer(request));
    const input = parseWith(disableRequestSchema, request.body, "disable request");
    return disableSync(auth, input);
  });
};

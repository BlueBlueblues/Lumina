import { apiFetch } from "../providers/api-client.js";

export const syncApi = {
  pair(payload, token) {
    return apiFetch("/api/sync/pair", {
      method: "POST",
      body: payload,
      token,
    });
  },

  push(changes, token, options = {}) {
    return apiFetch("/api/sync/push", {
      method: "POST",
      body: {
        changes,
        ...(options?.e2eeEnabled ? { e2eeEnabled: true } : {}),
      },
      token,
    });
  },

  pull(cursor, limit, token) {
    return apiFetch(`/api/sync/pull?cursor=${cursor}&limit=${limit}`, { token });
  },

  resolve(payload, token) {
    return apiFetch("/api/sync/resolve", {
      method: "POST",
      body: payload,
      token,
    });
  },

  disable(payload, token) {
    return apiFetch("/api/sync/disable", {
      method: "POST",
      body: payload,
      token,
    });
  },

  passportSendCode(payload) {
    return apiFetch("/api/sync/passport/send-code", {
      method: "POST",
      body: payload,
    });
  },

  passportDemoSession() {
    return apiFetch("/api/sync/passport/demo-session", {
      method: "POST",
      body: {},
    });
  },

  passportRegister(payload, token) {
    return apiFetch("/api/sync/passport/register", {
      method: "POST",
      body: payload,
      token,
    });
  },

  passportChallenge(payload) {
    return apiFetch("/api/sync/passport/challenge", {
      method: "POST",
      body: payload,
    });
  },

  passportLogin(payload) {
    return apiFetch("/api/sync/passport/login", {
      method: "POST",
      body: payload,
    });
  },

  passportMe(token) {
    return apiFetch("/api/sync/passport/me", { token });
  },

  getShiguangState(token) {
    return apiFetch("/api/sync/shiguang-state", { token });
  },

  putShiguangState(payload, token) {
    return apiFetch("/api/sync/shiguang-state", {
      method: "PUT",
      body: payload,
      token,
    });
  },
};

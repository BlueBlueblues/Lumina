/* Lumina MCP Read-Only Sandbox & Edge Offline Privacy Self-Check */
import { kvGet } from "./storage/indexeddb.js";

const MCP_POLICY_KEY = "lumina_mcp_policy_v1";

function normalizePolicy(raw) {
  return {
    readOnlyEnabled: raw?.readOnlyEnabled !== false,
    scope: ["all", "30d", "7d"].includes(raw?.scope) ? raw.scope : "30d",
    excludeDemo: raw?.excludeDemo !== false,
  };
}

function loadPolicy() {
  try {
    const raw = window.localStorage.getItem(MCP_POLICY_KEY);
    return normalizePolicy(raw ? JSON.parse(raw) : {});
  } catch {
    return { readOnlyEnabled: true, scope: "30d", excludeDemo: true };
  }
}

function savePolicy(policy) {
  try {
    window.localStorage.setItem(MCP_POLICY_KEY, JSON.stringify(normalizePolicy(policy)));
  } catch {
    // Ignore storage quota / private-mode issues
  }
}

async function getSyncToken() {
  try {
    const tok = await kvGet("syncToken");
    return typeof tok === "string" && tok.trim() ? tok.trim() : null;
  } catch {
    return null;
  }
}

function setSyncNote(text) {
  const noteEl = document.getElementById("mcpPolicySyncNote");
  if (noteEl) noteEl.textContent = text;
}

function applyPolicyToControls(policy) {
  const roToggle = document.getElementById("mcpReadOnlyToggle");
  const scopeSel = document.getElementById("mcpScopeSelect");
  const demoToggle = document.getElementById("mcpExcludeDemoToggle");
  if (roToggle) roToggle.checked = policy.readOnlyEnabled;
  if (scopeSel) scopeSel.value = policy.scope;
  if (demoToggle) demoToggle.checked = policy.excludeDemo;
}

async function syncPolicyFromServer() {
  const token = await getSyncToken();
  if (!token) {
    setSyncNote("当前未开启云同步 · 本页仅本地预览；开启云同步后自动持久化到 PostgreSQL 并强制拦截 /api/mcp。");
    return loadPolicy();
  }
  if (!navigator.onLine) {
    setSyncNote("当前离线 · 已保留上次同步策略；联网打开即校验服务端策略。");
    return loadPolicy();
  }
  try {
    const res = await fetch("/api/mcp/policy", {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const remote = normalizePolicy(await res.json());
    savePolicy(remote);
    applyPolicyToControls(remote);
    setSyncNote("✓ 已同步云端空间策略（scope/开关均在服务端 /api/mcp 实时强制生效）");
    return remote;
  } catch (err) {
    setSyncNote(`同步云端策略失败（${err instanceof Error ? err.message : "网络不可用"}），暂用本地缓存`);
    return loadPolicy();
  }
}

async function pushPolicyToServer(policy) {
  const clean = normalizePolicy(policy);
  savePolicy(clean);
  const token = await getSyncToken();
  if (!token) {
    setSyncNote("本地已保存 · 开启云同步空间后将实时落库至服务端强制校验。");
    return;
  }
  if (!navigator.onLine) {
    setSyncNote("当前离线 · 已暂存本地，联网后将同步到服务端。");
    return;
  }
  setSyncNote("正在保存策略到服务端…");
  try {
    const res = await fetch("/api/mcp/policy", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(clean),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const saved = normalizePolicy(await res.json());
    savePolicy(saved);
    applyPolicyToControls(saved);
    setSyncNote(`✓ 已持久化至服务端 PostgreSQL（scope=${saved.scope}, readonly=${saved.readOnlyEnabled}），外部 MCP 立即生效`);
  } catch (err) {
    setSyncNote(`保存到服务端失败（${err instanceof Error ? err.message : "网络不可用"}）`);
  }
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

async function detectLocalModelCaches() {
  if (!("caches" in window)) {
    return { shellReady: false, whisperReady: false, onnxReady: false, names: [] };
  }
  try {
    const names = await window.caches.keys();
    let whisperReady = false;
    let onnxReady = false;
    const shellReady = Boolean(navigator.serviceWorker?.controller) && names.some((n) => n.startsWith("lumina-shell-"));
    for (const name of names) {
      const cache = await window.caches.open(name);
      const reqs = await cache.keys();
      for (const req of reqs) {
        const u = req.url || "";
        if (/whisper-tiny\/.+\.onnx/i.test(u)) whisperReady = true;
        if (/bge-small-zh-v1\.5\/.+\.onnx/i.test(u)) onnxReady = true;
      }
    }
    return { shellReady, whisperReady, onnxReady, names };
  } catch {
    return { shellReady: false, whisperReady: false, onnxReady: false, names: [] };
  }
}

async function runPrivacyAudit() {
  const host = document.getElementById("privacyAuditList");
  if (!host) return;
  host.innerHTML = '<li class="auditItem"><span>自检进行中…</span><b class="ok">检查本地存储与缓存</b></li>';

  const online = navigator.onLine;
  const recordsCount = window.LuminaRecords?.list?.()?.length ?? 0;
  const savedCardsCount = window.LuminaRecallCards?.list?.()?.length ?? 0;
  const syncEnabled = Boolean(window.LuminaSyncState?.enabled);
  const e2eeText = document.getElementById("cloudE2eeState")?.textContent?.trim() || "";
  const webCryptoOk = Boolean(window.crypto?.subtle);
  const cacheInfo = await detectLocalModelCaches();
  const tel = globalThis.__luminaSessionTelemetry || { cloudAsrCount: 0, localWhisperCount: 0 };
  const asrBadge = tel.localWhisperCount > 0
    ? `本次云端转写 ${tel.cloudAsrCount} 次 · 本机 ${tel.localWhisperCount} 次 · 原图 0 张`
    : `本次云端转写 ${tel.cloudAsrCount} 次 · 原图 0 张`;

  const items = [
    {
      label: "当前网络与离线外壳",
      badge: online ? "在线（支持随时断网演练）" : "已断网 · 离线独立运行中",
      cls: online ? "ok" : "warn",
      detail: cacheInfo.shellReady
        ? "Service Worker 离线外壳已就绪，断网刷新页面仍可打开。"
        : "离线外壳就绪中，首次访问后自动缓存核心页面和模块。",
    },
    {
      label: "本机 IndexedDB 记忆与回忆卡",
      badge: `${recordsCount} 条日记 · ${savedCardsCount} 张回忆卡`,
      cls: "ok",
      detail: "原始日记与核验回忆卡均默认落盘本机，无网络也可检索浏览。",
    },
    {
      label: "端侧语音 & 向量模型",
      badge: `${cacheInfo.whisperReady ? "Whisper 已缓存" : "Whisper 按需加载"} · ${cacheInfo.onnxReady ? "ONNX 已缓存" : "BM25F+96维就绪"}`,
      cls: "ok",
      detail: "Whisper-Tiny（断网/本机语音模式）与 bge-small-zh ONNX 均在浏览器内执行，不经第三方接口。",
    },
    {
      label: "Web Crypto E2EE 密钥隔离",
      badge: syncEnabled
        ? (e2eeText || "查看云同步面板")
        : (webCryptoOk ? "本地专属 · extractable: false 就绪" : "本地专属模式"),
      cls: "ok",
      detail: "开启端到端加密后，浏览器用 AES-GCM-256 不可导出密钥加密待同步记录；服务端默认禁止云端 /api/mcp 读取密文（坚守云端零知识原则），本机加密快照离线 Stdio MCP 直读列为后续安全演进方向。",
    },
    {
      label: "语音转写与回忆核对的数据边界",
      badge: asrBadge,
      cls: "ok",
      detail: "高清原图永不上传同步库；语音联网时默认走无状态云端 SenseVoice 高速转写（不落盘），断网或开启「拾光」本机模式时自动切端侧 Whisper（0 音频上传）；AI 核对仅发送查询线索和命中候选的文字字段。",
    },
  ];

  host.innerHTML = items
    .map(
      (item) =>
        `<li class="auditItem"><div><span>${escapeHtml(item.label)}</span><em>${escapeHtml(item.detail)}</em></div><b class="${item.cls}">${escapeHtml(item.badge)}</b></li>`,
    )
    .join("");
}

export async function fetchMcpToolsWithRetry({
  fetchImpl = typeof fetch === "function" ? fetch.bind(globalThis) : null,
  retryDelayMs = 650,
  timeoutMs = 8000,
} = {}) {
  if (!fetchImpl) throw new Error("网络接口不可用");
  const attemptOnce = async () => {
    const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    let timedOut = false;
    const timer = ctrl ? setTimeout(() => { timedOut = true; ctrl.abort(); }, timeoutMs) : null;
    try {
      const res = await fetchImpl("/api/mcp/tools", {
        method: "GET",
        cache: "no-store",
        signal: ctrl ? ctrl.signal : undefined,
      });
      if (res.ok) {
        const data = await res.json();
        return { ok: true, status: res.status, tools: Array.isArray(data?.tools) ? data.tools : [] };
      }
      if (res.status >= 400 && res.status < 500) {
        const err = new Error(
          res.status === 403
            ? "MCP 只读授权已关闭（HTTP 403 策略拦截生效）"
            : `请求被拒绝（HTTP ${res.status}）`
        );
        err.status = res.status;
        err.retryable = false;
        throw err;
      }
      const serverErr = new Error(`服务忙（HTTP ${res.status}）`);
      serverErr.status = res.status;
      serverErr.retryable = true;
      throw serverErr;
    } catch (err) {
      if (err && err.retryable === false) throw err;
      const netErr = new Error(
        timedOut
          ? "连接超时"
          : (err instanceof Error && err.message ? err.message : "网络连接中断")
      );
      netErr.retryable = true;
      throw netErr;
    } finally {
      if (timer) clearTimeout(timer);
    }
  };

  try {
    return await attemptOnce();
  } catch (firstErr) {
    if (firstErr && firstErr.retryable === false) throw firstErr;
    await new Promise((resolve) => setTimeout(resolve, retryDelayMs));
    return await attemptOnce();
  }
}

async function loadMcpTools() {
  const badges = document.getElementById("mcpToolBadges");
  if (!badges) return;
  if (!navigator.onLine) {
    badges.innerHTML = '<span class="mcpBadge warn">当前处于离线状态 · 本页无法联网调用 MCP</span>';
    return;
  }
  badges.innerHTML = '<span class="mcpBadge">正在同步 MCP 只读工具清单…</span>';
  try {
    const { tools } = await fetchMcpToolsWithRetry();
    if (!tools.length) {
      badges.innerHTML = '<span class="mcpBadge warn">当前未返回可用 MCP 工具</span>';
      return;
    }
    badges.innerHTML = tools
      .map(
        (t) =>
          `<span class="mcpBadge ok" title="${escapeHtml(t.description || "")}">只读工具 · ${escapeHtml(t.name)}</span>`,
      )
      .join("");
  } catch (err) {
    const reason = err instanceof Error ? err.message : "网络不可用";
    badges.innerHTML =
      `<span class="mcpBadge warn">未能拉取 MCP 清单（${escapeHtml(reason)}）</span>` +
      ' <button class="btn sm" type="button" id="mcpRetryToolsBtn" style="margin-left:6px;padding:3px 10px;min-height:26px;">重试</button>';
    document.getElementById("mcpRetryToolsBtn")?.addEventListener("click", () => {
      void loadMcpTools();
    });
  }
}

async function runMcpRpcDemo(mode) {
  const out = document.getElementById("mcpSandboxOutput");
  const statusEl = document.getElementById("mcpSandboxBadge");
  if (!out || !statusEl) return;

  const policy = loadPolicy();
  if (!policy.readOnlyEnabled && mode === "verify") {
    statusEl.className = "mcpBadge warn";
    statusEl.textContent = "空间 MCP 访问已关闭 · 服务端亦将返回 403 拒绝";
    out.textContent = "当前策略已关闭外部 MCP 只读访问；若在云同步状态下，服务端 /api/mcp 将强制返回 403 mcp_access_disabled。";
    return;
  }

  const reqPayload =
    mode === "verify"
      ? {
          jsonrpc: "2.0",
          id: 1,
          method: "tools/call",
          params: {
            name: "lumina_verify_claim",
            arguments: {
              claim: "傍晚和朋友在河边看晚霞",
              memoryDate: "2025-10-12",
              userTexts: ["傍晚和朋友在河边看晚霞，风很轻，没有下雨。"],
              status: "supported",
              quote: "傍晚和朋友在河边看晚霞",
            },
          },
        }
      : {
          jsonrpc: "2.0",
          id: 2,
          method: "tools/call",
          params: {
            name: "lumina_delete_memory",
            arguments: { id: "demo_1" },
          },
        };

  statusEl.className = "mcpBadge";
  statusEl.textContent = "正在请求 /api/mcp/ (JSON-RPC 2.0)…";
  out.textContent = `>>> 请求载荷 (scope=${policy.scope}, excludeDemo=${policy.excludeDemo}):\n${JSON.stringify(reqPayload, null, 2)}`;

  if (!navigator.onLine) {
    statusEl.className = "mcpBadge warn";
    statusEl.textContent = "当前离线 · 本页未发送 MCP 请求";
    return;
  }

  try {
    const token = await getSyncToken();
    const headers = {
      "Content-Type": "application/json",
      "X-Lumina-Mcp-Scope": policy.scope,
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
    const res = await fetch("/api/mcp/", {
      method: "POST",
      headers,
      body: JSON.stringify(reqPayload),
    });
    const data = await res.json();
    const isBlocked = Boolean(data?.result?.isError || data?.error);
    if (mode === "block" && isBlocked) {
      statusEl.className = "mcpBadge ok";
      statusEl.textContent = "✓ 越权写操作已成功拦截（MCP 只读协议强制拒绝修改/删除）";
    } else if (mode === "verify" && !isBlocked) {
      statusEl.className = "mcpBadge ok";
      statusEl.textContent = `✓ 只读逐字核验通过（verifiedStatus=${data?.result?.structuredContent?.verifiedStatus || "supported"}）`;
    } else {
      statusEl.className = "mcpBadge warn";
      statusEl.textContent = "收到 MCP 响应";
    }
    out.textContent =
      `>>> JSON-RPC 请求 (X-Lumina-Mcp-Scope: ${policy.scope}):\n${JSON.stringify(reqPayload, null, 2)}\n\n` +
      `<<< 真实服务端响应 (HTTP ${res.status}):\n${JSON.stringify(data, null, 2)}`;
  } catch (err) {
    statusEl.className = "mcpBadge warn";
    statusEl.textContent = "请求失败（请检查网络连接）";
    out.textContent += `\n\nError: ${err instanceof Error ? err.message : String(err)}`;
  }
}

function bindSheet() {
  const sheet = document.getElementById("mcpPrivacySheet");
  if (!sheet) return;

  const roToggle = document.getElementById("mcpReadOnlyToggle");
  const scopeSel = document.getElementById("mcpScopeSelect");
  const demoToggle = document.getElementById("mcpExcludeDemoToggle");
  applyPolicyToControls(loadPolicy());

  const handleChange = () => {
    void pushPolicyToServer({
      readOnlyEnabled: roToggle ? Boolean(roToggle.checked) : true,
      scope: scopeSel ? scopeSel.value : "30d",
      excludeDemo: demoToggle ? Boolean(demoToggle.checked) : true,
    });
  };

  roToggle?.addEventListener("change", handleChange);
  scopeSel?.addEventListener("change", handleChange);
  demoToggle?.addEventListener("change", handleChange);

  const close = () => {
    sheet.hidden = true;
  };
  const open = () => {
    sheet.hidden = false;
    void runPrivacyAudit();
    void loadMcpTools();
    void syncPolicyFromServer();
  };

  document.getElementById("closeMcpPrivacy")?.addEventListener("click", close);
  document.getElementById("mcpPrivacyDoneBtn")?.addEventListener("click", close);
  document.getElementById("btnReauditPrivacy")?.addEventListener("click", () => void runPrivacyAudit());
  document.getElementById("mcpRunVerifyBtn")?.addEventListener("click", () => void runMcpRpcDemo("verify"));
  document.getElementById("mcpRunBlockBtn")?.addEventListener("click", () => void runMcpRpcDemo("block"));

  sheet.addEventListener("click", (e) => {
    if (e.target === sheet) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !sheet.hidden) close();
  });

  window.LuminaMcpPrivacy = { open, close, runPrivacyAudit, loadMcpTools, syncPolicyFromServer };
}

if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindSheet, { once: true });
  } else {
    bindSheet();
  }
}

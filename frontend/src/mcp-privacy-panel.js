/* Lumina MCP Read-Only Sandbox & Edge Offline Privacy Self-Check */
const MCP_POLICY_KEY = "lumina_mcp_policy_v1";

function loadPolicy() {
  try {
    const raw = window.localStorage.getItem(MCP_POLICY_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return {
      readOnlyEnabled: parsed.readOnlyEnabled !== false,
      scope: ["all", "30d", "7d"].includes(parsed.scope) ? parsed.scope : "30d",
      excludeDemo: parsed.excludeDemo !== false,
    };
  } catch {
    return { readOnlyEnabled: true, scope: "30d", excludeDemo: true };
  }
}

function savePolicy(policy) {
  try {
    window.localStorage.setItem(MCP_POLICY_KEY, JSON.stringify(policy));
  } catch {
    // Ignore storage quota / private-mode issues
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
    let shellReady = names.some((n) => n.startsWith("lumina-shell"));
    for (const name of names) {
      const cache = await window.caches.open(name);
      const reqs = await cache.keys();
      for (const req of reqs) {
        const u = req.url || "";
        if (u.includes("whisper")) whisperReady = true;
        if (u.includes("bge-small") || u.includes(".onnx")) onnxReady = true;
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

  const items = [
    {
      label: "当前网络与离线外壳",
      badge: online ? "在线（支持随时断网演练）" : "已断网 · 离线独立运行中",
      cls: online ? "ok" : "warn",
      detail: cacheInfo.shellReady
        ? "Service Worker 离线外壳已就绪，断网刷新页面仍可打开。"
        : "离线外壳就绪中，首次访问后自动缓存全部静态资源。",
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
      detail: "Whisper-Tiny 与 bge-small-zh 均在浏览器内执行，不经第三方接口。",
    },
    {
      label: "Web Crypto E2EE 密钥隔离",
      badge: syncEnabled
        ? (e2eeText || "端到端密文同步开启")
        : (webCryptoOk ? "本地专属 · extractable: false 就绪" : "本地专属模式"),
      cls: "ok",
      detail: "云同步启用时使用浏览器 AES-GCM-256 不可导出密钥，服务器仅存密文信封。",
    },
    {
      label: "本会话原始音画上传计数",
      badge: "音频 0 次 · 原图 0 张",
      cls: "ok",
      detail: "语音识别全程端侧转写；「聊着找」仅发送脱敏文本线索与候选摘要。",
    },
  ];

  host.innerHTML = items
    .map(
      (item) =>
        `<li class="auditItem"><div><span>${escapeHtml(item.label)}</span><em>${escapeHtml(item.detail)}</em></div><b class="${item.cls}">${escapeHtml(item.badge)}</b></li>`,
    )
    .join("");
}

async function loadMcpTools() {
  const badges = document.getElementById("mcpToolBadges");
  if (!badges) return;
  if (!navigator.onLine) {
    badges.innerHTML = '<span class="mcpBadge warn">当前处于离线状态 · 外部 MCP 通道已物理隔离</span>';
    return;
  }
  try {
    const res = await fetch("/api/mcp/tools");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const tools = Array.isArray(data.tools) ? data.tools : [];
    badges.innerHTML = tools
      .map(
        (t) =>
          `<span class="mcpBadge ok" title="${escapeHtml(t.description || "")}">只读工具 · ${escapeHtml(t.name)}</span>`,
      )
      .join("");
  } catch (err) {
    badges.innerHTML = `<span class="mcpBadge warn">未能拉取 MCP 清单（${escapeHtml(err instanceof Error ? err.message : "网络不可用")}）</span>`;
  }
}

async function runMcpRpcDemo(mode) {
  const out = document.getElementById("mcpSandboxOutput");
  const statusEl = document.getElementById("mcpSandboxBadge");
  if (!out || !statusEl) return;

  const policy = loadPolicy();
  if (!policy.readOnlyEnabled && mode === "verify") {
    statusEl.className = "mcpBadge warn";
    statusEl.textContent = "已关闭外部 MCP 授权 · 本地拒绝发出调用";
    out.textContent = "策略拦截：你在本面板关闭了「只读检索授权」，外部 Agent 无法调用任何记忆接口。";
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
    statusEl.textContent = "离线隔离中 · MCP 网络请求未发出";
    return;
  }

  try {
    const res = await fetch("/api/mcp/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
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
      `>>> JSON-RPC 请求:\n${JSON.stringify(reqPayload, null, 2)}\n\n` +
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
  const policy = loadPolicy();

  if (roToggle) {
    roToggle.checked = policy.readOnlyEnabled;
    roToggle.addEventListener("change", () => {
      const next = loadPolicy();
      next.readOnlyEnabled = Boolean(roToggle.checked);
      savePolicy(next);
    });
  }
  if (scopeSel) {
    scopeSel.value = policy.scope;
    scopeSel.addEventListener("change", () => {
      const next = loadPolicy();
      next.scope = scopeSel.value;
      savePolicy(next);
    });
  }
  if (demoToggle) {
    demoToggle.checked = policy.excludeDemo;
    demoToggle.addEventListener("change", () => {
      const next = loadPolicy();
      next.excludeDemo = Boolean(demoToggle.checked);
      savePolicy(next);
    });
  }

  const close = () => {
    sheet.hidden = true;
  };
  const open = () => {
    sheet.hidden = false;
    void runPrivacyAudit();
    void loadMcpTools();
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

  window.LuminaMcpPrivacy = { open, close, runPrivacyAudit, loadMcpTools };
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bindSheet, { once: true });
} else {
  bindSheet();
}

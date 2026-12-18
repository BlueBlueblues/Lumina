import { getDeviceAuthHeader } from "./sync/passport.js";
import { kvDelete, kvGet, kvSet } from "./storage/indexeddb.js";
import { API_BASE } from "./config.js";

const KEY_PREFIX = "postcard:v1:";

function apiUrl(path) {
  const base = String(API_BASE || "").replace(/\/+$/, "");
  return `${base}/api/lumina${path}`;
}

function escapeHtml(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatDateLabel(isoOrDate) {
  const d = isoOrDate ? new Date(isoOrDate) : new Date();
  if (Number.isNaN(d.getTime())) return String(isoOrDate || "").slice(0, 10) || "今日";
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, "0")}.${String(d.getDate()).padStart(2, "0")}`;
}

function noteFromRecord(record) {
  if (!record) return "";
  if (record.kind === "oral" && Array.isArray(record.oralStories) && record.oralStories.length) {
    return record.oralStories
      .map((s) => {
        const parts = [];
        if (s.answers?.whoTook) parts.push(s.answers.whoTook);
        if (s.answers?.whoElse) parts.push(s.answers.whoElse);
        if (s.answers?.vivid) parts.push(s.answers.vivid);
        if (s.note) parts.push(s.note);
        return parts.join("；");
      })
      .filter(Boolean)
      .join("\n");
  }
  const chatMe = Array.isArray(record.chat)
    ? record.chat.filter((t) => t?.role === "me" && t?.text).map((t) => t.text).join("\n")
    : "";
  return (record.note || record.final || chatMe || record.draft || "").trim();
}

function noteFromRecallCard(card) {
  if (!card) return "";
  const list = window.LuminaRecords?.list?.() || [];
  const linked = list.find((r) => r && r.id === card.memoryId);
  if (linked) {
    const recNote = noteFromRecord(linked);
    if (recNote) return recNote;
  }
  const quotes = Array.isArray(card.quotes)
    ? card.quotes.map((q) => q?.quote).filter(Boolean).join("；")
    : "";
  return [quotes, card.resolutionNote, card.query].filter(Boolean).join("；").trim();
}

export async function getSavedPostcard(targetId) {
  if (!targetId) return null;
  const saved = (await kvGet(`${KEY_PREFIX}${targetId}`)) ?? null;
  if (!saved || typeof saved.imageDataUrl !== "string" || !saved.imageDataUrl.trim()) return null;
  return saved;
}

export async function removeSavedPostcard(targetId) {
  if (!targetId) return;
  await kvDelete(`${KEY_PREFIX}${targetId}`);
  window.dispatchEvent(new CustomEvent("lumina:postcard-changed", { detail: { targetId } }));
}

export async function exportPostcardPng(saved) {
  if (!saved?.imageDataUrl) return;
  const img = new Image();
  img.crossOrigin = "anonymous";
  await new Promise((resolve, reject) => {
    img.onload = resolve;
    img.onerror = () => reject(new Error("明信片图片加载失败"));
    img.src = saved.imageDataUrl;
  });

  const w = img.naturalWidth || 1184;
  const h = img.naturalHeight || 880;
  // 3% safe inner crop to eliminate occasional extreme-edge artifacts
  const sx = Math.round(w * 0.03);
  const sy = Math.round(h * 0.03);
  const sw = Math.max(1, Math.round(w * 0.94));
  const sh = Math.max(1, Math.round(h * 0.94));

  const pad = Math.round(sw * 0.045);
  const footerH = Math.max(76, Math.round(sh * 0.11));
  const canvas = document.createElement("canvas");
  canvas.width = sw + pad * 2;
  canvas.height = sh + pad + footerH;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#FAF8F0";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = "rgba(47, 82, 70, 0.16)";
  ctx.lineWidth = 2;
  ctx.strokeRect(10, 10, canvas.width - 20, canvas.height - 20);

  ctx.drawImage(img, sx, sy, sw, sh, pad, pad, sw, sh);

  const footY = pad + sh + Math.round(footerH * 0.56);
  const leftText = `${formatDateLabel(saved.dateLabel || saved.createdAt)} · ${saved.mood_phrase_zh || "光影意象"}`;
  const rightText = "AI 绘制 · 情绪意象";

  ctx.fillStyle = "#2b3d34";
  ctx.font = `500 ${Math.max(18, Math.round(footerH * 0.25))}px "Songti SC", "Noto Serif SC", serif`;
  ctx.textBaseline = "middle";
  ctx.textAlign = "left";
  ctx.fillText(leftText, pad, footY);

  ctx.fillStyle = "#4d6b5f";
  ctx.font = `500 ${Math.max(15, Math.round(footerH * 0.21))}px system-ui, -apple-system, sans-serif`;
  ctx.textAlign = "right";
  ctx.fillText(rightText, pad + sw, footY);

  const stamp = formatDateLabel(saved.dateLabel || saved.createdAt).replace(/\./g, "");
  const link = document.createElement("a");
  link.href = canvas.toDataURL("image/png");
  link.download = `lumina-postcard-${stamp}.png`;
  link.click();
}

let modalRoot = null;
let inviteRoot = null;
let inviteTimer = null;
let activeAbort = null;
let currentState = {
  target: null,
  saved: null,
  extracted: null,
  phase: "idle", // idle | extracting | confirm | generating | preview | error
  busy: false,
  error: "",
};

function abortInFlight() {
  if (activeAbort) {
    try { activeAbort.abort(); } catch {}
    activeAbort = null;
  }
}

function ensureModalDom() {
  if (modalRoot) return modalRoot;
  const el = document.createElement("div");
  el.id = "luminaPostcardModal";
  el.className = "lp-backdrop";
  el.hidden = true;
  el.setAttribute("role", "dialog");
  el.setAttribute("aria-modal", "true");
  el.setAttribute("aria-labelledby", "lpModalTitle");
  el.innerHTML = `<div class="lp-modal" id="lpModalCard"></div>`;
  el.addEventListener("click", (e) => {
    if (e.target === el) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalRoot && !modalRoot.hidden) {
      closeModal();
    }
  });
  document.body.appendChild(el);
  modalRoot = el;
  return el;
}

function closeModal() {
  const wasBusy = Boolean(currentState.busy);
  abortInFlight();
  currentState.busy = false;
  if (wasBusy) {
    currentState.phase = "idle";
    window.LuminaUI?.toast?.("已取消当前明信片生成");
  }
  if (!modalRoot) return;
  modalRoot.hidden = true;
}

function renderModal() {
  const root = ensureModalDom();
  const card = root.querySelector("#lpModalCard");
  const { target, saved, extracted, phase, error, busy } = currentState;
  if (!target) return;

  const privacyNote =
    `<p class="lp-privacy">隐私说明：日记原句与心情仅发给云端对话模型提炼自然与光影意象；` +
    `发给 MiniMax 生图模型的只有下方你确认的纯视觉意象词，日记原句、老照片与录音均不发给生图模型。` +
    `生成的明信片仅存于本机 IndexedDB 衍生存储，不混入回忆检索与核验。</p>`;

  let bodyHtml = "";

  if (phase === "extracting") {
    bodyHtml = `
      <div class="lp-status">正在请对话模型从这段记录提炼 2–4 个抽象自然与光影意象，供你确认…</div>
      <div class="lp-actions">
        <button class="lp-btn" type="button" id="lpBtnCancel">取消并返回</button>
      </div>`;
  } else if (phase === "generating") {
    bodyHtml = `
      <div class="lp-status">正在用 MiniMax 水彩模型绘制 4:3 情绪明信片（约 9–19 秒，随时可取消）…</div>
      <div class="lp-actions">
        <button class="lp-btn" type="button" id="lpBtnCancel">取消并返回</button>
      </div>`;
  } else if (phase === "error") {
    bodyHtml = `
      <div class="lp-status is-error">${escapeHtml(error || "暂时无法完成处理，你的原始日记内容未受影响。")}</div>
      <div class="lp-actions">
        ${saved ? `<button class="lp-btn" type="button" id="lpBackPreview">返回已存明信片</button>` : ""}
        <button class="lp-btn is-primary" type="button" id="lpRetryExtract">重试提炼意象</button>
        <button class="lp-btn" type="button" id="lpBtnCancel">关闭</button>
      </div>`;
  } else if (phase === "preview" && saved) {
    const chips = (saved.imagery_zh || [])
      .map((c) => `<span class="lp-chip">${escapeHtml(c)}</span>`)
      .join("");
    bodyHtml = `
      <div class="lp-card-frame">
        <img src="${saved.imageDataUrl}" alt="情绪意象明信片">
        <div class="lp-card-foot">
          <span>${escapeHtml(formatDateLabel(saved.dateLabel || saved.createdAt))} · ${escapeHtml(saved.mood_phrase_zh || "光影意象")}</span>
          <span class="lp-ai-mark">AI 绘制 · 情绪意象</span>
        </div>
      </div>
      ${chips ? `<div class="lp-chips">${chips}</div>` : ""}
      <div class="lp-actions">
        <button class="lp-btn is-danger" type="button" id="lpDeletePostcard">仅删除明信片</button>
        <button class="lp-btn" type="button" id="lpRegenerate">重新提炼绘制</button>
        <button class="lp-btn is-primary" type="button" id="lpExportPng">导出明信片 (PNG)</button>
      </div>`;
  } else if (phase === "confirm" && extracted) {
    const redacts = Array.isArray(extracted.redacted_items) && extracted.redacted_items.length
      ? `<div class="lp-chips">${extracted.redacted_items.map((x) => `<span class="lp-chip is-redact">已避开隐私词类：${escapeHtml(x)}</span>`).join("")}</div>`
      : `<div class="lp-chips"><span class="lp-chip">未涉及具体人名/地名等细节</span></div>`;

    bodyHtml = `
      ${redacts}
      <div class="lp-field">
        <label for="lpImageryInput">1. 提炼的自然/光影意象词（确认后不会暴露原文人名与琐事）</label>
        <input id="lpImageryInput" class="lp-input" type="text" maxlength="120" value="${escapeHtml((extracted.imagery_zh || []).join("、"))}">
      </div>
      <div class="lp-field">
        <label for="lpMoodPhraseInput">2. 明信片落款氛围短语（导出时印于明信片左下角）</label>
        <input id="lpMoodPhraseInput" class="lp-input" type="text" maxlength="40" value="${escapeHtml(extracted.mood_phrase_zh || "")}">
      </div>
      <div class="lp-field">
        <label>3. 构图风格（五维设计矩阵 Type）</label>
        <div class="lp-type-row">
          <button class="lp-type-btn" type="button" data-p-type="scene" aria-pressed="${extracted.type !== "minimal"}">氛围光影（scene）</button>
          <button class="lp-type-btn" type="button" data-p-type="minimal" aria-pressed="${extracted.type === "minimal"}">极简留白（minimal ≥60%）</button>
        </div>
      </div>
      <details class="lp-details">
        <summary>查看 / 微调将发往 MiniMax 的纯视觉英文参数（不含日记原句）</summary>
        <div class="lp-field" style="margin-top:8px;">
          <label for="lpFocalEnInput">画面主体描述（English visual prompt）</label>
          <textarea id="lpFocalEnInput" class="lp-textarea" maxlength="600">${escapeHtml(extracted.focal_motifs_en || "")}</textarea>
        </div>
        <div class="lp-field" style="margin-bottom:4px;">
          <label for="lpPaletteEnInput">水彩配色（${escapeHtml(extracted.palette_key || "watercolor_warm")}）</label>
          <input id="lpPaletteEnInput" class="lp-input" type="text" maxlength="400" value="${escapeHtml(extracted.palette_en || "")}">
        </div>
      </details>
      <div class="lp-actions">
        ${saved ? `<button class="lp-btn" type="button" id="lpBackPreview">取消重绘</button>` : `<button class="lp-btn" type="button" id="lpBtnCancel">取消</button>`}
        <button class="lp-btn is-primary" type="button" id="lpConfirmGenerate" ${busy ? "disabled" : ""}>确认意象 · 绘制明信片</button>
      </div>`;
  }

  card.innerHTML = `
    <div class="lp-head">
      <div>
        <p class="lp-kicker">${escapeHtml(target.kicker || "衍生情绪资产 · 仅存本机 IndexedDB")}</p>
        <h3 class="lp-title" id="lpModalTitle">${escapeHtml(target.title || "情绪意象明信片")}</h3>
      </div>
      <button class="lp-close" type="button" id="lpBtnCloseTop" aria-label="关闭或取消">×</button>
    </div>
    ${privacyNote}
    ${bodyHtml}
  `;

  card.querySelector("#lpBtnCloseTop")?.addEventListener("click", () => closeModal());
  card.querySelector("#lpBtnCancel")?.addEventListener("click", () => closeModal());
  card.querySelector("#lpRetryExtract")?.addEventListener("click", () => runExtract());
  card.querySelector("#lpRegenerate")?.addEventListener("click", () => runExtract());
  card.querySelector("#lpBackPreview")?.addEventListener("click", () => {
    currentState.phase = "preview";
    renderModal();
  });
  card.querySelector("#lpExportPng")?.addEventListener("click", async (e) => {
    const btn = e.currentTarget;
    btn.disabled = true;
    try {
      await exportPostcardPng(currentState.saved);
      window.LuminaUI?.toast?.("明信片已导出（含 3% 安全裁切与 AI 绘制标识）");
    } catch (err) {
      window.LuminaUI?.toast?.(err?.message || "导出失败");
    } finally {
      btn.disabled = false;
    }
  });
  card.querySelector("#lpDeletePostcard")?.addEventListener("click", async () => {
    await removeSavedPostcard(target.targetId);
    currentState.saved = null;
    window.LuminaUI?.toast?.("已删除本机衍生明信片（原文记录不受影响）");
    closeModal();
  });

  card.querySelectorAll("[data-p-type]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!currentState.extracted) return;
      currentState.extracted.type = btn.getAttribute("data-p-type") === "minimal" ? "minimal" : "scene";
      renderModal();
    });
  });

  card.querySelector("#lpConfirmGenerate")?.addEventListener("click", () => {
    if (!currentState.extracted || currentState.busy) return;
    const imgText = card.querySelector("#lpImageryInput")?.value || "";
    const moodText = card.querySelector("#lpMoodPhraseInput")?.value || "";
    const focalEn = card.querySelector("#lpFocalEnInput")?.value || "";
    const palEn = card.querySelector("#lpPaletteEnInput")?.value || "";
    currentState.extracted.imagery_zh = imgText
      .split(/[、,，\s]+/)
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 6);
    currentState.extracted.mood_phrase_zh = moodText.trim() || currentState.extracted.mood_phrase_zh;
    currentState.extracted.focal_motifs_en = focalEn.trim() || currentState.extracted.focal_motifs_en;
    currentState.extracted.palette_en = palEn.trim() || currentState.extracted.palette_en;
    void runGenerate();
  });
}

async function runExtract() {
  const { target } = currentState;
  if (!target) return;
  if (!navigator.onLine) {
    currentState.phase = "error";
    currentState.error = "当前处于离线状态：生图提炼需要联网访问，你的本机日记与检索仍可正常使用。";
    renderModal();
    return;
  }
  if (!target.note || !target.note.trim()) {
    currentState.phase = "error";
    currentState.error = "这条记录还没有可用于提炼意象的文字描述。";
    renderModal();
    return;
  }

  abortInFlight();
  const ctrl = new AbortController();
  activeAbort = ctrl;
  let timedOut = false;
  const timer = window.setTimeout(() => { timedOut = true; ctrl.abort(); }, 25000);

  currentState.busy = true;
  currentState.phase = "extracting";
  currentState.error = "";
  renderModal();

  try {
    const res = await fetch(apiUrl("/postcard/extract"), {
      method: "POST",
      headers: { "Content-Type": "application/json", ...getDeviceAuthHeader() },
      body: JSON.stringify({ note: target.note, mood: target.mood ?? null }),
      signal: ctrl.signal,
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data?.error?.message || `提炼意象失败（HTTP ${res.status}）`);
    }
    currentState.extracted = data;
    currentState.phase = "confirm";
  } catch (err) {
    if (!timedOut && (ctrl.signal.aborted || err?.name === "AbortError")) return;
    currentState.phase = "error";
    currentState.error = timedOut
      ? "云端意象服务响应超时，你的原始日记未受影响，可重试或先关闭。"
      : (err?.message || "意象提炼暂时不可用。");
  } finally {
    window.clearTimeout(timer);
    if (activeAbort === ctrl) activeAbort = null;
    currentState.busy = false;
    if (modalRoot && !modalRoot.hidden) renderModal();
  }
}

async function runGenerate() {
  const { target, extracted } = currentState;
  if (!target || !extracted) return;
  if (!navigator.onLine) {
    currentState.phase = "error";
    currentState.error = "当前已断网，请恢复联网后再绘制明信片。";
    renderModal();
    return;
  }

  abortInFlight();
  const ctrl = new AbortController();
  activeAbort = ctrl;
  let timedOut = false;
  const timer = window.setTimeout(() => { timedOut = true; ctrl.abort(); }, 38000);

  currentState.busy = true;
  currentState.phase = "generating";
  currentState.error = "";
  renderModal();

  try {
    // Strictly send ONLY confirmed 5D visual parameters (never raw diary text)
    const res = await fetch(apiUrl("/postcard/generate"), {
      method: "POST",
      headers: { "Content-Type": "application/json", ...getDeviceAuthHeader() },
      body: JSON.stringify({
        type: extracted.type === "minimal" ? "minimal" : "scene",
        focal_motifs_en: extracted.focal_motifs_en,
        palette_en: extracted.palette_en,
      }),
      signal: ctrl.signal,
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data?.error?.message || `明信片生成失败（HTTP ${res.status}）`);
    }
    if (typeof data?.imageDataUrl !== "string" || !data.imageDataUrl.trim()) {
      throw new Error("明信片图像传输未完成，请点击重试。");
    }

    const saved = {
      targetId: target.targetId,
      targetType: target.targetType,
      dateLabel: target.dateLabel,
      createdAt: new Date().toISOString(),
      model: data.model,
      elapsedMs: data.elapsedMs,
      type: extracted.type,
      imagery_zh: extracted.imagery_zh,
      focal_motifs_en: extracted.focal_motifs_en,
      palette_key: extracted.palette_key,
      palette_en: extracted.palette_en,
      mood_phrase_zh: extracted.mood_phrase_zh,
      redacted_items: extracted.redacted_items || [],
      imageDataUrl: data.imageDataUrl,
    };
    await kvSet(`${KEY_PREFIX}${target.targetId}`, saved);
    currentState.saved = saved;
    currentState.phase = "preview";
    window.dispatchEvent(
      new CustomEvent("lumina:postcard-changed", { detail: { targetId: target.targetId } }),
    );
  } catch (err) {
    if (!timedOut && (ctrl.signal.aborted || err?.name === "AbortError")) return;
    currentState.phase = "error";
    currentState.error = timedOut
      ? "明信片绘制超时，你的原始日记未受影响，可重试或先关闭。"
      : (err?.message || "明信片绘制失败，请稍后重试。");
  } finally {
    window.clearTimeout(timer);
    if (activeAbort === ctrl) activeAbort = null;
    currentState.busy = false;
    if (modalRoot && !modalRoot.hidden) renderModal();
  }
}

async function openTarget(target) {
  ensureModalDom().hidden = false;
  currentState = {
    target,
    saved: null,
    extracted: null,
    phase: "extracting",
    busy: false,
    error: "",
  };
  const existing = await getSavedPostcard(target.targetId);
  if (existing) {
    currentState.saved = existing;
    currentState.phase = "preview";
    renderModal();
    return;
  }
  await runExtract();
}

export async function openForRecord(record) {
  if (!record?.id) return;
  await openTarget({
    targetId: record.id,
    targetType: "record",
    dateLabel: record.ts,
    kicker: "日记衍生资产 · 仅存本机 IndexedDB",
    title: "情绪意象明信片",
    note: noteFromRecord(record),
    mood: record.mood ?? null,
  });
}

export async function openForRecallCard(card) {
  if (!card?.id) return;
  await openTarget({
    targetId: `card:${card.id}`,
    targetType: "recall_card",
    dateLabel: card.memoryDate || card.createdAt,
    kicker: "回忆卡衍生资产 · 仅存本机 IndexedDB",
    title: `情绪意象明信片 · ${card.memoryTitle || "可核验回忆"}`,
    note: noteFromRecallCard(card),
    mood: null,
  });
}

export async function renderDetailSlot(slotEl, record) {
  if (!slotEl || !record?.id) return;
  const saved = await getSavedPostcard(record.id);
  if (!saved) {
    slotEl.hidden = true;
    slotEl.innerHTML = "";
    return;
  }
  slotEl.hidden = false;
  slotEl.innerHTML = `
    <div class="detailPostcardRow">
      <img class="detailPostcardThumb" src="${saved.imageDataUrl}" alt="本机情绪意象明信片">
      <div class="detailPostcardMeta">
        <strong>${escapeHtml(saved.mood_phrase_zh || "情绪意象明信片")} · AI 绘制</strong>
        <span>${escapeHtml((saved.imagery_zh || []).join(" · "))}</span>
      </div>
      <button class="btn sm" type="button" id="detailSlotOpenPostcard">查看 / 导出</button>
    </div>`;
  slotEl.querySelector("#detailSlotOpenPostcard")?.addEventListener("click", () => {
    void openForRecord(record);
  });
}

let inviteScreen = null;

function hideSaveInvite() {
  clearTimeout(inviteTimer);
  if (inviteRoot) inviteRoot.hidden = true;
}

function showSaveInvite(record) {
  if (!record?.id) return;
  const detailEl = document.getElementById("detail");
  if (detailEl && !detailEl.hidden) return;
  inviteScreen = document.body?.dataset?.screen || null;
  if (!inviteRoot) {
    inviteRoot = document.createElement("div");
    inviteRoot.className = "lp-save-invite";
    inviteRoot.hidden = true;
    document.body.appendChild(inviteRoot);
  }
  inviteRoot.innerHTML = `
    <span>已留存这段记录，要顺手绘一张水彩意象明信片吗？</span>
    <span style="display:flex;gap:6px;flex-shrink:0;">
      <button class="lp-btn is-primary" type="button" id="lpInviteGo" style="padding:5px 12px;font-size:12px;"><svg class="lm-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg> <span>绘一张</span></button>
      <button class="lp-btn" type="button" id="lpInviteClose" style="padding:5px 10px;font-size:12px;">暂不</button>
    </span>`;
  inviteRoot.hidden = false;
  clearTimeout(inviteTimer);
  inviteTimer = setTimeout(() => {
    if (inviteRoot) inviteRoot.hidden = true;
  }, 9000);
  inviteRoot.querySelector("#lpInviteGo")?.addEventListener("click", () => {
    hideSaveInvite();
    const stillExists = (window.LuminaRecords?.list?.() || []).some((r) => r?.id === record.id);
    if (stillExists) void openForRecord(record);
  });
  inviteRoot.querySelector("#lpInviteClose")?.addEventListener("click", () => {
    inviteRoot.hidden = true;
  });
}

window.addEventListener("lumina:passport-changed", hideSaveInvite);
if (typeof MutationObserver === "function" && document.body) {
  new MutationObserver(() => {
    if (inviteRoot && !inviteRoot.hidden && document.body?.dataset?.screen !== inviteScreen) {
      hideSaveInvite();
    }
  }).observe(document.body, { attributes: true, attributeFilter: ["data-screen"] });
}

window.addEventListener("lumina:record-saved", (e) => {
  const rec = e?.detail?.record;
  if (rec) showSaveInvite(rec);
});

window.addEventListener("lumina:postcard-changed", (e) => {
  const targetId = e?.detail?.targetId;
  const slotEl = document.getElementById("detailPostcardSlot");
  if (!slotEl || !targetId) return;
  const record = (window.LuminaRecords?.list?.() || []).find((r) => r?.id === targetId);
  if (record) void renderDetailSlot(slotEl, record);
});

window.LuminaPostcard = {
  openForRecord,
  openForRecallCard,
  getSaved: getSavedPostcard,
  removeSaved: removeSavedPostcard,
  exportPostcardPng,
  renderDetailSlot,
};

import {
  getPassportStatus,
  loginPassportAccount,
  logoutPassportAccount,
  registerPassportAccount,
  syncShiguangWithCloud,
} from "./passport.js";

const STYLE_ID = "lumina-passport-style";
const MODAL_ID = "passportSheet";

function ensureStyles() {
  if (document.getElementById(STYLE_ID)) return;
  const style = document.createElement("style");
  style.id = STYLE_ID;
  style.textContent = `
#${MODAL_ID} {
  position: fixed;
  inset: 0;
  z-index: 1200;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: rgba(16, 24, 38, 0.42);
  backdrop-filter: blur(8px);
}
#${MODAL_ID}[hidden] {
  display: none !important;
}
.pp-card {
  position: relative;
  width: min(440px, 100%);
  border-radius: 22px;
  padding: 24px 24px 22px;
  background: rgba(251, 249, 244, 0.94);
  color: #202826;
  border: 1px solid rgba(31, 77, 62, 0.16);
  box-shadow: 0 24px 60px rgba(15, 23, 36, 0.24);
  backdrop-filter: blur(22px) saturate(140%);
  font-family: inherit;
}
body:has(#koiScene[data-weather="sad"]) .pp-card ,
body[data-mood="sad"] .pp-card {
  background: rgba(18, 28, 48, 0.94);
  color: #ecf2fa;
  border-color: rgba(212, 224, 240, 0.24);
}
.pp-close {
  position: absolute;
  top: 14px;
  right: 16px;
  width: 32px;
  height: 32px;
  border-radius: 999px;
  border: 1px solid rgba(31, 77, 62, 0.16);
  background: rgba(255, 255, 255, 0.7);
  color: #202826;
  font-size: 18px;
  line-height: 1;
  cursor: pointer;
}
body:has(#koiScene[data-weather="sad"]) .pp-close ,
body[data-mood="sad"] .pp-close {
  background: rgba(34, 49, 78, 0.88);
  color: #ecf2fa;
  border-color: rgba(212, 224, 240, 0.28);
}
.pp-head {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 6px;
}
.pp-badge {
  font-size: 11px;
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(31, 77, 62, 0.12);
  color: #1f4d3e;
  font-weight: 600;
}
body:has(#koiScene[data-weather="sad"]) .pp-badge ,
body[data-mood="sad"] .pp-badge {
  background: rgba(229, 184, 105, 0.2);
  color: #f2c97d;
}
.pp-title {
  margin: 0;
  font-size: 19px;
  font-weight: 700;
}
.pp-lead {
  margin: 0 0 14px;
  font-size: 12.5px;
  line-height: 1.55;
  color: #4f5c58;
}
body:has(#koiScene[data-weather="sad"]) .pp-lead ,
body[data-mood="sad"] .pp-lead {
  color: #c2cfe2;
}
.pp-tabs {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px;
  padding: 4px;
  border-radius: 12px;
  background: rgba(31, 77, 62, 0.08);
  margin-bottom: 14px;
}
body:has(#koiScene[data-weather="sad"]) .pp-tabs ,
body[data-mood="sad"] .pp-tabs {
  background: rgba(11, 18, 32, 0.6);
}
.pp-tab {
  border: 0;
  padding: 8px 10px;
  border-radius: 9px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  background: transparent;
  color: #364742;
}
.pp-tab[aria-selected="true"] {
  background: #1f4d3e;
  color: #f7faf8;
}
body:has(#koiScene[data-weather="sad"]) .pp-tab ,
body[data-mood="sad"] .pp-tab {
  color: #c2cfe2;
}
body:has(#koiScene[data-weather="sad"]) .pp-tab[aria-selected="true"] ,
body[data-mood="sad"] .pp-tab[aria-selected="true"] {
  background: #e5b869;
  color: #151e30;
}
.pp-field {
  display: flex;
  flex-direction: column;
  gap: 5px;
  margin-bottom: 12px;
  font-size: 12.5px;
  font-weight: 500;
}
.pp-field input {
  padding: 9px 12px;
  border-radius: 11px;
  border: 1px solid rgba(31, 77, 62, 0.22);
  background: rgba(255, 255, 255, 0.9);
  color: #1c2422;
  font-size: 14px;
  outline: none;
}
.pp-field input:focus {
  border-color: #1f4d3e;
}
body:has(#koiScene[data-weather="sad"]) .pp-field input ,
body[data-mood="sad"] .pp-field input {
  background: rgba(12, 20, 36, 0.85);
  color: #ecf2fa;
  border-color: rgba(212, 224, 240, 0.28);
}
body:has(#koiScene[data-weather="sad"]) .pp-field input::placeholder ,
body[data-mood="sad"] .pp-field input::placeholder {
  color: #8fa1bc;
}
.pp-submit {
  width: 100%;
  padding: 10px 14px;
  border-radius: 12px;
  border: 0;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  background: #1f4d3e;
  color: #f8fbf9;
}
body:has(#koiScene[data-weather="sad"]) .pp-submit ,
body[data-mood="sad"] .pp-submit {
  background: #e5b869;
  color: #151e30;
}
.pp-submit:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}
.pp-error {
  margin-top: 10px;
  font-size: 12.5px;
  color: #b42318;
  min-height: 18px;
}
body:has(#koiScene[data-weather="sad"]) .pp-error ,
body[data-mood="sad"] .pp-error {
  color: #ff9c9c;
}
.pp-note {
  margin-top: 10px;
  padding: 10px 12px;
  border-radius: 12px;
  font-size: 11.5px;
  line-height: 1.5;
  background: rgba(31, 77, 62, 0.06);
  color: #465450;
}
body:has(#koiScene[data-weather="sad"]) .pp-note ,
body[data-mood="sad"] .pp-note {
  background: rgba(28, 42, 69, 0.65);
  color: #c2cfe2;
}
.pp-profile {
  display: grid;
  gap: 8px;
  margin-bottom: 14px;
  padding: 12px 14px;
  border-radius: 14px;
  background: rgba(31, 77, 62, 0.07);
  font-size: 13px;
}
body:has(#koiScene[data-weather="sad"]) .pp-profile ,
body[data-mood="sad"] .pp-profile {
  background: rgba(26, 39, 64, 0.8);
}
.pp-profile-row {
  display: flex;
  justify-content: space-between;
  gap: 10px;
}
.pp-actions {
  display: flex;
  gap: 10px;
}
.pp-btn-sec {
  flex: 1;
  padding: 10px 12px;
  border-radius: 12px;
  border: 1px solid rgba(31, 77, 62, 0.25);
  background: transparent;
  color: inherit;
  font-size: 13.5px;
  font-weight: 600;
  cursor: pointer;
}
body:has(#koiScene[data-weather="sad"]) .pp-btn-sec ,
body[data-mood="sad"] .pp-btn-sec {
  border-color: rgba(212, 224, 240, 0.3);
}
`;
  document.head.append(style);
}

function buildModal() {
  ensureStyles();
  let modal = document.getElementById(MODAL_ID);
  if (modal) return modal;

  modal = document.createElement("div");
  modal.id = MODAL_ID;
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-labelledby", "passportTitle");
  modal.hidden = true;
  modal.innerHTML = `
  <div class="pp-card">
    <button class="pp-close" type="button" aria-label="关闭">×</button>
    <div class="pp-head">
      <h2 class="pp-title" id="passportTitle">光影通行证</h2>
      <span class="pp-badge">E2EE 零知识</span>
    </div>
    <p class="pp-lead">免手机免邮箱，仅凭用户名与独立口令即可在多台设备间端到端加密同步日记与拾光记忆。</p>
    <div id="ppAuthView">
      <div class="pp-tabs" role="tablist">
        <button class="pp-tab" type="button" data-pp-tab="login" aria-selected="true">登录通行证</button>
        <button class="pp-tab" type="button" data-pp-tab="register" aria-selected="false">创建通行证</button>
      </div>
      <form id="ppForm">
        <label class="pp-field">
          <span>用户名（2–32 位中英文、数字或下划线）</span>
          <input id="ppUserInput" type="text" autocomplete="username" placeholder="例如：阿鹏 或 lumina_user" required />
        </label>
        <label class="pp-field">
          <span>独立加密口令（本地派生密钥，不会上传原文）</span>
          <input id="ppPassInput" type="password" autocomplete="current-password" placeholder="至少 8 位口令" required />
        </label>
        <label class="pp-field" id="ppConfirmWrap" hidden>
          <span>确认口令</span>
          <input id="ppConfirmInput" type="password" autocomplete="new-password" placeholder="再输入一次口令" />
        </label>
        <button class="pp-submit" id="ppSubmitBtn" type="submit">登录并开启加密同步</button>
        <div class="pp-error" id="ppErr" role="alert"></div>
      </form>
      <div class="pp-note">安全约定：浏览器本地通过 PBKDF2-SHA256（31 万轮）独立派生身份验证摘要与 AES-256-GCM 密钥；服务端只存储密文，忘记口令将无法解密旧数据。</div>
    </div>
    <div id="ppSignedView" hidden>
      <div class="pp-profile">
        <div class="pp-profile-row"><span>当前账号</span><strong id="ppSignedName">@—</strong></div>
        <div class="pp-profile-row"><span>加密状态</span><strong>AES-256-GCM 已锁定密钥</strong></div>
        <div class="pp-profile-row"><span>拾光漫游</span><span id="ppLastSync">尚未同步</span></div>
      </div>
      <div class="pp-actions">
        <button class="pp-submit" id="ppSyncAllBtn" type="button" style="flex:1.2;">立即云端同步</button>
        <button class="pp-btn-sec" id="ppLogoutBtn" type="button">退出本机登录</button>
      </div>
      <div class="pp-error" id="ppSignedErr" role="alert"></div>
      <div class="pp-note">退出仅清理本机云凭证，已保存的本地日记与拾光聊天记录仍完整保留在浏览器。</div>
    </div>
  </div>`;
  document.body.append(modal);

  let mode = "login";
  const closeBtn = modal.querySelector(".pp-close");
  const authView = modal.querySelector("#ppAuthView");
  const signedView = modal.querySelector("#ppSignedView");
  const tabs = [...modal.querySelectorAll("[data-pp-tab]")];
  const confirmWrap = modal.querySelector("#ppConfirmWrap");
  const confirmInput = modal.querySelector("#ppConfirmInput");
  const userInput = modal.querySelector("#ppUserInput");
  const passInput = modal.querySelector("#ppPassInput");
  const submitBtn = modal.querySelector("#ppSubmitBtn");
  const errEl = modal.querySelector("#ppErr");
  const signedErrEl = modal.querySelector("#ppSignedErr");
  const form = modal.querySelector("#ppForm");

  function setMode(next) {
    mode = next === "register" ? "register" : "login";
    tabs.forEach((btn) =>
      btn.setAttribute("aria-selected", String(btn.dataset.ppTab === mode)),
    );
    confirmWrap.hidden = mode !== "register";
    confirmInput.required = mode === "register";
    submitBtn.textContent =
      mode === "register" ? "创建通行证并加密上云" : "登录并恢复加密数据";
    errEl.textContent = "";
  }

  async function refreshModal() {
    const st = await getPassportStatus();
    if (st.signedIn) {
      authView.hidden = true;
      signedView.hidden = false;
      modal.querySelector("#ppSignedName").textContent = `@${st.username}`;
      modal.querySelector("#ppLastSync").textContent = st.lastSync
        ? new Date(st.lastSync).toLocaleString()
        : "已连接 · 就绪";
      signedErrEl.textContent = "";
    } else {
      authView.hidden = false;
      signedView.hidden = true;
      errEl.textContent = "";
    }
    const menuState = document.getElementById("menuPassportState");
    if (menuState) {
      menuState.textContent = st.signedIn ? `@${st.username}` : "未登录";
      menuState.classList.toggle("on", st.signedIn);
    }
  }

  tabs.forEach((btn) =>
    btn.addEventListener("click", () => setMode(btn.dataset.ppTab)),
  );
  closeBtn.addEventListener("click", () => {
    modal.hidden = true;
  });
  modal.addEventListener("click", (ev) => {
    if (ev.target === modal) modal.hidden = true;
  });
  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape" && !modal.hidden) modal.hidden = true;
  });

  form.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    errEl.textContent = "";
    const username = userInput.value.trim();
    const passphrase = passInput.value;
    if (mode === "register" && passphrase !== confirmInput.value) {
      errEl.textContent = "两次输入的口令不一致，请检查。";
      return;
    }
    submitBtn.disabled = true;
    submitBtn.textContent = "正在派生零知识密钥并验证…";
    try {
      if (mode === "register") {
        await registerPassportAccount({ username, passphrase });
        window.LuminaUI?.toast?.(`欢迎你，@${username} · 通行证已创建并开启 E2EE`);
      } else {
        await loginPassportAccount({ username, passphrase });
        window.LuminaUI?.toast?.(`已登录 @${username}，正在加密同步`);
      }
      passInput.value = "";
      confirmInput.value = "";
      await refreshModal();
      modal.hidden = true;
    } catch (err) {
      errEl.textContent = err?.message || "操作失败，请稍后重试。";
    } finally {
      submitBtn.disabled = false;
      setMode(mode);
    }
  });

  modal.querySelector("#ppSyncAllBtn")?.addEventListener("click", async () => {
    const btn = modal.querySelector("#ppSyncAllBtn");
    btn.disabled = true;
    btn.textContent = "同步中…";
    signedErrEl.textContent = "";
    try {
      await window.LuminaCloud?.syncNow?.();
      await syncShiguangWithCloud();
      await refreshModal();
      window.LuminaUI?.toast?.("日记与拾光记忆已端到端加密同步");
    } catch (err) {
      signedErrEl.textContent = err?.message || "同步失败";
    } finally {
      btn.disabled = false;
      btn.textContent = "立即云端同步";
    }
  });

  modal.querySelector("#ppLogoutBtn")?.addEventListener("click", async () => {
    signedErrEl.textContent = "";
    try {
      await logoutPassportAccount();
      await refreshModal();
      window.LuminaUI?.toast?.("已退出通行证，本机数据仍完整保留");
    } catch (err) {
      signedErrEl.textContent = err?.message || "退出失败";
    }
  });

  modal._refreshModal = refreshModal;
  modal._setMode = setMode;
  return modal;
}

export async function openPassportModal(initialMode = "login") {
  const modal = buildModal();
  if (typeof modal._setMode === "function") modal._setMode(initialMode);
  await modal._refreshModal?.();
  modal.hidden = false;
}

function wireTriggers() {
  buildModal()._refreshModal?.().catch(() => {});

  document.addEventListener(
    "click",
    (ev) => {
      const target = ev.target?.closest?.("[data-act='passport'], #cloudOpenPassport");
      if (!target) return;
      ev.preventDefault();
      ev.stopPropagation();
      const menu = document.getElementById("menu");
      const backdrop = document.getElementById("menuBackdrop");
      if (menu) menu.hidden = true;
      if (backdrop) backdrop.hidden = true;
      const cloudSheet = document.getElementById("cloudSheet");
      if (cloudSheet && target.id === "cloudOpenPassport") cloudSheet.hidden = true;
      void openPassportModal("login");
    },
    true,
  );

  window.addEventListener("lumina:passport-changed", () => {
    const modal = document.getElementById(MODAL_ID);
    void modal?._refreshModal?.();
  });

  window.LuminaPassport = {
    open: openPassportModal,
    getStatus: getPassportStatus,
    syncNow: syncShiguangWithCloud,
    register: registerPassportAccount,
    login: loginPassportAccount,
    logout: logoutPassportAccount,
  };
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", wireTriggers, { once: true });
} else {
  wireTriggers();
}

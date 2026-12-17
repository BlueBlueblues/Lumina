import {
  enterGuestEphemeralMode,
  getEntryMode,
  getPassportStatus,
  loginPassportAccount,
  logoutPassportAccount,
  registerPassportAccount,
  sendPassportEmailCode,
  startDemoAccountSession,
  syncShiguangWithCloud,
} from "./passport.js";

const STYLE_ID = "lumina-passport-style";
const MODAL_ID = "passportSheet";
const GATE_ID = "authGate";
const PILL_ID = "guestModePill";

const EYE_OPEN_SVG = `<svg class="lm-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/></svg>`;
const EYE_OFF_SVG = `<svg class="lm-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/></svg>`;
const SPARKLE_SVG = `<svg class="lm-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/></svg>`;
const COMPASS_SVG = `<svg class="lm-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`;

function isSadTheme() {
  const weather = document.getElementById("koiScene")?.getAttribute("data-weather");
  return weather === "sad" || document.body?.dataset?.mood === "sad";
}

function syncSadAttr(el) {
  if (!el) return;
  el.setAttribute("data-weather", isSadTheme() ? "sad" : document.getElementById("koiScene")?.getAttribute("data-weather") || "calm");
}

function ensureStyles() {
  if (document.getElementById(STYLE_ID)) return;
  const style = document.createElement("style");
  style.id = STYLE_ID;
  style.textContent = `
body.ag-gate-open #screen-home,
body.ag-gate-open #screen-record,
body.ag-gate-open #screen-review,
body.ag-gate-open #screen-archive,
body.ag-gate-open .shiguang,
body.ag-gate-open .lumina-poolside-capsule {
  opacity: 0 !important;
  pointer-events: none !important;
  transition: opacity 0.24s ease;
}

#${GATE_ID},
#${MODAL_ID} {
  position: fixed;
  inset: 0;
  z-index: 1200;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  font-family: var(--sans, "HarmonyOS Sans SC", "PingFang SC", sans-serif);
}
#${GATE_ID} {
  z-index: 1120;
  background: radial-gradient(circle at 50% 42%, rgba(255, 252, 244, 0.14), rgba(14, 28, 34, 0.26));
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
}
#${MODAL_ID} {
  background: rgba(14, 24, 34, 0.44);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}
#${GATE_ID}[hidden],
#${MODAL_ID}[hidden] {
  display: none !important;
}

.ag-mood-corner {
  position: fixed;
  top: max(18px, env(safe-area-inset-top));
  right: max(20px, env(safe-area-inset-right));
  display: inline-flex;
  gap: 6px;
  padding: 4px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.78);
  background: linear-gradient(160deg, rgba(255, 253, 248, 0.72), rgba(242, 246, 242, 0.54));
  backdrop-filter: blur(16px) saturate(185%);
  -webkit-backdrop-filter: blur(16px) saturate(185%);
  box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.92), 0 8px 24px rgba(10, 24, 30, 0.12);
}
#${GATE_ID}[data-weather="sad"] .ag-mood-corner {
  background: linear-gradient(160deg, rgba(18, 34, 48, 0.76), rgba(10, 20, 30, 0.64));
  border-color: rgba(176, 210, 234, 0.28);
}
.ag-mood-btn {
  border: 0;
  border-radius: 999px;
  padding: 5px 11px;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  background: transparent;
  color: #31433e;
  transition: background 0.2s ease, color 0.2s ease;
}
.ag-mood-btn[aria-pressed="true"] {
  background: linear-gradient(155deg, rgba(24, 56, 64, 0.84), rgba(13, 33, 41, 0.76));
  color: #fcfaf4;
  box-shadow: inset 0 1px 1px rgba(255, 253, 246, 0.55);
}
#${GATE_ID}[data-weather="sad"] .ag-mood-btn {
  color: #bfd0de;
}
#${GATE_ID}[data-weather="sad"] .ag-mood-btn[aria-pressed="true"] {
  background: linear-gradient(155deg, #e7c07b, #cd9e51);
  color: #14202b;
}

.ag-card,
.pp-card {
  position: relative;
  width: min(416px, 100%);
  max-height: min(94svh, 840px);
  overflow-y: auto;
  border-radius: 24px;
  padding: 22px 24px 18px;
  background: linear-gradient(160deg, rgba(255, 253, 248, 0.82) 0%, rgba(244, 248, 245, 0.70) 100%);
  color: #1c2824;
  border: 1px solid rgba(255, 255, 255, 0.88);
  box-shadow:
    inset 0 2px 1.5px rgba(255, 255, 255, 0.96),
    inset 0 -1px 1.5px rgba(20, 42, 46, 0.06),
    0 24px 64px rgba(10, 26, 32, 0.22);
  backdrop-filter: blur(26px) saturate(190%) brightness(1.04);
  -webkit-backdrop-filter: blur(26px) saturate(190%) brightness(1.04);
  transition: background 0.36s ease, border-color 0.36s ease, color 0.36s ease;
}

#${GATE_ID}[data-weather="sad"] .ag-card,
body:has(#koiScene[data-weather="sad"]) .pp-card,
body[data-mood="sad"] .pp-card {
  background: linear-gradient(160deg, rgba(16, 30, 44, 0.86) 0%, rgba(10, 20, 32, 0.80) 100%);
  color: #edf4fa;
  border-color: rgba(178, 212, 236, 0.28);
  box-shadow:
    inset 0 1.5px 1px rgba(255, 255, 255, 0.16),
    0 26px 68px rgba(4, 12, 22, 0.48);
}

.pp-close {
  position: absolute;
  top: 16px;
  right: 16px;
  width: 32px;
  height: 32px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.82);
  background: linear-gradient(160deg, rgba(255, 254, 250, 0.76), rgba(244, 244, 238, 0.56));
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.92), 0 4px 12px rgba(14, 34, 40, 0.10);
  color: #202d28;
  font-size: 17px;
  font-weight: 500;
  line-height: 1;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.2s ease, border-color 0.2s ease;
}
.pp-close:hover { transform: scale(1.05); border-color: rgba(201, 162, 94, 0.65); }
body:has(#koiScene[data-weather="sad"]) .pp-close,
body[data-mood="sad"] .pp-close {
  background: linear-gradient(160deg, rgba(32, 50, 70, 0.82), rgba(20, 34, 50, 0.74));
  color: #ecf3fa;
  border-color: rgba(178, 212, 236, 0.30);
  box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.16), 0 4px 12px rgba(4, 12, 20, 0.30);
}

.ag-header,
.pp-head {
  margin-bottom: 11px;
}
.ag-brand-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
}
.ag-title,
.pp-title {
  margin: 0;
  font-family: var(--serif, "Lumina Serif", "Noto Serif SC", serif);
  font-size: 22px;
  font-weight: 500;
  letter-spacing: 0.04em;
  color: inherit;
}
.ag-kicker {
  font-size: 11.5px;
  font-weight: 400;
  color: #54665f;
  letter-spacing: 0.04em;
}
.ag-sub,
.pp-lead {
  margin: 5px 0 0;
  font-size: 12.5px;
  font-weight: 400;
  line-height: 1.55;
  color: #4f615b;
}
#${GATE_ID}[data-weather="sad"] .ag-kicker,
#${GATE_ID}[data-weather="sad"] .ag-sub,
body:has(#koiScene[data-weather="sad"]) .pp-lead,
body[data-mood="sad"] .pp-lead {
  color: #b7c8da;
}

.ag-tabs,
.pp-tabs {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4px;
  padding: 4px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.76);
  background: linear-gradient(160deg, rgba(255, 254, 250, 0.56), rgba(238, 244, 240, 0.40));
  box-shadow: inset 0 1px 2px rgba(14, 34, 40, 0.06);
  margin-bottom: 14px;
}
#${GATE_ID}[data-weather="sad"] .ag-tabs,
body:has(#koiScene[data-weather="sad"]) .pp-tabs,
body[data-mood="sad"] .pp-tabs {
  background: rgba(12, 24, 36, 0.66);
  border-color: rgba(176, 210, 234, 0.24);
}
.ag-tab,
.pp-tab {
  border: 1px solid transparent;
  padding: 7px 12px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  background: transparent;
  color: #3f524c;
  transition: background 0.22s ease, color 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
}
.ag-tab[aria-selected="true"],
.pp-tab[aria-selected="true"] {
  background: linear-gradient(155deg, rgba(24, 56, 64, 0.84) 0%, rgba(11, 27, 34, 0.76) 100%);
  border-color: rgba(244, 224, 178, 0.62);
  color: #fcfaf4;
  box-shadow: inset 0 1.5px 1px rgba(255, 253, 246, 0.58), 0 4px 12px rgba(8, 24, 30, 0.18);
}
#${GATE_ID}[data-weather="sad"] .ag-tab,
body:has(#koiScene[data-weather="sad"]) .pp-tab,
body[data-mood="sad"] .pp-tab {
  color: #b7c9da;
}
#${GATE_ID}[data-weather="sad"] .ag-tab[aria-selected="true"],
body:has(#koiScene[data-weather="sad"]) .pp-tab[aria-selected="true"],
body[data-mood="sad"] .pp-tab[aria-selected="true"] {
  background: linear-gradient(155deg, #ecc57f, #d3a357);
  border-color: rgba(255, 238, 198, 0.72);
  color: #15202b;
  font-weight: 500;
}

.ag-field,
.pp-field {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 9px;
  font-size: 12px;
  font-weight: 500;
  color: #364741;
}
#${GATE_ID}[data-weather="sad"] .ag-field,
body:has(#koiScene[data-weather="sad"]) .pp-field,
body[data-mood="sad"] .pp-field {
  color: #c5d6e5;
}
.ag-input-wrap {
  position: relative;
  display: flex;
  align-items: center;
  gap: 6px;
}
.ag-input,
.pp-field input {
  width: 100%;
  box-sizing: border-box;
  height: 39px;
  padding: 8px 12px;
  border-radius: 12px;
  border: 1px solid rgba(31, 77, 62, 0.18);
  background: rgba(255, 255, 255, 0.78);
  box-shadow: inset 0 1px 2px rgba(14, 34, 40, 0.04);
  color: #192420;
  font-size: 13.5px;
  font-weight: 400;
  outline: none;
  transition: border-color 0.2s ease, background 0.2s ease, box-shadow 0.2s ease;
}
.ag-input--pw {
  padding-right: 40px;
}
.ag-input:focus,
.pp-field input:focus {
  border-color: rgba(31, 77, 62, 0.56);
  background: rgba(255, 255, 255, 0.94);
  box-shadow: 0 0 0 3px rgba(31, 77, 62, 0.10);
}
#${GATE_ID}[data-weather="sad"] .ag-input,
body:has(#koiScene[data-weather="sad"]) .pp-field input,
body[data-mood="sad"] .pp-field input {
  background: rgba(13, 24, 38, 0.76);
  color: #eef5fc;
  border-color: rgba(176, 210, 234, 0.26);
}
#${GATE_ID}[data-weather="sad"] .ag-input:focus,
body:has(#koiScene[data-weather="sad"]) .pp-field input:focus,
body[data-mood="sad"] .pp-field input:focus {
  border-color: rgba(229, 186, 115, 0.72);
  background: rgba(16, 30, 46, 0.92);
  box-shadow: 0 0 0 3px rgba(229, 186, 115, 0.14);
}
#${GATE_ID}[data-weather="sad"] .ag-input::placeholder,
body:has(#koiScene[data-weather="sad"]) .pp-field input::placeholder,
body[data-mood="sad"] .pp-field input::placeholder {
  color: #8298ae;
}

.ag-eye-btn {
  position: absolute;
  right: 6px;
  top: 50%;
  transform: translateY(-50%);
  width: 29px;
  height: 29px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.72);
  background: linear-gradient(160deg, rgba(255, 255, 255, 0.72), rgba(242, 246, 243, 0.52));
  color: #465a53;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: color 0.18s ease, background 0.18s ease;
}
.ag-eye-btn:hover { color: #192b25; }
#${GATE_ID}[data-weather="sad"] .ag-eye-btn,
body:has(#koiScene[data-weather="sad"]) .ag-eye-btn,
body[data-mood="sad"] .ag-eye-btn {
  background: rgba(28, 46, 66, 0.78);
  border-color: rgba(176, 210, 234, 0.24);
  color: #bfd0de;
}

.ag-inline-btn {
  flex-shrink: 0;
  height: 39px;
  padding: 0 12px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.82);
  background: linear-gradient(160deg, rgba(255, 254, 250, 0.82) 0%, rgba(243, 247, 244, 0.62) 100%);
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  box-shadow: inset 0 1.5px 1px rgba(255, 255, 255, 0.94), 0 4px 12px rgba(14, 34, 40, 0.08);
  color: #1f4d3e;
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  transition: transform 0.2s ease, border-color 0.2s ease;
}
.ag-inline-btn:hover:not(:disabled) {
  transform: translateY(-1px);
  border-color: rgba(201, 162, 94, 0.64);
}
.ag-inline-btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}
#${GATE_ID}[data-weather="sad"] .ag-inline-btn,
body:has(#koiScene[data-weather="sad"]) .ag-inline-btn,
body[data-mood="sad"] .ag-inline-btn {
  background: linear-gradient(160deg, rgba(36, 54, 74, 0.86), rgba(22, 36, 52, 0.78));
  border-color: rgba(176, 210, 234, 0.28);
  box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.14), 0 4px 12px rgba(4, 12, 20, 0.28);
  color: #e9c279;
}

/* shadcn/ui-inspired 3+3 InputOTP slot group */
.ag-otp-wrap {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 2px;
}
.ag-otp-group {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 5px;
}
.ag-otp-sep {
  color: #6a7b75;
  font-size: 14px;
  padding: 0 2px;
  user-select: none;
}
.ag-otp-slot {
  width: 38px;
  height: 40px;
  flex: 1;
  min-width: 0;
  text-align: center;
  border-radius: 10px;
  border: 1px solid rgba(31, 77, 62, 0.22);
  background: rgba(255, 255, 255, 0.84);
  color: #192420;
  font-size: 16px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  outline: none;
  transition: border-color 0.18s ease, box-shadow 0.18s ease;
}
.ag-otp-slot:focus {
  border-color: #1f4d3e;
  box-shadow: 0 0 0 2.5px rgba(31, 77, 62, 0.14);
}
#${GATE_ID}[data-weather="sad"] .ag-otp-slot,
body:has(#koiScene[data-weather="sad"]) .ag-otp-slot,
body[data-mood="sad"] .ag-otp-slot {
  background: rgba(13, 24, 38, 0.84);
  border-color: rgba(176, 210, 234, 0.28);
  color: #f0f6fc;
}
#${GATE_ID}[data-weather="sad"] .ag-otp-slot:focus,
body:has(#koiScene[data-weather="sad"]) .ag-otp-slot:focus,
body[data-mood="sad"] .ag-otp-slot:focus {
  border-color: #e5ba73;
  box-shadow: 0 0 0 2.5px rgba(229, 186, 115, 0.18);
}

.ag-submit,
.pp-submit {
  width: 100%;
  height: 41px;
  margin-top: 4px;
  border-radius: 999px;
  border: 1px solid rgba(244, 224, 178, 0.68);
  background: linear-gradient(155deg, rgba(24, 56, 64, 0.84) 0%, rgba(11, 27, 34, 0.74) 55%, rgba(19, 46, 54, 0.84) 100%);
  backdrop-filter: blur(16px) saturate(200%);
  -webkit-backdrop-filter: blur(16px) saturate(200%);
  box-shadow:
    inset 0 1.5px 1px rgba(255, 253, 246, 0.68),
    inset 0 -1.5px 2px rgba(201, 162, 94, 0.28),
    0 10px 24px rgba(8, 24, 30, 0.22);
  color: #fcfaf4;
  font-size: 13.5px;
  font-weight: 500;
  letter-spacing: 0.04em;
  cursor: pointer;
  transition: transform 0.24s cubic-bezier(0.32, 1.25, 0.50, 1), box-shadow 0.24s ease, border-color 0.22s ease;
}
.ag-submit:hover:not(:disabled),
.pp-submit:hover:not(:disabled) {
  transform: translateY(-1px);
  border-color: rgba(255, 240, 200, 0.90);
  box-shadow: inset 0 2px 1.5px rgba(255, 255, 255, 0.85), 0 14px 28px rgba(8, 24, 30, 0.28);
}
.ag-submit:disabled,
.pp-submit:disabled {
  opacity: 0.55;
  cursor: not-allowed;
  transform: none;
}
#${GATE_ID}[data-weather="sad"] .ag-submit,
body:has(#koiScene[data-weather="sad"]) .pp-submit,
body[data-mood="sad"] .pp-submit {
  background: linear-gradient(155deg, #ecc57f, #d3a357);
  border-color: rgba(255, 238, 198, 0.76);
  color: #14202b;
  font-weight: 500;
  box-shadow: inset 0 1.5px 1px rgba(255, 252, 240, 0.70), 0 10px 24px rgba(4, 12, 22, 0.36);
}

.ag-divider {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 13px 0 11px;
  font-size: 11.5px;
  font-weight: 400;
  color: #6b7b75;
}
.ag-divider::before,
.ag-divider::after {
  content: "";
  flex: 1;
  height: 1px;
  background: rgba(31, 77, 62, 0.14);
}
#${GATE_ID}[data-weather="sad"] .ag-divider,
body:has(#koiScene[data-weather="sad"]) .ag-divider,
body[data-mood="sad"] .ag-divider {
  color: #96abc0;
}
#${GATE_ID}[data-weather="sad"] .ag-divider::before,
#${GATE_ID}[data-weather="sad"] .ag-divider::after,
body:has(#koiScene[data-weather="sad"]) .ag-divider::before,
body:has(#koiScene[data-weather="sad"]) .ag-divider::after {
  background: rgba(176, 210, 234, 0.22);
}

.ag-quick-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}
.ag-quick-btn,
.pp-btn-sec {
  height: 37px;
  padding: 0 12px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.84);
  background: linear-gradient(160deg, rgba(255, 254, 250, 0.78) 0%, rgba(244, 247, 245, 0.56) 100%);
  backdrop-filter: blur(14px) saturate(185%);
  -webkit-backdrop-filter: blur(14px) saturate(185%);
  box-shadow: inset 0 1.5px 1px rgba(255, 255, 255, 0.94), 0 4px 12px rgba(14, 34, 40, 0.08);
  color: #1f332c;
  font-size: 12.5px;
  font-weight: 500;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  transition: transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease;
}
.ag-quick-btn:hover:not(:disabled),
.pp-btn-sec:hover:not(:disabled) {
  transform: translateY(-1px);
  border-color: rgba(201, 162, 94, 0.64);
  box-shadow: inset 0 1.5px 1px rgba(255, 255, 255, 0.98), 0 8px 18px rgba(14, 34, 40, 0.12);
}
#${GATE_ID}[data-weather="sad"] .ag-quick-btn,
body:has(#koiScene[data-weather="sad"]) .ag-quick-btn,
body:has(#koiScene[data-weather="sad"]) .pp-btn-sec,
body[data-mood="sad"] .ag-quick-btn,
body[data-mood="sad"] .pp-btn-sec {
  background: linear-gradient(160deg, rgba(34, 52, 72, 0.82) 0%, rgba(20, 34, 50, 0.72) 100%);
  border-color: rgba(176, 210, 234, 0.28);
  box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.16), 0 4px 12px rgba(4, 12, 20, 0.28);
  color: #eaf2fa;
}

.ag-error,
.pp-error {
  margin-top: 8px;
  font-size: 12px;
  color: #b42318;
  min-height: 16px;
}
#${GATE_ID}[data-weather="sad"] .ag-error,
body:has(#koiScene[data-weather="sad"]) .pp-error,
body[data-mood="sad"] .pp-error {
  color: #ff9c9c;
}

.ag-foot,
.pp-note {
  margin-top: 11px;
  font-size: 11.5px;
  font-weight: 400;
  line-height: 1.5;
  color: #5c6c66;
}
.pp-note {
  padding: 10px 12px;
  border-radius: 12px;
  background: rgba(31, 77, 62, 0.06);
}
#${GATE_ID}[data-weather="sad"] .ag-foot,
body:has(#koiScene[data-weather="sad"]) .pp-note,
body[data-mood="sad"] .pp-note {
  color: #a6bacf;
}
body:has(#koiScene[data-weather="sad"]) .pp-note,
body[data-mood="sad"] .pp-note {
  background: rgba(24, 39, 58, 0.66);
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
body:has(#koiScene[data-weather="sad"]) .pp-profile,
body[data-mood="sad"] .pp-profile {
  background: rgba(24, 39, 58, 0.78);
}
.pp-profile-row {
  display: flex;
  justify-content: space-between;
  gap: 10px;
}
.pp-profile-row strong {
  font-weight: 500;
}
.pp-actions {
  display: flex;
  gap: 8px;
}

/* Header status pill & persistent session banner for guest / demo mode */
.guestModePill {
  position: relative;
  overflow: hidden;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 32px;
  padding: 0 12px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.86);
  background: linear-gradient(160deg, rgba(255, 254, 250, 0.86) 0%, rgba(244, 247, 245, 0.72) 100%);
  backdrop-filter: blur(14px) saturate(185%);
  -webkit-backdrop-filter: blur(14px) saturate(185%);
  box-shadow: inset 0 1.5px 1px rgba(255, 255, 255, 0.94), 0 4px 12px rgba(14, 34, 40, 0.08);
  color: #162620;
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  margin-inline-end: 6px;
  transition: transform 0.2s ease, border-color 0.2s ease;
}
.guestModePill:hover {
  transform: translateY(-1px);
  border-color: rgba(201, 162, 94, 0.65);
}
.guestModePill[hidden] {
  display: none !important;
}
.guestModePill--guest {
  border-color: rgba(182, 134, 52, 0.55);
  background: linear-gradient(160deg, rgba(255, 250, 236, 0.92) 0%, rgba(250, 241, 218, 0.82) 100%);
  color: #4f340a;
}
.guestSessionBanner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  margin: 0 0 14px;
  padding: 10px 16px;
  border-radius: 16px;
  border: 1px solid rgba(196, 152, 72, 0.45);
  background: linear-gradient(155deg, rgba(255, 251, 238, 0.88) 0%, rgba(249, 242, 224, 0.78) 100%);
  backdrop-filter: blur(16px) saturate(180%);
  -webkit-backdrop-filter: blur(16px) saturate(180%);
  box-shadow: inset 0 1.5px 1px rgba(255, 255, 255, 0.92), 0 6px 18px rgba(14, 34, 40, 0.08);
  color: #3f2b08;
  font-size: 13px;
  line-height: 1.5;
}
.guestSessionBanner[hidden] {
  display: none !important;
}
.guestSessionBannerBtn {
  height: 32px;
  padding: 0 14px;
  border-radius: 999px;
  border: 1px solid rgba(244, 224, 178, 0.68);
  background: linear-gradient(155deg, rgba(24, 56, 64, 0.86) 0%, rgba(11, 27, 34, 0.78) 100%);
  color: #fcfaf4;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
}
body:has(#koiScene[data-weather="sad"]) .guestModePill {
  background: linear-gradient(160deg, rgba(22, 46, 64, 0.88) 0%, rgba(12, 28, 42, 0.80) 100%);
  border-color: rgba(178, 212, 236, 0.36);
  box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.16), 0 4px 12px rgba(4, 12, 20, 0.30);
  color: #eaf2fa;
}
body:has(#koiScene[data-weather="sad"]) .guestSessionBanner {
  background: linear-gradient(155deg, rgba(48, 39, 22, 0.86) 0%, rgba(28, 24, 16, 0.82) 100%);
  border-color: rgba(229, 184, 105, 0.44);
  color: #f8e9c8;
}
@media (max-width: 680px) {
  #${GATE_ID} { flex-direction: column; justify-content: center; gap: 10px; padding: 14px; }
  .ag-mood-corner { position: static; align-self: flex-end; }
  .ag-card, .pp-card { padding: 18px 16px 16px; }
  .guestModePill { max-width: 158px; overflow: hidden; text-overflow: ellipsis; padding: 0 10px; }
}

/* V1.9.7 #authGate contrast, compact register card & close button alignment */
.ag-card {
  padding: 18px 22px 16px;
  scrollbar-width: thin;
  scrollbar-color: rgba(120, 145, 140, 0.36) transparent;
}
.ag-card::-webkit-scrollbar, .pp-card::-webkit-scrollbar { width: 5px; }
.ag-card::-webkit-scrollbar-thumb, .pp-card::-webkit-scrollbar-thumb {
  background: rgba(120, 145, 140, 0.36);
  border-radius: 999px;
}
.ag-brand-row { padding-right: 36px; }
.ag-tabs { margin-bottom: 10px; }
.ag-field { margin-bottom: 7px; gap: 3px; }
.ag-input, .pp-field input { height: 36px; }
.ag-inline-btn { height: 36px; }
.ag-otp-slot { height: 36px; }
.ag-submit, .pp-submit { height: 39px; }
.ag-divider { margin: 9px 0 8px; }

#${GATE_ID}:not([data-weather="sad"]) .ag-title { color: #162620 !important; }
#${GATE_ID}[data-weather="sad"] .ag-title { color: #f2f7fc !important; }
#${GATE_ID}[data-weather="sad"] .ag-close {
  background: linear-gradient(160deg, rgba(32, 50, 70, 0.84), rgba(20, 34, 50, 0.76)) !important;
  color: #ecf3fa !important;
  border-color: rgba(178, 212, 236, 0.32) !important;
}
#${GATE_ID}:not([data-weather="sad"]) .ag-tab { color: #314740 !important; background: transparent !important; }
#${GATE_ID}:not([data-weather="sad"]) .ag-tab[aria-selected="true"] {
  background: linear-gradient(155deg, rgba(24, 56, 64, 0.88) 0%, rgba(11, 27, 34, 0.80) 100%) !important;
  color: #fcfaf4 !important;
}
#${GATE_ID}[data-weather="sad"] .ag-tab,
body:has(#koiScene[data-weather="sad"]) .pp-tab,
body[data-mood="sad"] .pp-tab {
  color: #d8e7f5 !important;
  background: transparent !important;
  text-shadow: none !important;
}
#${GATE_ID}[data-weather="sad"] .ag-tab[aria-selected="true"],
body:has(#koiScene[data-weather="sad"]) .pp-tab[aria-selected="true"],
body[data-mood="sad"] .pp-tab[aria-selected="true"] {
  background: linear-gradient(155deg, #ecc57f, #d3a357) !important;
  color: #14202b !important;
  -webkit-text-fill-color: #14202b !important;
  text-shadow: none !important;
}
`;
  document.head.append(style);
}

function wirePasswordToggle(btn, input) {
  if (!btn || !input) return;
  btn.innerHTML = EYE_OPEN_SVG;
  btn.addEventListener("click", () => {
    const show = input.type === "password";
    input.type = show ? "text" : "password";
    btn.innerHTML = show ? EYE_OFF_SVG : EYE_OPEN_SVG;
    btn.setAttribute("aria-pressed", String(show));
  });
}

function wireOtpGroup(slotsEl) {
  if (!slotsEl) return { getValue: () => "", clear: () => {} };
  const inputs = [...slotsEl.querySelectorAll(".ag-otp-slot")];
  inputs.forEach((inp, idx) => {
    inp.addEventListener("input", () => {
      const val = inp.value.replace(/\D/g, "");
      if (val.length > 1) {
        val
          .slice(0, inputs.length - idx)
          .split("")
          .forEach((ch, offset) => {
            inputs[idx + offset].value = ch;
          });
        const nextIdx = Math.min(inputs.length - 1, idx + val.length);
        inputs[nextIdx].focus();
        return;
      }
      inp.value = val;
      if (val && idx < inputs.length - 1) {
        inputs[idx + 1].focus();
      }
    });
    inp.addEventListener("keydown", (ev) => {
      if (ev.key === "Backspace" && !inp.value && idx > 0) {
        inputs[idx - 1].focus();
      }
    });
    inp.addEventListener("paste", (ev) => {
      const digits = (ev.clipboardData?.getData("text") || "").replace(/\D/g, "").slice(0, 6);
      if (!digits) return;
      ev.preventDefault();
      inputs.forEach((el, i) => {
        el.value = digits[i] || "";
      });
      inputs[Math.min(5, digits.length - 1)]?.focus();
    });
  });
  return {
    getValue: () => inputs.map((el) => el.value.trim()).join(""),
    clear: () => inputs.forEach((el) => { el.value = ""; }),
  };
}

function wireEmailOtpSender(emailInput, sendBtn, errEl, otpWrap) {
  let cooldownTimer = null;
  let remain = 0;
  const revealOtp = () => {
    if (otpWrap && emailInput?.value.trim()) otpWrap.hidden = false;
  };
  emailInput?.addEventListener("input", revealOtp);
  sendBtn?.addEventListener("click", async () => {
    const email = emailInput?.value.trim();
    if (!email) {
      if (errEl) errEl.textContent = "请先填写邮箱地址再获取验证码。";
      emailInput?.focus();
      return;
    }
    if (errEl) errEl.textContent = "";
    sendBtn.disabled = true;
    sendBtn.textContent = "发送中…";
    try {
      const res = await sendPassportEmailCode(email, "register");
      if (otpWrap) otpWrap.hidden = false;
      otpWrap?.querySelector(".ag-otp-slot")?.focus();
      window.LuminaUI?.toast?.(`验证码已发送至 ${res.emailMasked || email}`);
      remain = Number(res.cooldownSeconds || 45);
      clearInterval(cooldownTimer);
      sendBtn.textContent = `${remain}s`;
      cooldownTimer = window.setInterval(() => {
        remain -= 1;
        if (remain <= 0) {
          clearInterval(cooldownTimer);
          sendBtn.disabled = false;
          sendBtn.textContent = "重新发送";
        } else {
          sendBtn.textContent = `${remain}s`;
        }
      }, 1000);
    } catch (err) {
      if (errEl) errEl.textContent = err?.message || "验证码发送失败，请检查邮箱地址。";
      sendBtn.disabled = false;
      sendBtn.textContent = "发送验证码";
    }
  });
}

function ensureHeaderModePills() {
  const headers = [...document.querySelectorAll(".screen .topIn")];
  const pills = [];
  for (const topIn of headers) {
    const menuBtn = topIn.querySelector(".menuBtn");
    if (!menuBtn) continue;
    let pill = topIn.querySelector("[data-guest-mode-pill]");
    if (!pill) {
      pill = document.createElement("button");
      if (topIn.closest("#screen-home")) pill.id = PILL_ID;
      pill.setAttribute("data-guest-mode-pill", "1");
      pill.type = "button";
      pill.className = "guestModePill";
      pill.hidden = true;
      pill.addEventListener("click", () => void openPassportModal("login"));
      topIn.insertBefore(pill, menuBtn);
    }
    pills.push(pill);
  }
  return pills;
}

function ensureGuestBanners(show) {
  const targets = [
    {
      host: document.querySelector("#screen-home .overviewMain"),
      before: document.querySelector("#screen-home .overviewGrid"),
      id: "homeGuestBanner",
    },
    {
      host: document.querySelector("#screen-archive .archiveMain"),
      before: document.querySelector("#screen-archive #archiveAnalysis"),
      id: "archiveGuestBanner",
    },
  ];
  for (const { host, before, id } of targets) {
    if (!host) continue;
    let banner = document.getElementById(id);
    if (!banner) {
      banner = document.createElement("div");
      banner.id = id;
      banner.className = "guestSessionBanner";
      banner.setAttribute("role", "status");
      banner.hidden = true;
      banner.innerHTML = `
        <span>游客临时体验：当前会话写入的记录只保留在内存中，刷新或关闭页面即自动清空。</span>
        <button class="guestSessionBannerBtn" type="button">登录保存 / 切演示账号</button>
      `;
      banner.querySelector("button")?.addEventListener("click", () => void openPassportModal("login"));
      if (before && before.parentNode === host) host.insertBefore(banner, before);
      else host.appendChild(banner);
    }
    banner.hidden = !show;
  }
}

async function refreshHeaderIndicators() {
  const st = await getPassportStatus();
  const menuState = document.getElementById("menuPassportState");
  if (menuState) {
    menuState.textContent = st.signedIn
      ? `@${st.username}`
      : st.demoMode
        ? "演示账号"
        : st.guestMode
          ? "游客模式"
          : "未登录";
    menuState.classList.toggle("on", st.signedIn || st.demoMode);
  }
  const pills = ensureHeaderModePills();
  for (const pill of pills) {
    if (st.signedIn) {
      pill.hidden = true;
      pill.classList.remove("guestModePill--guest");
    } else if (st.guestMode) {
      pill.hidden = false;
      pill.classList.add("guestModePill--guest");
      pill.textContent = "游客临时（刷新清空）· 登录保存";
      pill.title = "游客记录仅当前会话内存可见，刷新即清空；点击登录或创建光影通行证";
    } else if (st.demoMode) {
      pill.hidden = false;
      pill.classList.remove("guestModePill--guest");
      pill.textContent = "评审演示账号 · 切换";
      pill.title = "当前已预置 30 条示例日记（含 8 段家庭口述）、6 张回忆卡与拾光记忆；点击切换通行证";
    } else {
      pill.hidden = true;
      pill.classList.remove("guestModePill--guest");
    }
  }
  ensureGuestBanners(!st.signedIn && Boolean(st.guestMode));
}

function buildAuthGate() {
  ensureStyles();
  let gate = document.getElementById(GATE_ID);
  if (gate) return gate;

  gate = document.createElement("div");
  gate.id = GATE_ID;
  gate.setAttribute("role", "dialog");
  gate.setAttribute("aria-modal", "true");
  gate.setAttribute("aria-labelledby", "agTitle");
  gate.hidden = true;
  gate.innerHTML = `
  <div class="ag-mood-corner" role="group" aria-label="池景光影切换">
    <button class="ag-mood-btn" type="button" data-ag-pond="calm" aria-pressed="true">青瓷昼池</button>
    <button class="ag-mood-btn" type="button" data-ag-pond="sad" aria-pressed="false">暮雨夜池</button>
  </div>
  <div class="ag-card">
    <button class="pp-close ag-close" id="agCloseBtn" type="button" aria-label="关闭或先以游客进入">×</button>
    <div class="ag-header">
      <div class="ag-brand-row">
        <h2 class="ag-title" id="agTitle">光影志</h2>
        <span class="ag-kicker">隐私加密同步</span>
      </div>
      <p class="ag-sub">登录或创建光影通行证，在多台设备间加密同步日记与记忆。</p>
    </div>
    <div class="ag-tabs" role="tablist">
      <button class="ag-tab" type="button" data-ag-tab="login" aria-selected="true">登录</button>
      <button class="ag-tab" type="button" data-ag-tab="register" aria-selected="false">注册</button>
    </div>
    <form id="agForm">
      <label class="ag-field">
        <span id="agUserLabel">用户名或邮箱</span>
        <input class="ag-input" id="agUserInput" type="text" autocomplete="username" placeholder="输入用户名或邮箱" required />
      </label>
      <div class="ag-field" id="agEmailWrap" hidden>
        <span>邮箱地址（用于注册验证及登录找回）</span>
        <div class="ag-input-wrap">
          <input class="ag-input" id="agEmailInput" type="email" autocomplete="email" placeholder="name@example.com" />
          <button class="ag-inline-btn" id="agSendCodeBtn" type="button">发送验证码</button>
        </div>
        <div class="ag-otp-wrap" id="agOtpWrap">
          <span>邮箱验证码</span>
          <div class="ag-otp-group" id="agOtpGroup">
            <input class="ag-otp-slot" type="text" inputmode="numeric" maxlength="1" placeholder="·" aria-label="验证码第1位" />
            <input class="ag-otp-slot" type="text" inputmode="numeric" maxlength="1" placeholder="·" aria-label="验证码第2位" />
            <input class="ag-otp-slot" type="text" inputmode="numeric" maxlength="1" placeholder="·" aria-label="验证码第3位" />
            <span class="ag-otp-sep">–</span>
            <input class="ag-otp-slot" type="text" inputmode="numeric" maxlength="1" placeholder="·" aria-label="验证码第4位" />
            <input class="ag-otp-slot" type="text" inputmode="numeric" maxlength="1" placeholder="·" aria-label="验证码第5位" />
            <input class="ag-otp-slot" type="text" inputmode="numeric" maxlength="1" placeholder="·" aria-label="验证码第6位" />
          </div>
        </div>
      </div>
      <label class="ag-field">
        <span>独立加密口令</span>
        <div class="ag-input-wrap">
          <input class="ag-input ag-input--pw" id="agPassInput" type="password" autocomplete="current-password" placeholder="输入不少于 8 位口令" required />
          <button class="ag-eye-btn" id="agPassEye" type="button" aria-label="显示或隐藏口令"></button>
        </div>
      </label>
      <label class="ag-field" id="agConfirmWrap" hidden>
        <span>确认口令</span>
        <div class="ag-input-wrap">
          <input class="ag-input ag-input--pw" id="agConfirmInput" type="password" autocomplete="new-password" placeholder="再次输入口令" />
          <button class="ag-eye-btn" id="agConfirmEye" type="button" aria-label="显示或隐藏确认口令"></button>
        </div>
      </label>
      <button class="ag-submit" id="agSubmitBtn" type="submit">登录并进入</button>
      <div class="ag-error" id="agErr" role="alert"></div>
    </form>
    <div class="ag-divider">或先体验</div>
    <div class="ag-quick-grid">
      <button class="ag-quick-btn" id="agDemoBtn" type="button">${SPARKLE_SVG}<span>评审演示账号</span></button>
      <button class="ag-quick-btn" id="agGuestBtn" type="button">${COMPASS_SVG}<span>游客先看看</span></button>
    </div>
  </div>`;
  document.body.append(gate);

  let mode = "login";
  const tabs = [...gate.querySelectorAll("[data-ag-tab]")];
  const pondBtns = [...gate.querySelectorAll("[data-ag-pond]")];
  const userLabel = gate.querySelector("#agUserLabel");
  const userInput = gate.querySelector("#agUserInput");
  const passInput = gate.querySelector("#agPassInput");
  const confirmWrap = gate.querySelector("#agConfirmWrap");
  const confirmInput = gate.querySelector("#agConfirmInput");
  const emailWrap = gate.querySelector("#agEmailWrap");
  const emailInput = gate.querySelector("#agEmailInput");
  const sendCodeBtn = gate.querySelector("#agSendCodeBtn");
  const otpWrap = gate.querySelector("#agOtpWrap");
  const submitBtn = gate.querySelector("#agSubmitBtn");
  const errEl = gate.querySelector("#agErr");
  const demoBtn = gate.querySelector("#agDemoBtn");
  const guestBtn = gate.querySelector("#agGuestBtn");

  wirePasswordToggle(gate.querySelector("#agPassEye"), passInput);
  wirePasswordToggle(gate.querySelector("#agConfirmEye"), confirmInput);
  const otpCtrl = wireOtpGroup(gate.querySelector("#agOtpGroup"));
  wireEmailOtpSender(emailInput, sendCodeBtn, errEl, otpWrap);

  const syncPondCorner = () => {
    const cur = isSadTheme() ? "sad" : "calm";
    syncSadAttr(gate);
    pondBtns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.agPond === cur)));
  };
  pondBtns.forEach((btn) =>
    btn.addEventListener("click", () => {
      const target = btn.dataset.agPond === "sad" ? "sad" : "calm";
      const koiMoodBtn = document.querySelector(`#koiMoodBar button[data-mood="${target}"]`);
      if (koiMoodBtn) koiMoodBtn.click();
      else {
        const koi = document.getElementById("koiScene");
        if (koi) koi.setAttribute("data-weather", target);
      }
      syncPondCorner();
    }),
  );

  function setMode(next) {
    mode = next === "register" ? "register" : "login";
    tabs.forEach((b) => b.setAttribute("aria-selected", String(b.dataset.agTab === mode)));
    confirmWrap.hidden = mode !== "register";
    emailWrap.hidden = mode !== "register";
    otpWrap.hidden = mode !== "register";
    confirmInput.required = mode === "register";
    emailInput.required = mode === "register";
    userLabel.textContent = mode === "register" ? "用户名（2–32 位中英文、数字或下划线）" : "用户名或邮箱";
    userInput.placeholder = mode === "register" ? "输入 2–32 位用户名" : "输入用户名或邮箱";
    submitBtn.textContent = mode === "register" ? "创建通行证并进入" : "登录并进入";
    errEl.textContent = "";
  }

  tabs.forEach((b) => b.addEventListener("click", () => setMode(b.dataset.agTab)));

  gate.querySelector("#agForm").addEventListener("submit", async (ev) => {
    ev.preventDefault();
    errEl.textContent = "";
    const username = userInput.value.trim();
    const passphrase = passInput.value;
    const email = emailInput.value.trim();
    const otpCode = otpCtrl.getValue();
    if (mode === "register" && passphrase !== confirmInput.value) {
      errEl.textContent = "两次输入的口令不一致，请检查。";
      return;
    }
    if (mode === "register" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errEl.textContent = "请填写有效的邮箱地址。";
      emailInput.focus();
      return;
    }
    if (mode === "register" && !/^\d{6}$/.test(otpCode)) {
      otpWrap.hidden = false;
      errEl.textContent = "请输入 6 位邮箱验证码。";
      return;
    }
    submitBtn.disabled = true;
    submitBtn.textContent = "正在派生零知识密钥并验证…";
    try {
      if (mode === "register") {
        await registerPassportAccount({ username, passphrase, email, otpCode });
        window.LuminaUI?.toast?.(`欢迎你，@${username} · 通行证已创建`);
      } else {
        await loginPassportAccount({ username, passphrase });
        window.LuminaUI?.toast?.(`已登录，欢迎回来`);
      }
      passInput.value = "";
      confirmInput.value = "";
      otpCtrl.clear();
      closeAuthGate();
    } catch (err) {
      errEl.textContent = err?.message || "操作失败，请稍后重试。";
    } finally {
      submitBtn.disabled = false;
      setMode(mode);
    }
  });

  const runDemoWithRetry = async () => {
    try {
      return await startDemoAccountSession();
    } catch (firstErr) {
      await new Promise((r) => setTimeout(r, 380));
      return await startDemoAccountSession();
    }
  };

  demoBtn.addEventListener("click", async () => {
    errEl.textContent = "";
    const origHtml = demoBtn.innerHTML;
    demoBtn.disabled = true;
    demoBtn.textContent = "载入演示数据…";
    try {
      await runDemoWithRetry();
      closeAuthGate();
      window.LuminaUI?.toast?.("已进入评审演示账号 · 预置 30 条日记（8 段口述）与 6 张回忆卡");
    } catch (err) {
      errEl.textContent = err?.message || "进入演示账号失败，请重试。";
    } finally {
      demoBtn.innerHTML = origHtml;
      demoBtn.disabled = false;
    }
  });

  const dismissGateSafely = () => {
    if (getEntryMode()) {
      closeAuthGate();
      return;
    }
    guestBtn.click();
  };
  gate.querySelector("#agCloseBtn")?.addEventListener("click", dismissGateSafely);
  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape" && !gate.hidden) {
      dismissGateSafely();
    }
  });

  guestBtn.addEventListener("click", async () => {
    errEl.textContent = "";
    guestBtn.disabled = true;
    try {
      await enterGuestEphemeralMode();
      closeAuthGate();
      window.LuminaUI?.toast?.("已进入游客浏览 · 本会话记录不会保存");
    } catch (err) {
      errEl.textContent = err?.message || "进入游客模式失败";
    } finally {
      guestBtn.disabled = false;
    }
  });

  gate._syncPond = syncPondCorner;
  gate._setMode = setMode;
  return gate;
}

export function openAuthGate(initialMode = "login") {
  const gate = buildAuthGate();
  gate._setMode?.(initialMode);
  gate._syncPond?.();
  document.body.classList.add("ag-gate-open");
  gate.hidden = false;
  requestAnimationFrame(() => {
    const inp = gate.querySelector("#agUserInput");
    if (inp && typeof inp.focus === "function") inp.focus();
  });
}

export function closeAuthGate() {
  const gate = document.getElementById(GATE_ID);
  if (gate) gate.hidden = true;
  document.body.classList.remove("ag-gate-open");
  void refreshHeaderIndicators();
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
      <div class="ag-brand-row">
        <h2 class="pp-title" id="passportTitle">光影通行证</h2>
      </div>
      <p class="pp-lead">通过邮箱与光影通行证在多设备间加密同步日记与拾光记忆。</p>
    </div>
    <div id="ppAuthView">
      <div class="pp-tabs" role="tablist">
        <button class="pp-tab" type="button" data-pp-tab="login" aria-selected="true">登录</button>
        <button class="pp-tab" type="button" data-pp-tab="register" aria-selected="false">注册</button>
      </div>
      <form id="ppForm">
        <label class="pp-field">
          <span id="ppUserLabel">用户名或邮箱</span>
          <input id="ppUserInput" type="text" autocomplete="username" placeholder="输入用户名或邮箱" required />
        </label>
        <div class="pp-field" id="ppEmailWrap" hidden>
          <span>邮箱地址（用于注册验证及登录找回）</span>
          <div class="ag-input-wrap">
            <input id="ppEmailInput" type="email" autocomplete="email" placeholder="name@example.com" />
            <button class="ag-inline-btn" id="ppSendCodeBtn" type="button">发送验证码</button>
          </div>
          <div class="ag-otp-wrap" id="ppOtpWrap">
            <span>邮箱验证码</span>
            <div class="ag-otp-group" id="ppOtpGroup">
              <input class="ag-otp-slot" inputmode="numeric" maxlength="1" aria-label="验证码第1位" />
              <input class="ag-otp-slot" inputmode="numeric" maxlength="1" aria-label="验证码第2位" />
              <input class="ag-otp-slot" inputmode="numeric" maxlength="1" aria-label="验证码第3位" />
              <span class="ag-otp-sep">–</span>
              <input class="ag-otp-slot" inputmode="numeric" maxlength="1" aria-label="验证码第4位" />
              <input class="ag-otp-slot" inputmode="numeric" maxlength="1" aria-label="验证码第5位" />
              <input class="ag-otp-slot" inputmode="numeric" maxlength="1" aria-label="验证码第6位" />
            </div>
          </div>
        </div>
        <label class="pp-field">
          <span>独立加密口令</span>
          <div class="ag-input-wrap">
            <input class="ag-input--pw" id="ppPassInput" type="password" autocomplete="current-password" placeholder="输入不少于 8 位口令" required />
            <button class="ag-eye-btn" id="ppPassEye" type="button" aria-label="显示或隐藏口令"></button>
          </div>
        </label>
        <label class="pp-field" id="ppConfirmWrap" hidden>
          <span>确认口令</span>
          <div class="ag-input-wrap">
            <input class="ag-input--pw" id="ppConfirmInput" type="password" autocomplete="new-password" placeholder="再次输入口令" />
            <button class="ag-eye-btn" id="ppConfirmEye" type="button" aria-label="显示或隐藏确认口令"></button>
          </div>
        </label>
        <button class="pp-submit" id="ppSubmitBtn" type="submit">登录并恢复加密数据</button>
        <div class="pp-error" id="ppErr" role="alert"></div>
      </form>
      <div class="ag-divider">快速切换体验</div>
      <div class="ag-quick-grid">
        <button class="ag-quick-btn" id="ppDemoBtn" type="button">${SPARKLE_SVG}<span>评审演示账号</span></button>
        <button class="ag-quick-btn" id="ppGuestBtn" type="button">${COMPASS_SVG}<span>游客先看看</span></button>
      </div>
    </div>
    <div id="ppSignedView" hidden>
      <div class="pp-profile">
        <div class="pp-profile-row"><span>当前账号</span><strong id="ppSignedName">@—</strong></div>
        <div class="pp-profile-row" id="ppEmailRow" hidden><span>绑定邮箱</span><span id="ppSignedEmail">—</span></div>
        <div class="pp-profile-row"><span>加密状态</span><strong>AES-256-GCM 已锁定密钥</strong></div>
        <div class="pp-profile-row"><span>拾光漫游</span><span id="ppLastSync">尚未同步</span></div>
      </div>
      <div class="pp-actions">
        <button class="pp-submit" id="ppSyncAllBtn" type="button" style="flex:1.2;margin-top:0;">立即云端同步</button>
        <button class="pp-btn-sec" id="ppLogoutBtn" type="button">退出通行证</button>
      </div>
      <div class="pp-error" id="ppSignedErr" role="alert"></div>
      <div class="pp-note">退出后可选择重新登录、进入评审演示或游客浏览。</div>
    </div>
  </div>`;
  document.body.append(modal);

  let mode = "login";
  const closeBtn = modal.querySelector(".pp-close");
  const authView = modal.querySelector("#ppAuthView");
  const signedView = modal.querySelector("#ppSignedView");
  const tabs = [...modal.querySelectorAll("[data-pp-tab]")];
  const userLabel = modal.querySelector("#ppUserLabel");
  const userInput = modal.querySelector("#ppUserInput");
  const passInput = modal.querySelector("#ppPassInput");
  const confirmWrap = modal.querySelector("#ppConfirmWrap");
  const confirmInput = modal.querySelector("#ppConfirmInput");
  const emailWrap = modal.querySelector("#ppEmailWrap");
  const emailInput = modal.querySelector("#ppEmailInput");
  const sendCodeBtn = modal.querySelector("#ppSendCodeBtn");
  const otpWrap = modal.querySelector("#ppOtpWrap");
  const submitBtn = modal.querySelector("#ppSubmitBtn");
  const errEl = modal.querySelector("#ppErr");
  const signedErrEl = modal.querySelector("#ppSignedErr");
  const form = modal.querySelector("#ppForm");

  wirePasswordToggle(modal.querySelector("#ppPassEye"), passInput);
  wirePasswordToggle(modal.querySelector("#ppConfirmEye"), confirmInput);
  const otpCtrl = wireOtpGroup(modal.querySelector("#ppOtpGroup"));
  wireEmailOtpSender(emailInput, sendCodeBtn, errEl, otpWrap);

  function setMode(next) {
    mode = next === "register" ? "register" : "login";
    tabs.forEach((btn) => btn.setAttribute("aria-selected", String(btn.dataset.ppTab === mode)));
    confirmWrap.hidden = mode !== "register";
    emailWrap.hidden = mode !== "register";
    otpWrap.hidden = mode !== "register";
    confirmInput.required = mode === "register";
    emailInput.required = mode === "register";
    userLabel.textContent = mode === "register" ? "用户名（2–32 位中英文、数字或下划线）" : "用户名或邮箱";
    userInput.placeholder = mode === "register" ? "输入 2–32 位用户名" : "输入用户名或邮箱";
    submitBtn.textContent = mode === "register" ? "创建通行证并加密上云" : "登录并恢复加密数据";
    errEl.textContent = "";
  }

  async function refreshModal() {
    const st = await getPassportStatus();
    if (st.signedIn) {
      authView.hidden = true;
      signedView.hidden = false;
      modal.querySelector("#ppSignedName").textContent = `@${st.username}`;
      const eRow = modal.querySelector("#ppEmailRow");
      if (eRow) {
        eRow.hidden = !st.emailMasked;
        modal.querySelector("#ppSignedEmail").textContent = st.emailMasked || "";
      }
      modal.querySelector("#ppLastSync").textContent = st.lastSync
        ? new Date(st.lastSync).toLocaleString()
        : "已连接 · 就绪";
      signedErrEl.textContent = "";
    } else {
      authView.hidden = false;
      signedView.hidden = true;
      errEl.textContent = "";
    }
    await refreshHeaderIndicators();
  }

  const closePassportModal = () => {
    modal.hidden = true;
    const prev = modal._lastOpener;
    modal._lastOpener = null;
    if (prev && prev.isConnected && typeof prev.focus === "function") {
      try { prev.focus(); } catch {}
    }
  };
  tabs.forEach((btn) => btn.addEventListener("click", () => setMode(btn.dataset.ppTab)));
  closeBtn.addEventListener("click", closePassportModal);
  modal.addEventListener("click", (ev) => {
    if (ev.target === modal) closePassportModal();
  });
  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape" && !modal.hidden) closePassportModal();
  });

  form.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    errEl.textContent = "";
    const username = userInput.value.trim();
    const passphrase = passInput.value;
    const email = emailInput.value.trim();
    const otpCode = otpCtrl.getValue();
    if (mode === "register" && passphrase !== confirmInput.value) {
      errEl.textContent = "两次输入的口令不一致，请检查。";
      return;
    }
    if (mode === "register" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errEl.textContent = "请填写有效的邮箱地址。";
      emailInput.focus();
      return;
    }
    if (mode === "register" && !/^\d{6}$/.test(otpCode)) {
      otpWrap.hidden = false;
      errEl.textContent = "请输入 6 位邮箱验证码。";
      return;
    }
    submitBtn.disabled = true;
    submitBtn.textContent = "正在派生零知识密钥并验证…";
    try {
      if (mode === "register") {
        await registerPassportAccount({ username, passphrase, email, otpCode });
        window.LuminaUI?.toast?.(`欢迎你，@${username} · 通行证已创建并开启 E2EE`);
      } else {
        await loginPassportAccount({ username, passphrase });
        window.LuminaUI?.toast?.(`已登录，正在加密同步`);
      }
      passInput.value = "";
      confirmInput.value = "";
      otpCtrl.clear();
      await refreshModal();
      closeAuthGate();
      modal.hidden = true;
    } catch (err) {
      errEl.textContent = err?.message || "操作失败，请稍后重试。";
    } finally {
      submitBtn.disabled = false;
      setMode(mode);
    }
  });

  const ppDemoBtn = modal.querySelector("#ppDemoBtn");
  ppDemoBtn?.addEventListener("click", async () => {
    errEl.textContent = "";
    const origHtml = ppDemoBtn.innerHTML;
    ppDemoBtn.disabled = true;
    ppDemoBtn.textContent = "载入演示数据…";
    try {
      try { await startDemoAccountSession(); } catch { await new Promise((r) => setTimeout(r, 380)); await startDemoAccountSession(); }
      await refreshModal();
      closeAuthGate();
      modal.hidden = true;
      window.LuminaUI?.toast?.("已切换为评审演示账号");
    } catch (err) {
      errEl.textContent = err?.message || "切换演示账号失败";
    } finally {
      ppDemoBtn.innerHTML = origHtml;
      ppDemoBtn.disabled = false;
    }
  });

  modal.querySelector("#ppGuestBtn")?.addEventListener("click", async () => {
    errEl.textContent = "";
    try {
      await enterGuestEphemeralMode();
      await refreshModal();
      closeAuthGate();
      modal.hidden = true;
      window.LuminaUI?.toast?.("已切至游客模式 · 本会话记录不会保存");
    } catch (err) {
      errEl.textContent = err?.message || "切换游客模式失败";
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
      modal.hidden = true;
      openAuthGate("login");
      window.LuminaUI?.toast?.("已退出通行证");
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
  modal._lastOpener = document.activeElement;
  if (typeof modal._setMode === "function") modal._setMode(initialMode);
  await modal._refreshModal?.();
  modal.hidden = false;
  requestAnimationFrame(() => {
    const target = modal.querySelector("#ppSignedView:not([hidden]) #ppSyncAllBtn") || modal.querySelector("#ppUserInput");
    if (target && typeof target.focus === "function") target.focus();
  });
}

async function checkEntryGateOnScreen() {
  const screen = document.body?.dataset?.screen;
  if (!screen || screen === "cover") {
    closeAuthGate();
    return;
  }
  const st = await getPassportStatus();
  if (!st.signedIn && !getEntryMode()) {
    openAuthGate("login");
  } else {
    closeAuthGate();
  }
}

function wireTriggers() {
  buildModal()._refreshModal?.().catch(() => {});
  buildAuthGate();

  const koi = document.getElementById("koiScene");
  if (koi && typeof MutationObserver === "function") {
    new MutationObserver(() => {
      const gate = document.getElementById(GATE_ID);
      if (gate) gate._syncPond?.();
    }).observe(koi, { attributes: true, attributeFilter: ["data-weather"] });
  }

  if (typeof MutationObserver === "function" && document.body) {
    new MutationObserver(() => {
      void checkEntryGateOnScreen();
    }).observe(document.body, { attributes: true, attributeFilter: ["data-screen"] });
  }
  void checkEntryGateOnScreen();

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
      void openPassportModal("login");
    },
    true,
  );

  window.addEventListener("lumina:passport-changed", () => {
    void buildModal()._refreshModal?.();
    void refreshHeaderIndicators();
  });
}

if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", wireTriggers, { once: true });
  } else {
    wireTriggers();
  }
  window.LuminaPassportUI = { open: openPassportModal };
  window.LuminaAuthGate = { open: openAuthGate, close: closeAuthGate };
}

import { config } from "../config.js";
import { AppError, ServiceUnavailableError } from "../lib/errors.js";

export function normalizeEmail(email: string): string {
  return String(email || "").trim().toLowerCase();
}

export function maskEmail(email: string): string {
  const clean = normalizeEmail(email);
  const at = clean.indexOf("@");
  if (at <= 0) return "***";
  const local = clean.slice(0, at);
  const domain = clean.slice(at + 1);
  const keep = local.length <= 2 ? local.slice(0, 1) : local.slice(0, 2);
  return `${keep}***@${domain}`;
}

export async function sendOtpEmail({
  to,
  code,
  purpose = "register",
}: {
  to: string;
  code: string;
  purpose?: "register" | "login";
}): Promise<{ id: string | null }> {
  if (!config.RESEND_API_KEY) {
    throw new ServiceUnavailableError(
      "email_unavailable",
      "邮箱验证码服务尚未配置，请稍后再试。",
    );
  }
  const title = purpose === "register" ? "完成光影通行证注册" : "登录光影志通行证";
  const html = `
  <div style="font-family:'PingFang SC','Noto Sans SC',sans-serif;max-width:480px;margin:24px auto;padding:28px 30px;background:#faf8f3;border:1px solid #e2ddd2;border-radius:16px;color:#1c262f;">
    <div style="font-size:20px;font-weight:500;letter-spacing:0.04em;margin-bottom:6px;color:#1f4d3e;">光影志 · Lumina Journal</div>
    <p style="font-size:13.5px;color:#54615d;margin:0 0 18px;">${title}</p>
    <div style="padding:16px 20px;background:#ffffff;border:1px solid #ded8cb;border-radius:12px;text-align:center;margin-bottom:16px;">
      <div style="font-size:12px;color:#6c7774;margin-bottom:6px;">您的 6 位邮箱验证码（10 分钟内有效）</div>
      <div style="font-size:30px;font-weight:600;letter-spacing:0.24em;color:#1f4d3e;font-variant-numeric:tabular-nums;">${code}</div>
    </div>
    <p style="font-size:12px;line-height:1.6;color:#6b7672;margin:0;">您的独立加密口令仅在浏览器本地派生密钥，服务端绝不保存原文。若非本人操作，请忽略此邮件。</p>
  </div>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: config.RESEND_FROM,
      to: [normalizeEmail(to)],
      subject: `[光影志] 邮箱验证码：${code}`,
      html,
      text: `您的光影志邮箱验证码为 ${code}（10 分钟内有效）。若非本人操作请忽略。`,
    }),
    signal: AbortSignal.timeout(12_000),
  });

  if (!res.ok) {
    const msg = await res.text().catch(() => "");
    if (res.status === 400 || res.status === 422) {
      throw new AppError(
        400,
        "invalid_email",
        "该邮箱地址无法接收验证码，请使用真实可用的个人邮箱（如 QQ / 163 / Gmail）。",
      );
    }
    throw new AppError(
      502,
      "email_send_failed",
      `验证码邮件发送失败，请稍后重试。（${res.status}${msg ? ": " + msg.slice(0, 80) : ""}）`,
    );
  }
  const data = (await res.json().catch(() => ({}))) as { id?: string };
  return { id: data.id ?? null };
}

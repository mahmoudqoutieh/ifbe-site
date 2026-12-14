// IFBE official email sender — admins only. SMTP: Hostinger (smtp.hostinger.com:465, SSL).
// Settings come from the admin panel (table mail_settings + password in Supabase Vault);
// Edge Function secrets SMTP_USER / SMTP_PASS / SMTP_HOST / SMTP_PORT are used only as a fallback.
import { createClient } from "npm:@supabase/supabase-js@2.45.4";
import nodemailer from "npm:nodemailer@6.9.16";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (b: unknown, status = 200) => new Response(JSON.stringify(b), { status, headers: { ...CORS, "Content-Type": "application/json" } });
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]!));
const EM = /^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/;

function html(text: string) {
  const rtl = /[؀-ۿ]/.test(text);
  const body = esc(text).replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" style="color:#0A7EC2">$1</a>').replace(/\n/g, "<br>");
  return `<!doctype html><html><body style="margin:0;background:#EEF3FA;font-family:Tahoma,Arial,sans-serif">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#EEF3FA;padding:24px 0"><tr><td align="center">
<table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;background:#fff;border-radius:12px;overflow:hidden">
<tr><td style="background:#06235C;padding:18px 24px" align="center"><img src="https://theifbe.com/assets/img/logo-email.png" width="72" height="72" alt="IFBE" style="display:block;border:0">
<div style="color:#fff;font-size:15px;font-weight:bold;margin-top:8px;letter-spacing:.5px">INTERNATIONAL FEDERATION OF BEAUTY EXPERTS</div>
<div style="color:#5CC8F5;font-size:14px;margin-top:2px">الاتحاد الدولي لخبراء التجميل</div></td></tr>
<tr><td style="height:5px;background:linear-gradient(90deg,#1E6FD9,#29A9E8,#F28A1B,#E0261B)"></td></tr>
<tr><td dir="${rtl ? "rtl" : "ltr"}" style="padding:28px 30px;color:#1B2A44;font-size:15px;line-height:1.8;text-align:${rtl ? "right" : "left"}">${body}</td></tr>
<tr><td style="background:#F4F7FC;padding:14px 24px;color:#55627E;font-size:12px" align="center">theifbe.com · info@theifbe.com · +962 7 9711 1173</td></tr>
</table></td></tr></table></body></html>`;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ error: "method_not_allowed" }, 405);
  const auth = req.headers.get("Authorization") || "";
  const url = Deno.env.get("SUPABASE_URL")!;
  const caller = createClient(url, Deno.env.get("SUPABASE_ANON_KEY")!, { global: { headers: { Authorization: auth } } });
  const { data: isAdmin } = await caller.rpc("is_admin");
  if (isAdmin !== true) return json({ error: "not_admin" }, 403);

  const admin = createClient(url, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const { data: cfg } = await admin.rpc("get_mail_config");
  const user = (cfg?.user as string) || Deno.env.get("SMTP_USER"), pass = (cfg?.pass as string) || Deno.env.get("SMTP_PASS");
  if (!user || !pass) return json({ error: "smtp_not_configured" }, 500);
  const host = (cfg?.host as string) || Deno.env.get("SMTP_HOST") || "smtp.hostinger.com";
  const port = Number(cfg?.port || Deno.env.get("SMTP_PORT") || 465);
  const { data: { user: me } } = await caller.auth.getUser();

  let body: { to?: string[]; subject?: string; text?: string; fromName?: string; test?: boolean };
  try { body = await req.json(); } catch { return json({ error: "bad_json" }, 400); }
  if (body.test) {
    body.to = [me?.email || user];
    body.subject = "IFBE — رسالة تجريبية / Test email";
    body.text = "تم ربط البريد الرسمي بنجاح ✓\nThe official email is connected successfully.\n\nhttps://theifbe.com";
  }
  const to = [...new Set((body.to || []).map((s) => String(s).trim()).filter((s) => EM.test(s)))].slice(0, 500);
  const subject = String(body.subject || "").slice(0, 300), text = String(body.text || "").slice(0, 20000);
  if (!to.length || !subject || !text) return json({ error: "missing_fields" }, 400);

  const tx = nodemailer.createTransport({ host, port, secure: port === 465, auth: { user, pass } });
  try { await tx.verify(); } catch (e) { return json({ error: "smtp_login_failed", detail: String((e as Error).message || e).slice(0, 200) }, 502); }
  const from = `"${String(cfg?.from_name || body.fromName || "IFBE").replace(/"/g, "")}" <${user}>`;
  const h = html(text);
  let sent = 0; const failed: { to: string; error: string }[] = [];
  for (const addr of to) {
    try { await tx.sendMail({ from, to: addr, subject, text, html: h }); sent++; }
    catch (e) { failed.push({ to: addr, error: String((e as Error).message || e).slice(0, 200) }); }
  }
  const id = "EM-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  await admin.from("emails").insert({ id, data: { id, date: new Date().toISOString(), by: me?.email || "", to, subject, text, test: !!body.test, sent, failed: failed.length, errors: failed.slice(0, 20) } });
  if (!sent && failed.length) return json({ error: failed[0].error, sent, failed: failed.length }, 502);
  return json({ sent, failed: failed.length, errors: failed });
});

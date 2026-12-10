// Sends a website enquiry through the Zoho Mail mailbox over SMTP.
// Settings come from environment variables (see .env.example).
import nodemailer from 'nodemailer';

const LIMITS = { name: 120, company: 160, email: 200, phone: 40, message: 5000, page: 300 };
const NEEDS = ['3D Tekla model', 'Steel detailing', 'Shop drawings', 'GA & erection', 'Assembly & parts', 'Material take-off'];

let transport;
function getTransport() {
  const { ZOHO_USER, ZOHO_PASS } = process.env;
  if (!ZOHO_USER || !ZOHO_PASS) throw Object.assign(new Error('Email is not configured: set ZOHO_USER and ZOHO_PASS'), { status: 500 });
  transport ??= nodemailer.createTransport({
    host: process.env.ZOHO_HOST || 'smtp.zoho.in',
    port: Number(process.env.ZOHO_PORT || 465),
    secure: true,
    auth: { user: ZOHO_USER, pass: ZOHO_PASS },
    connectionTimeout: 10000, greetingTimeout: 10000, socketTimeout: 15000
  });
  return transport;
}

const clean = (v, max) => String(v ?? '').replace(/\r/g, '').trim().slice(0, max);
const oneLine = (v, max) => clean(v, max).replace(/\s+/g, ' ');
const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Returns { status, body } so both the Vercel function and the local dev server can use it.
export async function handleEnquiry(input) {
  const d = input && typeof input === 'object' ? input : {};
  if (d._honey) return { status: 200, body: { ok: true } }; // spam bot: pretend success, send nothing

  const name = oneLine(d.name, LIMITS.name);
  const email = oneLine(d.email, LIMITS.email);
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { status: 400, body: { ok: false, error: 'Please add your name and a valid email address.' } };
  }
  const company = oneLine(d.company, LIMITS.company);
  const phone = oneLine(d.phone, LIMITS.phone);
  const message = clean(d.message, LIMITS.message);
  const page = oneLine(d.page, LIMITS.page);
  const needs = (Array.isArray(d.needs) ? d.needs : []).filter((n) => NEEDS.includes(n));

  const rows = [
    ['Name', name], ['Company', company], ['Email', email], ['Phone', phone],
    ['Services needed', needs.join(', ')], ['Message', message], ['Sent from', page]
  ];
  const text = rows.map(([k, v]) => `${k}: ${v || '-'}`).join('\n');
  const html = `<h2 style="font-family:Arial,sans-serif;color:#0b2150">New website enquiry</h2>
<table cellpadding="8" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">
${rows.map(([k, v]) => `<tr><th align="left" valign="top" style="border:1px solid #ddd;background:#f4f6fa;white-space:nowrap">${k}</th><td style="border:1px solid #ddd;white-space:pre-wrap">${esc(v || '-')}</td></tr>`).join('\n')}
</table>`;

  const from = process.env.ZOHO_USER;
  await getTransport().sendMail({
    from: { name: 'Bedrock Website', address: from },
    to: process.env.MAIL_TO || from,
    replyTo: { name, address: email },
    subject: `New website enquiry from ${name}${company ? ` (${company})` : ''}`,
    text, html
  });
  return { status: 200, body: { ok: true } };
}

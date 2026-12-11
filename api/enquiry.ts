/**
 * POST /api/enquiry — Vercel serverless function (Node.js runtime, Web request/response signature).
 *
 * Receives the patient enquiry form as multipart/form-data, validates every field and any attached
 * medical reports, and emails it to the team over SMTP, with the files attached and Reply-To set to
 * the patient. Responds with JSON: { received: true } only after the mail server accepts the message.
 *
 * Configuration (Vercel → Project → Settings → Environment Variables), never committed:
 *   SMTP_HOST, SMTP_PORT (465 or 587), SMTP_USER, SMTP_PASS   e.g. smtp.gmail.com / 465 / the Gmail address / a Gmail app password
 *   ENQUIRY_TO   (optional) where enquiries go; defaults to the business email
 *   ENQUIRY_FROM (optional) sender address; defaults to SMTP_USER
 */
import nodemailer from 'nodemailer';

/** Keep in step with src/data/enquiry.ts (the browser checks the same limits first). */
export const LIMITS = {
  maxFiles: 5,
  totalBytes: 4 * 1024 * 1024,
  /** Vercel rejects bodies over 4.5 MB; the form fields add a little on top of the files. */
  maxBodyBytes: Math.floor(4.5 * 1024 * 1024),
  extensions: ['pdf', 'jpg', 'jpeg', 'png', 'webp', 'heic', 'heif', 'doc', 'docx'],
  perWindow: 5,
  windowMs: 10 * 60 * 1000,
} as const;

const DEFAULT_TO = 'emjaymeditrip@gmail.com';
const EMAIL = /^[^\s@<>()",;:]{1,64}@[^\s@<>()",;:]+\.[^\s@<>()",;:]{2,}$/;
const PHONE = /^\+(?=(?:\D*\d){7,15}\D*$)[1-9][0-9 ()-]{6,22}$/;

export type Attachment = { filename: string; content: Buffer; contentType?: string };
export type Mail = { to: string; from: string; replyTo: string; subject: string; text: string; html: string; attachments: Attachment[] };
export type Env = Record<string, string | undefined>;
export type Deps = { env: Env; send: (mail: Mail, env: Env) => Promise<void>; now?: () => number };

export type Enquiry = {
  name: string; email: string; phone: string; country: string; countryName: string;
  specialty: string; specialtyName: string; message: string; language: string; files: File[];
};

class InputError extends Error {}

const json = (status: number, body: Record<string, unknown>): Response =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });

/** Single-line text with control characters removed (also blocks header injection in the subject). */
function clean(value: FormDataEntryValue | null, max: number, required = true): string {
  const text = typeof value === 'string' ? value.replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, '').trim() : '';
  if (required && !text) throw new InputError('missing field');
  if (text.length > max) throw new InputError('field too long');
  return text;
}

function oneLine(text: string): string {
  return text.replace(/[\r\n]+/g, ' ');
}

export function escapeHtml(text: string): string {
  return text.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

function safeFilename(name: string, index: number): string {
  const base = name.normalize('NFKC').replace(/[^\p{L}\p{N}._ -]/gu, '_').replace(/^\.+/, '').slice(-100);
  return base || 'attachment-' + (index + 1);
}

export function checkFiles(entries: FormDataEntryValue[]): File[] {
  const files = entries.filter((entry): entry is File => typeof entry !== 'string' && entry.size > 0);
  if (files.length > LIMITS.maxFiles) throw new InputError('too many files');
  if (files.reduce((sum, file) => sum + file.size, 0) > LIMITS.totalBytes) throw new InputError('files too large');
  const allowed: readonly string[] = LIMITS.extensions;
  for (const file of files) {
    const ext = file.name.split('.').pop()?.toLowerCase() ?? '';
    if (!allowed.includes(ext)) throw new InputError('file type not allowed');
  }
  return files;
}

export function parseEnquiry(data: FormData): Enquiry {
  if (clean(data.get('consent'), 10) !== 'yes') throw new InputError('consent required');
  const email = clean(data.get('email'), 254);
  if (!EMAIL.test(email)) throw new InputError('invalid email');
  const phone = clean(data.get('phone'), 24);
  if (!PHONE.test(phone)) throw new InputError('invalid phone');
  const country = clean(data.get('country'), 2).toUpperCase();
  if (!/^[A-Z]{2}$/.test(country)) throw new InputError('invalid country');
  const specialty = clean(data.get('specialty'), 60);
  if (!/^[a-z0-9-]+$/.test(specialty)) throw new InputError('invalid specialty');
  const language = clean(data.get('language'), 5, false) || 'en';
  if (!/^[a-z]{2}$/.test(language)) throw new InputError('invalid language');
  let countryName = country;
  try { countryName = new Intl.DisplayNames(['en'], { type: 'region' }).of(country) ?? country; } catch { /* keep the code */ }
  return {
    name: clean(data.get('name'), 120),
    email, phone, country, countryName, specialty,
    specialtyName: clean(data.get('specialtyName'), 120, false) || specialty,
    message: typeof data.get('message') === 'string' ? String(data.get('message')).trim().slice(0, 2000) : '',
    language,
    files: checkFiles(data.getAll('attachments')),
  };
}

const LANGUAGE_NAMES: Record<string, string> = { en: 'English', ar: 'Arabic (/ar page)', ru: 'Russian (/ru page)' };

export async function buildMail(enquiry: Enquiry, env: Env): Promise<Mail> {
  if (!enquiry.message) throw new InputError('missing message');
  const rows: [string, string][] = [
    ['Name', enquiry.name], ['Email', enquiry.email], ['Phone / WhatsApp', enquiry.phone],
    ['Country', enquiry.countryName + ' (' + enquiry.country + ')'], ['Specialty', enquiry.specialtyName],
    ['Website language', LANGUAGE_NAMES[enquiry.language] ?? enquiry.language],
    ['Attachments', enquiry.files.length ? enquiry.files.map((f) => f.name + ' (' + Math.ceil(f.size / 1024) + ' KB)').join(', ') : 'None'],
  ];
  const text = ['New patient enquiry from the website', '', ...rows.map(([k, v]) => k + ': ' + v), '', 'Message:', enquiry.message].join('\n');
  const html = '<h2 style="font-family:sans-serif">New patient enquiry</h2><table style="font-family:sans-serif;border-collapse:collapse">'
    + rows.map(([k, v]) => '<tr><th align="left" style="padding:4px 12px 4px 0;vertical-align:top">' + escapeHtml(k) + '</th><td style="padding:4px 0">' + escapeHtml(v) + '</td></tr>').join('')
    + '</table><h3 style="font-family:sans-serif">Message</h3><p style="font-family:sans-serif;white-space:pre-wrap">' + escapeHtml(enquiry.message) + '</p>';
  const attachments = await Promise.all(enquiry.files.map(async (file, i): Promise<Attachment> => ({
    filename: safeFilename(file.name, i), content: Buffer.from(await file.arrayBuffer()), contentType: file.type || undefined,
  })));
  return {
    to: env.ENQUIRY_TO || DEFAULT_TO,
    from: '"Emjay Meditrip website" <' + (env.ENQUIRY_FROM || env.SMTP_USER) + '>',
    replyTo: '"' + oneLine(enquiry.name).replace(/["\\]/g, '') + '" <' + enquiry.email + '>',
    subject: oneLine('New enquiry: ' + enquiry.name + ' (' + enquiry.countryName + ') – ' + enquiry.specialtyName).slice(0, 200),
    text, html, attachments,
  };
}

export function isConfigured(env: Env): boolean {
  return Boolean(env.SMTP_HOST && env.SMTP_USER && env.SMTP_PASS);
}

/** Sends through the configured SMTP server; resolves only once the server accepts the message. */
export async function sendSmtp(mail: Mail, env: Env): Promise<void> {
  const port = Number(env.SMTP_PORT || 465);
  const transport = nodemailer.createTransport({
    host: env.SMTP_HOST, port, secure: port === 465,
    auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
    connectionTimeout: 10_000, greetingTimeout: 10_000, socketTimeout: 20_000,
  });
  await transport.sendMail(mail);
}

/* Best-effort per-instance rate limit (serverless instances do not share memory). */
const hits = new Map<string, number[]>();
function rateLimited(key: string, now: number): boolean {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < LIMITS.windowMs);
  const limited = recent.length >= LIMITS.perWindow;
  hits.set(key, limited ? recent : [...recent, now]);
  if (hits.size > 5000) hits.clear();
  return limited;
}

export async function handleEnquiry(request: Request, deps: Deps): Promise<Response> {
  const { env, send } = deps;
  const now = deps.now?.() ?? Date.now();
  const origin = request.headers.get('origin');
  if (!origin || origin !== new URL(request.url).origin) return json(403, { received: false, error: 'forbidden' });
  if (!(request.headers.get('content-type') ?? '').startsWith('multipart/form-data')) return json(415, { received: false, error: 'unsupported_media_type' });
  if (Number(request.headers.get('content-length') ?? 0) > LIMITS.maxBodyBytes) return json(413, { received: false, error: 'too_large' });
  const ip = (request.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || 'unknown';
  if (rateLimited(ip, now)) return json(429, { received: false, error: 'rate_limited' });
  if (!isConfigured(env)) return json(503, { received: false, error: 'not_configured' });

  let data: FormData;
  try { data = await request.formData(); } catch { return json(400, { received: false, error: 'invalid_form' }); }
  // Honeypot: bots fill the hidden field. Answer as if accepted so they learn nothing.
  if (typeof data.get('_website') === 'string' && String(data.get('_website')).trim()) return json(200, { received: true });

  let mail: Mail;
  try {
    mail = await buildMail(parseEnquiry(data), env);
  } catch (error) {
    if (error instanceof InputError) return json(422, { received: false, error: 'invalid_input', detail: error.message });
    throw error;
  }
  try {
    await send(mail, env);
  } catch (error) {
    // Log the failure without any personal or medical details.
    console.error('enquiry: mail delivery failed:', error instanceof Error ? error.message : 'unknown error');
    return json(502, { received: false, error: 'delivery_failed' });
  }
  return json(200, { received: true });
}

export async function POST(request: Request): Promise<Response> {
  return handleEnquiry(request, { env: process.env, send: sendSmtp });
}

export function GET(): Response {
  return json(405, { received: false, error: 'method_not_allowed', configured: isConfigured(process.env) });
}

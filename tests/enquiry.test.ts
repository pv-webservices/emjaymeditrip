/** Tests for the enquiry email endpoint (api/enquiry.ts). Run with `npm test`. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { handleEnquiry, LIMITS, escapeHtml, type Mail } from '../api/enquiry.ts';

const ORIGIN = 'https://www.emjaymeditrip.com';
const ENV = { SMTP_HOST: 'smtp.example.test', SMTP_USER: 'site@example.test', SMTP_PASS: 'test-only', ENQUIRY_TO: 'team@example.test' };

function validForm(): FormData {
  const form = new FormData();
  form.set('name', 'Amina Yusuf');
  form.set('email', 'amina@example.com');
  form.set('phone', '+971 50 123 4567');
  form.set('country', 'AE');
  form.set('specialty', 'heart-transplant');
  form.set('specialtyName', 'Heart Transplant');
  form.set('message', 'My son needs a heart transplant review.\n<b>Thanks</b>');
  form.set('consent', 'yes');
  form.set('language', 'ar');
  form.set('_website', '');
  return form;
}

let ip = 0;
function request(form: FormData, headers: Record<string, string> = {}): Request {
  ip += 1; // a fresh client address per test, so the rate limit never interferes
  const req = new Request(ORIGIN + '/api/enquiry', { method: 'POST', body: form });
  const merged = new Headers(req.headers);
  merged.set('origin', ORIGIN);
  merged.set('x-forwarded-for', '203.0.113.' + ip);
  for (const [key, value] of Object.entries(headers)) merged.set(key, value);
  return new Request(req, { headers: merged });
}

function recorder(): { sent: Mail[]; send: (mail: Mail) => Promise<void> } {
  const sent: Mail[] = [];
  return { sent, send: async (mail) => { sent.push(mail); } };
}

test('emails a valid enquiry and replies to the patient', async () => {
  const { sent, send } = recorder();
  const response = await handleEnquiry(request(validForm()), { env: ENV, send });
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { received: true });
  assert.equal(sent.length, 1);
  const mail = sent[0];
  assert.equal(mail.to, 'team@example.test');
  assert.match(mail.replyTo, /amina@example\.com/);
  assert.match(mail.subject, /Amina Yusuf \(United Arab Emirates\) – Heart Transplant/);
  assert.match(mail.text, /Website language: Arabic/);
  assert.ok(mail.html.includes('&lt;b&gt;Thanks&lt;/b&gt;'), 'message HTML is escaped');
});

test('ignores uploaded files and never forwards them', async () => {
  const { sent, send } = recorder();
  const form = validForm();
  form.append('attachments', new File(['x'], 'script.exe'));
  const response = await handleEnquiry(request(form), { env: ENV, send });
  assert.equal(response.status, 200);
  assert.ok(!('attachments' in sent[0]));
  assert.ok(!sent[0].text.includes('script.exe'));
});

test('rejects requests from another origin', async () => {
  const { sent, send } = recorder();
  const response = await handleEnquiry(request(validForm(), { origin: 'https://evil.example' }), { env: ENV, send });
  assert.equal(response.status, 403);
  assert.equal(sent.length, 0);
});

test('reports 503 when SMTP is not configured', async () => {
  const { send } = recorder();
  const response = await handleEnquiry(request(validForm()), { env: {}, send });
  assert.equal(response.status, 503);
  assert.equal((await response.json()).error, 'not_configured');
});

test('silently drops honeypot submissions', async () => {
  const { sent, send } = recorder();
  const form = validForm();
  form.set('_website', 'http://spam.example');
  const response = await handleEnquiry(request(form), { env: ENV, send });
  assert.equal(response.status, 200);
  assert.equal(sent.length, 0);
});

test('rejects missing consent, bad email, bad phone and missing message', async () => {
  for (const [field, value] of [['consent', ''], ['email', 'not-an-email'], ['phone', '12345'], ['message', ' ']]) {
    const { sent, send } = recorder();
    const form = validForm();
    form.set(field, value);
    const response = await handleEnquiry(request(form), { env: ENV, send });
    assert.equal(response.status, 422, field);
    assert.equal(sent.length, 0, field);
  }
});

test('rejects a request body larger than the form can produce', async () => {
  const { sent, send } = recorder();
  const oversized = request(validForm(), { 'content-length': String(LIMITS.maxBodyBytes + 1) });
  const response = await handleEnquiry(oversized, { env: ENV, send });
  assert.equal(response.status, 413);
  assert.equal(sent.length, 0);
});

test('the longest allowed enquiry fits inside the body limit', async () => {
  const form = validForm();
  form.set('name', 'ن'.repeat(120));
  form.set('message', '漢'.repeat(2000));
  const size = (await new Response(form).arrayBuffer()).byteLength;
  assert.ok(size < LIMITS.maxBodyBytes, size + ' bytes');
});

test('strips line breaks from the subject (no header injection)', async () => {
  const { sent, send } = recorder();
  const form = validForm();
  form.set('specialtyName', 'Cardiology\r\nBcc: victim@example.com');
  await handleEnquiry(request(form), { env: ENV, send });
  assert.ok(!/[\r\n]/.test(sent[0].subject));
});

test('returns 502 when the mail server refuses the message', async () => {
  const original = console.error;
  console.error = () => {};
  try {
    const response = await handleEnquiry(request(validForm()), { env: ENV, send: async () => { throw new Error('auth failed'); } });
    assert.equal(response.status, 502);
  } finally {
    console.error = original;
  }
});

test('rate-limits repeated submissions from one address', async () => {
  const { send } = recorder();
  const statuses: number[] = [];
  for (let i = 0; i <= LIMITS.perWindow; i += 1) {
    const response = await handleEnquiry(request(validForm(), { 'x-forwarded-for': '198.51.100.7' }), { env: ENV, send, now: () => 1_000 });
    statuses.push(response.status);
  }
  assert.equal(statuses.at(-1), 429);
  assert.ok(statuses.slice(0, -1).every((status) => status === 200));
});

test('escapeHtml escapes markup characters', () => {
  assert.equal(escapeHtml('<a href="x">&\'</a>'), '&lt;a href=&quot;x&quot;&gt;&amp;&#39;&lt;/a&gt;');
});

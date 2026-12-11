/**
 * Shared handler for the enquiry and partner forms (form[data-enquiry]).
 * - "direct" mode: the visitor picks WhatsApp or Email (submit buttons with data-channel) and the
 *   message opens pre-filled in that app. No server needed.
 * - "api" mode: multipart POST /api/enquiry (api/enquiry.ts), which emails the enquiry and any attached
 *   files to the team. Status text comes from the form's data-msg-* attributes, in the page language.
 * Message lines are built from every control with a data-label, in document order.
 */
import { ATTACHMENT_LIMITS } from '../data/enquiry';

type Channel = 'whatsapp' | 'email';
type ApiMessages = { sending: string; success: string; error: string; tooLarge: string; tooMany: string; badType: string };

const SUCCESS_API = 'Your enquiry has been received. Our team will contact you about next steps.';
const SUCCESS: Record<Channel, string> = {
  whatsapp: 'WhatsApp has opened with your message. Press send in WhatsApp to share it with our team.',
  email: 'Your email app has opened with your message. Press send to share it with our team.',
};
const ERROR_API = 'We could not confirm receipt of your enquiry. Your details are still here. Try again or contact us on WhatsApp.';
const ERROR_SPAM = 'Your message could not be sent. Please contact our team on WhatsApp or email.';
const FALLBACK_WHATSAPP = 'https://wa.me/918699903616';

function controlText(control: Element, value: string): string {
  if (control instanceof HTMLSelectElement) return [...control.options].find((option) => option.value === value)?.text ?? value;
  return value;
}

/** "Label: value" lines for every labelled control; checkbox groups are joined. */
function messageLines(form: HTMLFormElement): string[] {
  const data = new FormData(form);
  const seen = new Set<string>();
  const lines: string[] = [];
  for (const control of form.querySelectorAll<HTMLElement>('[data-label][name]')) {
    const name = control.getAttribute('name') ?? '';
    if (seen.has(name)) continue;
    seen.add(name);
    const values = data.getAll(name).map((value) => controlText(control, String(value).trim())).filter(Boolean);
    if (values.length) lines.push(control.dataset.label + ': ' + values.join(', '));
  }
  return lines;
}

function directUrl(form: HTMLFormElement, channel: Channel): string {
  const intro = form.dataset.intro ?? 'Hello Emjay Meditrip,';
  const body = [intro, '', ...messageLines(form)].join('\n');
  if (channel === 'email') {
    const subject = form.dataset.subject ?? 'Website enquiry';
    return 'mailto:' + (form.dataset.email ?? '') + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  }
  return (form.dataset.whatsapp ?? FALLBACK_WHATSAPP) + '?text=' + encodeURIComponent(body);
}

function openDirect(url: string, channel: Channel): void {
  if (channel === 'email') {
    location.href = url;
    return;
  }
  // 'noopener' would make window.open return null, so detach the opener manually instead.
  const opened = window.open(url, '_blank');
  if (opened) opened.opener = null;
  else location.href = url;
}

function apiMessages(form: HTMLFormElement): ApiMessages {
  const d = form.dataset;
  return {
    sending: d.msgSending ?? 'Sending…', success: d.msgSuccess ?? SUCCESS_API, error: d.msgError ?? ERROR_API,
    tooLarge: d.msgTooLarge ?? 'Your files are too large.', tooMany: d.msgTooMany ?? 'Too many files.', badType: d.msgBadType ?? 'Unsupported file type.',
  };
}

/** Returns an error message if the attached files break the limits, otherwise null. */
function attachmentProblem(form: HTMLFormElement, messages: ApiMessages): string | null {
  const input = form.querySelector<HTMLInputElement>('input[type="file"]');
  const files = input?.files ? [...input.files] : [];
  const allowed: readonly string[] = ATTACHMENT_LIMITS.extensions;
  if (files.length > ATTACHMENT_LIMITS.maxFiles) return messages.tooMany;
  if (files.some((file) => !allowed.includes(file.name.split('.').pop()?.toLowerCase() ?? ''))) return messages.badType;
  if (files.reduce((sum, file) => sum + file.size, 0) > ATTACHMENT_LIMITS.totalBytes) return messages.tooLarge;
  return null;
}

async function sendToApi(form: HTMLFormElement): Promise<void> {
  const body = new FormData(form);
  // The team reads enquiries in English, so send the English specialty name alongside its value.
  const specialty = form.elements.namedItem('specialty');
  if (specialty instanceof HTMLSelectElement) body.set('specialtyName', specialty.selectedOptions[0]?.dataset.en ?? specialty.value);
  body.set('form', form.dataset.subject ?? 'enquiry');
  const response = await fetch('/api/enquiry', {
    method: 'POST',
    headers: { Accept: 'application/json' },
    credentials: 'same-origin',
    redirect: 'error',
    body,
    signal: AbortSignal.timeout(30000),
  });
  if (!response.ok || !(response.headers.get('content-type') ?? '').startsWith('application/json')) throw new Error('Bad response');
  const result: unknown = await response.json();
  if (!(result && typeof result === 'object' && (result as { received?: unknown }).received === true)) throw new Error('Not received');
}

function setStatus(status: HTMLElement, text: string, state: 'success' | 'error'): void {
  status.textContent = text;
  status.dataset.state = state;
}

/** Checkbox groups marked data-required-group need at least one ticked box. */
function syncGroup(group: Element): void {
  const boxes = [...group.querySelectorAll<HTMLInputElement>('input[type="checkbox"]')];
  boxes[0]?.setCustomValidity(boxes.some((box) => box.checked) ? '' : 'Please choose at least one option.');
}

function groupsValid(form: HTMLFormElement): boolean {
  form.querySelectorAll('[data-required-group]').forEach(syncGroup);
  return form.reportValidity();
}

function preselectSpecialty(form: HTMLFormElement): void {
  const specialty = form.elements.namedItem('specialty');
  const selection = new URLSearchParams(location.search).get('specialty');
  if (selection && specialty instanceof HTMLSelectElement && [...specialty.options].some((o) => o.value === selection)) specialty.value = selection;
}

for (const form of document.querySelectorAll<HTMLFormElement>('form[data-enquiry]')) {
  const mode = form.dataset.enquiry;
  const fields = form.querySelector('fieldset');
  const status = form.querySelector<HTMLElement>('.form-status');
  const buttons = [...form.querySelectorAll<HTMLButtonElement>('button[type="submit"]')];
  if (!fields || !status || !buttons.length) continue;
  preselectSpecialty(form);
  form.addEventListener('change', (event) => {
    const group = event.target instanceof HTMLInputElement ? event.target.closest('[data-required-group]') : null;
    if (group) syncGroup(group);
  });
  // Validate groups right before the browser's own constraint check runs on submit.
  for (const button of buttons) button.addEventListener('click', () => form.querySelectorAll('[data-required-group]').forEach(syncGroup));

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (buttons.some((button) => button.disabled) || !groupsValid(form)) return;
    if (String(new FormData(form).get('_website') ?? '')) return setStatus(status, ERROR_SPAM, 'error');

    if (mode !== 'api') {
      const submitter = (event as SubmitEvent).submitter as HTMLButtonElement | null;
      const channel: Channel = submitter?.dataset.channel === 'email' ? 'email' : 'whatsapp';
      openDirect(directUrl(form, channel), channel);
      setStatus(status, SUCCESS[channel], 'success');
      return;
    }

    const messages = apiMessages(form);
    const fileProblem = attachmentProblem(form, messages);
    if (fileProblem) return setStatus(status, fileProblem, 'error');
    const button = buttons[0];
    const buttonText = button.querySelector('span');
    const idleText = buttonText?.textContent ?? '';
    button.disabled = true;
    form.setAttribute('aria-busy', 'true');
    status.textContent = '';
    delete status.dataset.state;
    if (buttonText) buttonText.textContent = messages.sending;
    try {
      await sendToApi(form);
      form.reset();
      setStatus(status, messages.success, 'success');
    } catch {
      setStatus(status, messages.error, 'error');
    } finally {
      form.removeAttribute('aria-busy');
      if (buttonText) buttonText.textContent = idleText;
      button.disabled = false;
    }
  });
  fields.disabled = false;
}

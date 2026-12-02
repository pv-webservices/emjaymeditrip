type EnquiryValues = Record<string, string>;

const SUCCESS_API = 'Your enquiry has been received. Our team will contact you about next steps.';
const SUCCESS_WA = 'WhatsApp has opened with your enquiry. Press send in WhatsApp to share it with our team.';
const ERROR_API = 'We could not confirm receipt of your enquiry. Your details are still here. Try again or call our team.';
const ERROR_SPAM = 'Your enquiry could not be sent. Please call our team for assistance.';

function optionLabel(form: HTMLFormElement, name: string, value: string): string {
  const select = form.elements.namedItem(name);
  if (!(select instanceof HTMLSelectElement)) return value;
  return [...select.options].find((option) => option.value === value)?.text ?? value;
}

function whatsappUrl(form: HTMLFormElement, base: string, values: EnquiryValues): string {
  const lines = [
    'Hello Emjay Meditrip, I would like a free medical opinion.',
    '',
    'Name: ' + values.name,
    'Email: ' + values.email,
    'Phone: ' + values.phone,
    'Country: ' + optionLabel(form, 'country', values.country),
    'Specialty: ' + optionLabel(form, 'specialty', values.specialty),
    'Message: ' + values.message,
  ];
  return base + '?text=' + encodeURIComponent(lines.join('\n'));
}

async function sendToApi(values: EnquiryValues): Promise<void> {
  const response = await fetch('/api/enquiry', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    credentials: 'same-origin',
    redirect: 'error',
    body: JSON.stringify(values),
    signal: AbortSignal.timeout(12000),
  });
  if (!response.ok || !(response.headers.get('content-type') ?? '').startsWith('application/json')) throw new Error('Bad response');
  const result: unknown = await response.json();
  if (!(result && typeof result === 'object' && (result as { received?: unknown }).received === true)) throw new Error('Not received');
}

function setStatus(status: HTMLElement, text: string, state: 'success' | 'error'): void {
  status.textContent = text;
  status.dataset.state = state;
}

for (const form of document.querySelectorAll<HTMLFormElement>('form[data-enquiry]')) {
  const mode = form.dataset.enquiry;
  const fields = form.querySelector('fieldset');
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  const status = form.querySelector<HTMLElement>('.form-status');
  if (!fields || !button || !status) continue;
  const buttonText = button.querySelector('span');
  const idleText = buttonText?.textContent ?? '';

  const specialty = form.elements.namedItem('specialty');
  const selection = new URLSearchParams(location.search).get('specialty');
  if (selection && specialty instanceof HTMLSelectElement && [...specialty.options].some((o) => o.value === selection)) specialty.value = selection;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (button.disabled || !form.reportValidity()) return;
    const values = Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, String(v).trim()])) as EnquiryValues;
    if (values._website) return setStatus(status, ERROR_SPAM, 'error');

    if (mode === 'whatsapp') {
      const url = whatsappUrl(form, form.dataset.whatsapp ?? 'https://wa.me/918699903616', values);
      // 'noopener' would make window.open return null, so detach the opener manually instead.
      const opened = window.open(url, '_blank');
      if (opened) opened.opener = null;
      else location.href = url;
      setStatus(status, SUCCESS_WA, 'success');
      return;
    }

    button.disabled = true;
    form.setAttribute('aria-busy', 'true');
    status.textContent = '';
    delete status.dataset.state;
    if (buttonText) buttonText.textContent = 'Sending enquiry…';
    try {
      await sendToApi(values);
      form.reset();
      setStatus(status, SUCCESS_API, 'success');
    } catch {
      setStatus(status, ERROR_API, 'error');
    } finally {
      form.removeAttribute('aria-busy');
      if (buttonText) buttonText.textContent = idleText;
      button.disabled = false;
    }
  });
  fields.disabled = false;
}

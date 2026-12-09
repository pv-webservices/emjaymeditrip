/**
 * Website translator built on the Google Translate element.
 * The chosen language is stored in Google's own "googtrans" cookie; the Google script is only
 * downloaded once a visitor picks a language other than English, so English pages stay fast.
 */
const COOKIE = 'googtrans';
const SCRIPT_SRC = 'https://translate.google.com/translate_a/element.js?cb=emjayTranslateInit';

type TranslateWindow = Window & {
  emjayTranslateInit?: () => void;
  google?: { translate?: { TranslateElement: new (options: object, id: string) => unknown } };
};

function currentLanguage(): string {
  const match = document.cookie.match(/(?:^|;\s*)googtrans=\/[^/]*\/([^;]+)/);
  return match ? decodeURIComponent(match[1]) : 'en';
}

function writeCookie(value: string, maxAge: number): void {
  const base = COOKIE + '=' + value + '; path=/; max-age=' + maxAge + '; SameSite=Lax';
  document.cookie = base;
  // Google also reads the cookie on the parent domain (e.g. .emjaymeditrip.com).
  const host = location.hostname;
  if (host.includes('.') && !/^\d+(\.\d+){3}$/.test(host)) document.cookie = base + '; domain=.' + host.replace(/^www\./, '');
}

function loadGoogleTranslate(): void {
  const win = window as TranslateWindow;
  if (document.querySelector('script[data-google-translate]')) return;
  const holder = document.createElement('div');
  holder.id = 'google_translate_element';
  holder.hidden = true;
  document.body.append(holder);
  win.emjayTranslateInit = () => {
    const Element = win.google?.translate?.TranslateElement;
    if (Element) new Element({ pageLanguage: 'en', autoDisplay: false }, 'google_translate_element');
  };
  const script = document.createElement('script');
  script.src = SCRIPT_SRC;
  script.async = true;
  script.dataset.googleTranslate = '';
  document.head.append(script);
}

const pickers = [...document.querySelectorAll<HTMLSelectElement>('[data-lang-picker]')];
const offered = new Set(pickers.flatMap((picker) => [...picker.options].map((option) => option.value)));
let active = currentLanguage();
// A language chosen before the list was shortened falls back to the English default.
if (pickers.length && !offered.has(active)) {
  writeCookie('', 0);
  active = 'en';
}
for (const picker of pickers) {
  picker.value = active;
  picker.addEventListener('change', () => {
    const language = picker.value;
    if (language === 'en') writeCookie('', 0);
    else writeCookie('/en/' + language, 60 * 60 * 24 * 365);
    location.reload();
  });
}
if (active !== 'en') loadGoogleTranslate();

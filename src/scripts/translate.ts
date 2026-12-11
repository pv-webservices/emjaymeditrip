/**
 * Website translator built on the Google Translate element.
 * - The chosen language is stored in Google's own "googtrans" cookie; the Google script is only downloaded
 *   once a visitor picks a language other than English, so English pages stay fast.
 * - Arabic and Russian have hand-translated homepages (/ar, /ru). Picking one of them on the homepage opens
 *   that page; on those pages the cookie is set so the inner (English) pages are machine-translated.
 * - The Google element runs an inline script in a sandboxed frame, so the CSP needs 'unsafe-inline' in script-src.
 */
import { localizedHomes } from '../data/languages';

const COOKIE = 'googtrans';
const SCRIPT_SRC = 'https://translate.google.com/translate_a/element.js?cb=emjayTranslateInit';
const ONE_YEAR = 60 * 60 * 24 * 365;

type TranslateWindow = Window & {
  emjayTranslateInit?: () => void;
  google?: { translate?: { TranslateElement: new (options: object, id: string) => unknown } };
};

function cookieLanguage(): string {
  const match = document.cookie.match(/(?:^|;\s*)googtrans=\/[^/]*\/([^;]+)/);
  return match ? decodeURIComponent(match[1]) : 'en';
}

function writeCookie(value: string, maxAge: number): void {
  const base = COOKIE + '=' + value + '; path=/; max-age=' + maxAge + '; SameSite=Lax';
  document.cookie = base;
  // Google also reads the cookie on the parent domain (e.g. .emjaymeditrip.com), so keep both in step.
  const host = location.hostname;
  if (host.includes('.') && !/^\d+(\.\d+){3}$/.test(host)) document.cookie = base + '; domain=.' + host.replace(/^www\./, '');
}

function setLanguage(language: string): void {
  if (language === 'en') writeCookie('', 0);
  else writeCookie('/en/' + language, ONE_YEAR);
}

function homeFor(language: string): string | undefined {
  return localizedHomes[language as keyof typeof localizedHomes];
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
/** Set on /ar and /ru: the page is already written in this language. */
const pageLocale = document.documentElement.dataset.homeLocale;
const isEnglishHome = location.pathname === '/' || location.pathname === '/index';

let active = cookieLanguage();
// A language that is no longer offered falls back to the English default.
if (pickers.length && !offered.has(active)) {
  writeCookie('', 0);
  active = 'en';
}

if (pageLocale) {
  // Keep the visitor's language for the inner pages, which are translated from English.
  if (active !== pageLocale) setLanguage(pageLocale);
  active = pageLocale;
} else if (isEnglishHome && homeFor(active)) {
  location.replace(homeFor(active)!);
}

for (const picker of pickers) {
  picker.value = active;
  picker.addEventListener('change', () => {
    const language = picker.value;
    setLanguage(language);
    const home = homeFor(language);
    if (home && (isEnglishHome || pageLocale)) location.href = home;
    else if (pageLocale) location.href = '/';
    else location.reload();
  });
}
if (!pageLocale && active !== 'en') loadGoogleTranslate();

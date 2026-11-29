// Any text in src/content can be a plain string or { en: '...', ar: '...' }.
// t() returns the current language and falls back to English.
export const LANGS = ['en', 'ar'];
const KEY = 'lang';

function initialLang() {
  const q = new URLSearchParams(location.search).get('lang'); // ?lang=ar for sharing
  if (LANGS.includes(q)) return q;
  try { const s = localStorage.getItem(KEY); if (LANGS.includes(s)) return s; } catch { /* storage blocked */ }
  return 'en';
}

let lang = initialLang();

export const getLang = () => lang;

export function setLang(l) {
  lang = LANGS.includes(l) ? l : 'en';
  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === 'ar' ? 'rtl' : 'ltr';
  try { localStorage.setItem(KEY, lang); } catch { /* storage blocked */ }
}

export function t(value) {
  if (value && typeof value === 'object' && !Array.isArray(value) && 'en' in value) {
    return value[lang] ?? value.en;
  }
  return value ?? '';
}

// Any text in src/content can be a plain string or { en: '...', ar: '...' }.
// t() returns the current language and falls back to English.
let lang = 'en';

export const getLang = () => lang;
export const setLang = (l) => { lang = l; };

export function t(value) {
  if (value && typeof value === 'object' && !Array.isArray(value) && 'en' in value) {
    return value[lang] ?? value.en;
  }
  return value ?? '';
}

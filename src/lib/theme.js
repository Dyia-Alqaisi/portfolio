// Dark is the default; a saved choice wins. The early script in index.html applies it before paint.
const KEY = 'theme';
const listeners = [];

export const getTheme = () => document.documentElement.dataset.theme || 'dark';
export const onThemeChange = (fn) => listeners.push(fn);

export function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#f5f8fc' : '#05070d');
  try { localStorage.setItem(KEY, theme); } catch { /* storage blocked */ }
  listeners.forEach((fn) => fn(theme));
}

export const toggleTheme = () => setTheme(getTheme() === 'dark' ? 'light' : 'dark');

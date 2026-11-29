import './styles/tokens.css';
import './styles/base.css';
import './styles/layout.css';
import './styles/rtl.css';

import { profile, ui } from './content/profile.js';
import { t, getLang, setLang } from './lib/i18n.js';
import { sections } from './sections/index.js';
import { renderNav, initNav } from './sections/nav.js';
import { initMotion, refreshReveals } from './lib/motion.js';
import { onThemeChange } from './lib/theme.js';

function render() {
  document.title = `${t(profile.name)} | ${t(profile.role)}`;
  document.querySelector('.skip').textContent = t(ui.skip);
  document.getElementById('main').innerHTML = sections.map((s) => s.render()).join('');
  document.getElementById('nav').innerHTML = renderNav(sections.map((s) => s.id));
  document.getElementById('footer').innerHTML = `
    <div class="wrap"><span>© ${new Date().getFullYear()} ${t(profile.name)}</span><span>${t(profile.role)} · ${t(profile.location)}</span></div>`;
  initNav({ onLang: switchLang });
  sections.forEach((s) => s.init?.());
}

function switchLang(lang) {
  // Keep the reader on the same section after re-rendering.
  const current = [...document.querySelectorAll('#main > section')].find((s) => s.getBoundingClientRect().bottom > 80);
  setLang(lang);
  render();
  refreshReveals();
  if (current?.id && current.id !== 'top') document.getElementById(current.id)?.scrollIntoView();
}

setLang(getLang());
render();
initMotion();
onThemeChange(() => sections.forEach((s) => s.recolor?.()));

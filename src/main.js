import './styles/tokens.css';
import './styles/base.css';
import './styles/layout.css';

import { profile } from './content/profile.js';
import { t } from './lib/i18n.js';
import { sections } from './sections/index.js';
import { renderNav, initNav } from './sections/nav.js';
import { initMotion } from './lib/motion.js';
import { onThemeChange } from './lib/theme.js';

export function render() {
  const main = document.getElementById('main');
  main.innerHTML = sections.map((s) => s.render()).join('');
  document.getElementById('nav').innerHTML = renderNav(sections.map((s) => s.id));
  document.getElementById('footer').innerHTML = `
    <div class="wrap"><span>© ${new Date().getFullYear()} ${t(profile.name)}</span><span>${t(profile.role)} · ${t(profile.location)}</span></div>`;
  initNav();
  sections.forEach((s) => s.init?.());
}

render();
initMotion();
onThemeChange(() => sections.forEach((s) => s.recolor?.()));

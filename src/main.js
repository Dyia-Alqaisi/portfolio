import './styles/tokens.css';
import './styles/base.css';
import './styles/layout.css';
import './styles/rtl.css';
import './styles/fx.css';

import { profile, ui } from './content/profile.js';
import { t, getLang, setLang } from './lib/i18n.js';
import { sections } from './sections/index.js';
import { renderNav, initNav } from './sections/nav.js';
import { initMotion, refreshReveals, bindShapes, onVelocity, getLenis } from './lib/motion.js';
import { onThemeChange } from './lib/theme.js';
import { initGL, morphTo, scrubMorph, hideShape, recolor, onScrollVelocity } from './gl/scene.js';
import { initCursor } from './lib/cursor.js';
import { runPreloader } from './lib/preloader.js';

let introDone = false;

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

function afterRender() {
  refreshReveals();
  bindShapes(morphTo, scrubMorph, hideShape);
}

function switchLang(lang) {
  const current = [...document.querySelectorAll('#main > section')].find((s) => s.getBoundingClientRect().bottom > 80);
  setLang(lang);
  render();
  afterRender();
  document.querySelectorAll('.hero__in').forEach((el) => { el.style.opacity = 1; });
  if (current?.id && current.id !== 'top') document.getElementById(current.id)?.scrollIntoView();
}

setLang(getLang());
render();
initMotion();
const hasGL = initGL();
if (!hasGL) document.documentElement.classList.add('no-gl');
initCursor();
onVelocity(onScrollVelocity);
onThemeChange(recolor);

getLenis()?.stop();
runPreloader({
  name: t(profile.name),
  onLift() {
    if (introDone) return;
    introDone = true;
    document.documentElement.classList.add('pre-done');
    getLenis()?.start();
    afterRender();
    sections.find((s) => s.id === 'top')?.intro?.();
  },
});

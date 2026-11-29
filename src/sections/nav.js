import { profile, nav, ui } from '../content/profile.js';
import { t, getLang } from '../lib/i18n.js';
import { icons } from '../lib/icons.js';
import { getTheme, toggleTheme } from '../lib/theme.js';

const themeIcon = () => (getTheme() === 'dark' ? icons.sun : icons.moon);
const themeLabel = () => t(getTheme() === 'dark' ? ui.toLight : ui.toDark);

let io, scrollBound = false;

export function renderNav(present) {
  const items = nav.filter((n) => present.includes(n.id));
  return `
  <div class="wrap nav__inner">
    <a class="nav__brand" href="#top" aria-label="${t(profile.name)}"><b>${profile.initials}</b><span>${t(profile.name)}</span></a>
    <ul class="nav__links" id="nav-links">
      ${items.map((n) => `<li><a href="#${n.id}" data-spy="${n.id}">${t(n.label)}</a></li>`).join('')}
    </ul>
    <div class="nav__tools" id="nav-tools">
      <button class="icon-btn lang-btn" id="lang-toggle" aria-label="${t(ui.switchLang)}" title="${t(ui.switchLang)}" lang="${getLang() === 'en' ? 'ar' : 'en'}">${getLang() === 'en' ? 'ع' : 'EN'}</button>
      <button class="icon-btn" id="theme-toggle" aria-label="${themeLabel()}" title="${themeLabel()}">${themeIcon()}</button>
      <button class="icon-btn nav__menu" id="nav-menu" aria-label="${t(ui.menu)}" aria-expanded="false" aria-controls="nav-links">${icons.menu}</button>
    </div>
  </div>`;
}

export function initNav({ onLang }) {
  const el = document.getElementById('nav');
  el.classList.remove('is-open');
  const onScroll = () => el.classList.toggle('is-scrolled', window.scrollY > 10);
  onScroll();
  if (!scrollBound) { window.addEventListener('scroll', onScroll, { passive: true }); scrollBound = true; }

  document.getElementById('lang-toggle').addEventListener('click', () => onLang(getLang() === 'en' ? 'ar' : 'en'));

  const tb = document.getElementById('theme-toggle');
  tb.addEventListener('click', () => {
    toggleTheme();
    tb.innerHTML = themeIcon();
    tb.setAttribute('aria-label', themeLabel());
    tb.title = themeLabel();
  });

  const btn = document.getElementById('nav-menu');
  const close = () => { el.classList.remove('is-open'); btn.setAttribute('aria-expanded', 'false'); btn.innerHTML = icons.menu; };
  btn.addEventListener('click', () => {
    const open = !el.classList.contains('is-open');
    el.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.innerHTML = open ? icons.close : icons.menu;
  });
  el.querySelectorAll('.nav__links a').forEach((a) => a.addEventListener('click', close));

  // Highlight the menu item of the section in view.
  io?.disconnect();
  const links = [...el.querySelectorAll('[data-spy]')];
  io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) links.forEach((l) => l.classList.toggle('is-active', l.dataset.spy === e.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  links.forEach((l) => { const s = document.getElementById(l.dataset.spy); if (s) io.observe(s); });
}

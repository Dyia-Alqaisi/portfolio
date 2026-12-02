// Motion-graphic explainers. Each story = an SVG scene + a GSAP timeline split into beats.
// Plays when ≥40% visible, pauses off-screen, loops (3 s outcome hold → 0.45 s exit → restart);
// captions follow the active beat, the active step shows progress; pause / replay / jump to a step.
// Reduced motion: final frame + the full list of steps.
import { gsap, reducedMotion } from './motion.js';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { t } from './i18n.js';

gsap.registerPlugin(MotionPathPlugin);

const ui = {
  pause: { en: 'Pause', ar: 'إيقاف' }, play: { en: 'Play', ar: 'تشغيل' }, replay: { en: 'Replay', ar: 'إعادة' },
  step: { en: 'Step', ar: 'خطوة' }, illus: { en: 'Illustration', ar: 'رسم توضيحي' },
};

// Shared SVG materials: panel gradient with a top highlight, contact + ambient shadow.
export const defs = (id) => `
  <defs>
    <linearGradient id="${id}-panel" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" style="stop-color:var(--panel-top)"/><stop offset="1" style="stop-color:var(--panel-bot)"/>
    </linearGradient>
    <linearGradient id="${id}-hi" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" style="stop-color:#fff;stop-opacity:.14"/><stop offset=".05" style="stop-color:#fff;stop-opacity:0"/>
    </linearGradient>
    <filter id="${id}-depth" x="-20%" y="-20%" width="140%" height="150%">
      <feDropShadow dx="0" dy="1.5" stdDeviation="1" flood-color="#000" flood-opacity=".16"/>
      <feDropShadow dx="0" dy="10" stdDeviation="14" flood-color="#000" flood-opacity=".14"/>
    </filter>
  </defs>`;

// A solid object: gradient body + 1px top highlight + depth shadow.
export const solid = (id, x, y, w, h, rx = 12, extra = '') =>
  `<g filter="url(#${id}-depth)" ${extra}><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="url(#${id}-panel)" class="sv-edge"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="url(#${id}-hi)"/></g>`;

export function storyMarkup(story) {
  return `
  <figure class="story" data-story="${story.id}">
    <div class="story__stage">
      <p class="story__summary">${t(story.summary)}</p>
      ${story.svg()}
      <span class="story__tag">${t(story.tag || ui.illus)}</span>
    </div>
    <figcaption class="story__bar">
      <p class="story__caption" aria-live="polite"><span class="story__n" dir="ltr">01</span><span class="story__text">${t(story.beats[0])}</span></p>
      <div class="story__controls">
        <ol class="story__steps">${story.beats.map((b, i) => `<li><button type="button" data-step="${i}" aria-label="${t(ui.step)} ${i + 1}: ${t(b)}"><i><b></b></i></button></li>`).join('')}</ol>
        <button type="button" class="story__btn" data-toggle aria-label="${t(ui.pause)}">${pauseIcon}</button>
        <button type="button" class="story__btn" data-replay aria-label="${t(ui.replay)}">${replayIcon}</button>
      </div>
      <ol class="story__all">${story.beats.map((b, i) => `<li><span dir="ltr">${String(i + 1).padStart(2, '0')}</span> ${t(b)}</li>`).join('')}</ol>
    </figcaption>
  </figure>`;
}

const pauseIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5h3v14H8zM13 5h3v14h-3z" fill="currentColor"/></svg>';
const playIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>';
const replayIcon = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 12a8 8 0 1 0 2.3-5.6M4 4v4h4"/></svg>';

// Camera-like staging: zoom toward the active zone, keep it bright, let the rest recede.
export function focus(tl, svg, keep, zoom = { s: 1, x: 0, y: 0 }, pos = '<', mobileKeep) {
  const scene = svg.querySelector('.scene');
  const zones = [...svg.querySelectorAll('[data-zone]')];
  const narrow = matchMedia('(max-width: 760px)').matches;
  if (narrow && mobileKeep) keep = mobileKeep;
  const keepEls = zones.filter((z) => keep.includes(z.dataset.zone));
  // Small screens: frame exactly the active zones (bbox fit) so labels stay readable.
  if (narrow && keepEls.length < zones.length) {
    const boxes = keepEls.map((z) => z.getBBox()).filter((b) => b.width && b.height);
    if (boxes.length) {
      const x0 = Math.min(...boxes.map((b) => b.x)), y0 = Math.min(...boxes.map((b) => b.y));
      const x1 = Math.max(...boxes.map((b) => b.x + b.width)), y1 = Math.max(...boxes.map((b) => b.y + b.height));
      const pad = 24;
      const sc = Math.max(1, Math.min(2.2, Math.min(800 / (x1 - x0 + pad * 2), 460 / (y1 - y0 + pad * 2))));
      zoom = { s: sc, x: -((x0 + x1) / 2 - 400) * sc, y: -((y0 + y1) / 2 - 230) * sc };
    }
  }
  tl.to(scene, { scale: zoom.s, x: zoom.x, y: zoom.y, svgOrigin: '400 230', duration: 0.7, ease: 'power3.inOut' }, pos);
  tl.to(zones.filter((z) => !keepEls.includes(z)), { opacity: 0.65, duration: 0.5, ease: 'power2.out' }, '<');
  tl.to(keepEls, { opacity: 1, duration: 0.5, ease: 'power2.out' }, '<');
}

const live = new Map();

export function mountStory(story) {
  const fig = document.querySelector(`[data-story="${story.id}"]`);
  if (!fig) return;
  live.get(story.id)?.kill();
  const svg = fig.querySelector('svg');
  const text = fig.querySelector('.story__text'), num = fig.querySelector('.story__n');
  const dots = [...fig.querySelectorAll('[data-step]')];
  const toggle = fig.querySelector('[data-toggle]');

  let current = -1;
  const setBeat = (i) => {
    if (i === current) return;
    current = i;
    num.textContent = String(i + 1).padStart(2, '0');
    text.textContent = t(story.beats[i]);
    gsap.fromTo([num, text], { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out', stagger: 0.04 });
    dots.forEach((d, k) => { d.classList.toggle('is-done', k < i); d.classList.toggle('is-on', k === i); });
  };

  const tl = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 0.2 });
  const labels = [];
  story.build(svg, tl, (i) => { tl.call(setBeat, [i]); tl.addLabel(`b${i}`); labels[i] = tl.duration(); });
  // Outcome hold, then a coordinated exit before the loop restarts.
  tl.to({}, { duration: 3 });
  tl.to(svg.querySelector('.scene'), { opacity: 0, duration: 0.45, ease: 'power2.in' });
  tl.set(svg.querySelector('.scene'), { opacity: 1 }, '+=0.01');
  live.set(story.id, tl);

  // Active step progress fill.
  tl.eventCallback('onUpdate', () => {
    const now = tl.time();
    const i = Math.max(0, labels.findLastIndex((l) => l <= now + 0.001));
    const end = labels[i + 1] ?? tl.duration() - 0.46;
    const p = Math.min(1, (now - labels[i]) / Math.max(0.01, end - labels[i]));
    dots[i]?.style.setProperty('--p', p.toFixed(3));
  });

  if (reducedMotion) { tl.progress(0.97).pause(); fig.classList.add('is-static'); setBeat(story.beats.length - 1); return; }
  setBeat(0);

  let userPaused = false;
  const setToggle = (playing) => { toggle.innerHTML = playing ? pauseIcon : playIcon; toggle.setAttribute('aria-label', t(playing ? ui.pause : ui.play)); };
  toggle.addEventListener('click', () => { userPaused = !userPaused; if (userPaused) tl.pause(); else tl.play(); setToggle(!userPaused); });
  fig.querySelector('[data-replay]').addEventListener('click', () => { tl.restart(); userPaused = false; setToggle(true); });
  dots.forEach((d) => d.addEventListener('click', () => { tl.seek(`b${d.dataset.step}`); setBeat(+d.dataset.step); if (!userPaused) tl.play(); }));

  new IntersectionObserver(([e]) => { if (e.intersectionRatio >= 0.4 && !userPaused) tl.play(); else tl.pause(); }, { threshold: [0, 0.4] }).observe(fig);
}

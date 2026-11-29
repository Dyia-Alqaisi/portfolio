import { projects } from '../content/projects.js';
import { t } from '../lib/i18n.js';
import { icons } from '../lib/icons.js';
import { visual } from '../lib/visuals.js';
import { gsap, ScrollTrigger, reducedMotion } from '../lib/motion.js';
import '../styles/projects.css';

const links = (p) => p.links.length
  ? `<div class="proj__links">${p.links.map((l) => `<a href="${l.href}" target="_blank" rel="noopener" data-cursor="${t(projects.codeLabel)}">${l.label} ${icons.arrowUpRight}</a>`).join('')}</div>`
  : '';
const metric = (p) => p.metric
  ? `<div class="proj__metric"><strong dir="ltr">${p.metric.value}</strong><span>${t(p.metric.label)}</span></div>`
  : '';

const featured = (p) => `
  <article class="proj proj--featured" data-cat="${p.category.join(' ')}" data-reveal>
    <div class="proj__body">
      <span class="proj__kicker">${t(p.kicker)}</span>
      <h3>${p.name}</h3>
      <p class="proj__text">${t(p.text)}</p>
      ${metric(p)}
      <p class="proj__tags">${p.tags.map((g) => `<span>${g}</span>`).join('')}</p>
      ${links(p)}
    </div>
    <div class="pipe__wrap">
      <ol class="pipe" aria-label="${p.name} pipeline">
        ${p.pipeline.map((s) => `
        <li class="pipe__node">
          <span class="pipe__k">${t(s.k)}</span>
          <span class="pipe__v">${t(s.v)}</span>
        </li>`).join('')}
      </ol>
      <button type="button" class="pipe__replay">↻ ${t(projects.replay)}</button>
    </div>
  </article>`;

// One inference passes through the pipeline: the dot travels and each stage lights in turn.
let pipeTl;
function playPipeline(pipe) {
  const nodes = [...pipe.querySelectorAll('.pipe__node')];
  if (reducedMotion) { nodes.forEach((n) => n.classList.add('is-active')); return; }
  const centers = nodes.map((n) => n.offsetTop + n.offsetHeight / 2 - 3.5);
  const o = { y: centers[0] };
  pipeTl?.kill();
  nodes.forEach((n) => n.classList.remove('is-active'));
  const tl = (pipeTl = gsap.timeline());
  tl.set(pipe, { '--dot-o': 1, '--dot': `${centers[0]}px` });
  centers.forEach((y, i) => {
    tl.call(() => nodes[i].classList.add('is-active'));
    if (i < centers.length - 1) tl.to(o, { y: centers[i + 1], duration: 0.6, ease: 'power2.inOut', onUpdate: () => pipe.style.setProperty('--dot', `${o.y}px`) }, '+=0.12');
  });
  tl.to(pipe, { '--dot-o': 0.35, duration: 0.4 });
}

const card = (p) => `
  <article class="card proj" data-cat="${p.category.join(' ')}" data-reveal>
    <div class="proj__viz">${visual(p.visual)}</div>
    <div class="proj__body">
      <span class="proj__kicker">${t(p.kicker)}</span>
      <h3>${p.name}</h3>
      <p class="proj__text">${t(p.text)}</p>
      ${metric(p)}
      <p class="proj__tags">${p.tags.map((g) => `<span>${g}</span>`).join('')}</p>
      ${links(p)}
    </div>
  </article>`;

export default {
  id: 'work',
  render: () => `
  <section class="section" id="work" data-shape="signals" data-shape-fade="1">
    <div class="wrap">
      <div class="stage-row work__head">
        <div class="section-head">
          <span class="eyebrow" data-reveal>${t(projects.eyebrow)}</span>
          <h2 data-split>${t(projects.title)}</h2>
          <p data-reveal>${t(projects.intro)}</p>
        </div>
        <div class="stage stage--band" data-stage aria-hidden="true"><span class="stage__label" dir="ltr">ECG · EDA · EMG · RESP</span></div>
      </div>
      ${projects.items.filter((p) => p.featured).map(featured).join('')}
      <div class="proj-filters" data-reveal>
        ${projects.filters.map((f, i) => `<button type="button" class="proj-filter ${i ? '' : 'is-active'}" aria-pressed="${!i}" data-filter="${f.id}">${t(f.label)}</button>`).join('')}
      </div>
      <div class="proj-grid">${projects.items.filter((p) => !p.featured).map(card).join('')}</div>
      <p class="proj-more" data-reveal><span>${t(projects.more.label)}:</span> ${projects.more.items.join(' · ')}</p>
    </div>
  </section>`,

  init() {
    const grid = document.querySelector('.proj-grid');
    const buttons = document.querySelectorAll('.proj-filter');
    buttons.forEach((b) => b.addEventListener('click', () => {
      buttons.forEach((x) => { x.classList.toggle('is-active', x === b); x.setAttribute('aria-pressed', String(x === b)); });
      const f = b.dataset.filter;
      const shown = [];
      grid.querySelectorAll('.proj').forEach((c) => {
        const show = f === 'all' || c.dataset.cat.split(' ').includes(f);
        c.hidden = !show;
        if (show) shown.push(c);
      });
      if (!reducedMotion) gsap.fromTo(shown, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out', stagger: 0.04 });
      ScrollTrigger.refresh();
    }));

    const pipe = document.querySelector('.pipe');
    if (pipe) {
      ScrollTrigger.create({ trigger: pipe, start: 'top 75%', once: true, onEnter: () => playPipeline(pipe) });
      document.querySelector('.pipe__replay')?.addEventListener('click', () => playPipeline(pipe));
    }

    // Draw motif lines when a card scrolls into view.
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add('is-in')), { threshold: 0.35 });
    document.querySelectorAll('.proj').forEach((c) => io.observe(c));

    // Cursor spotlight + slight 3D tilt on cards (mouse only).
    if (reducedMotion || !matchMedia('(hover: hover)').matches) return;
    grid.addEventListener('pointermove', (e) => {
      const c = e.target.closest('.proj');
      if (!c) return;
      const r = c.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty('--mx', `${x * 100}%`);
      c.style.setProperty('--my', `${y * 100}%`);
      gsap.to(c, { rotateY: (x - 0.5) * 5, rotateX: (0.5 - y) * 5, duration: 0.5, ease: 'power2.out', transformPerspective: 900 });
    });
    grid.addEventListener('pointerout', (e) => {
      const c = e.target.closest('.proj');
      if (c && !c.contains(e.relatedTarget)) gsap.to(c, { rotateY: 0, rotateX: 0, duration: 0.6, ease: 'power2.out' });
    });
  },
};

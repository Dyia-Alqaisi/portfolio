import { projects } from '../content/projects.js';
import { t } from '../lib/i18n.js';
import { icons } from '../lib/icons.js';
import { visual } from '../lib/visuals.js';
import { gsap, ScrollTrigger, reducedMotion } from '../lib/motion.js';
import '../styles/projects.css';

const card = (p) => `
  <article class="card proj ${p.featured ? 'proj--featured' : ''}" data-cat="${p.category.join(' ')}" data-reveal>
    <div class="proj__viz">${visual(p.visual)}</div>
    <div class="proj__body">
      <span class="proj__kicker">${t(p.kicker)}</span>
      <h3>${p.name}</h3>
      <p class="proj__text">${t(p.text)}</p>
      ${p.metric ? `<div class="proj__metric"><strong dir="ltr">${p.metric.value}</strong><span>${t(p.metric.label)}</span></div>` : ''}
      <div class="proj__tags">${p.tags.map((g) => `<span class="chip">${g}</span>`).join('')}</div>
      ${p.links.length ? `<div class="proj__links">${p.links.map((l) => `<a href="${l.href}" target="_blank" rel="noopener">${l.label} ${icons.arrowUpRight}</a>`).join('')}</div>` : ''}
    </div>
  </article>`;

export default {
  id: 'work',
  render: () => `
  <section class="section" id="work">
    <div class="wrap">
      <div class="section-head" data-reveal>
        <span class="eyebrow">${t(projects.eyebrow)}</span>
        <h2>${t(projects.title)}</h2>
        <p>${t(projects.intro)}</p>
      </div>
      <div class="proj-filters" role="tablist" data-reveal>
        ${projects.filters.map((f, i) => `<button role="tab" class="proj-filter ${i ? '' : 'is-active'}" aria-selected="${!i}" data-filter="${f.id}">${t(f.label)}</button>`).join('')}
      </div>
      <div class="proj-grid">${projects.items.map(card).join('')}</div>
      <p class="proj-more" data-reveal><span>${t(projects.more.label)}:</span> ${projects.more.items.join(' · ')}</p>
    </div>
  </section>`,

  init() {
    const grid = document.querySelector('.proj-grid');
    const buttons = document.querySelectorAll('.proj-filter');
    buttons.forEach((b) => b.addEventListener('click', () => {
      buttons.forEach((x) => { x.classList.toggle('is-active', x === b); x.setAttribute('aria-selected', String(x === b)); });
      const f = b.dataset.filter;
      grid.querySelectorAll('.proj').forEach((c) => {
        const show = f === 'all' || c.dataset.cat.split(' ').includes(f);
        c.hidden = !show;
        if (show && !reducedMotion) gsap.fromTo(c, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' });
      });
      ScrollTrigger.refresh();
    }));

    // Draw the motif lines when a card scrolls into view.
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add('is-in')), { threshold: 0.4 });
    grid.querySelectorAll('.proj').forEach((c) => io.observe(c));

    // Cursor spotlight on cards.
    grid.addEventListener('pointermove', (e) => {
      const c = e.target.closest('.proj');
      if (!c) return;
      const r = c.getBoundingClientRect();
      c.style.setProperty('--mx', `${e.clientX - r.left}px`);
      c.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  },
};

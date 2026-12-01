import { projects } from '../content/projects.js';
import { t, getLang } from '../lib/i18n.js';
import { icons } from '../lib/icons.js';
import { visual } from '../lib/visuals.js';
import { gsap, ScrollTrigger, reducedMotion } from '../lib/motion.js';
import '../styles/projects.css';
import '../styles/story.css';
import { storyMarkup, mountStory } from '../lib/storyboard.js';
import { muayin as muStory } from '../explainers/muayin.js';
import { agentic as agStory } from '../explainers/agentic.js';

const L = projects.labels;
const playIcon = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';

const actions = (c) => {
  const note = c.actions.find((a) => a.note)?.note;
  return `
  <div class="case__actions">
    ${c.actions.map((a, i) => `
      <a class="btn ${i === 0 ? 'btn--primary' : ''}" href="${a.href}" target="_blank" rel="noopener" data-magnetic>
        ${a.kind === 'code' ? icons.github : ''}${a.kind === 'video' ? playIcon : ''}${t(a.label)}${a.kind === 'demo' ? ` ${icons.arrowUpRight}` : ''}
      </a>`).join('')}
  </div>
  ${note ? `<p class="case__note">${t(note)}</p>` : ''}`;
};

const muayin = (c) => {
  const demo = c.actions.find((a) => a.kind === 'demo');
  const [main, sub] = c.images;
  const mainSrc = main.src;
  const subSrc = getLang() === 'ar' && sub.srcAr ? sub.srcAr : sub.src;
  return `
  <article class="case" id="case-${c.id}" data-shape="none">
    <header class="case__head" data-stagger>
      <span class="proj__kicker" data-reveal><i class="case__live" aria-hidden="true"></i>${t(c.kicker)}</span>
      <h3 class="case__name" data-split>${c.name}</h3>
      <p class="case__title" data-reveal>${t(c.title)}</p>
    </header>
    <div class="case__story">${storyMarkup(muStory)}</div>
    <div class="case__media">
      <div class="case__main">
      <a class="shot shot--main" href="${demo.href}" target="_blank" rel="noopener" data-cursor="${t(projects.demoLabel)}" data-frame>
        <span class="shot__chrome" aria-hidden="true"><i></i><i></i><i></i><span dir="ltr">muayin · live demo</span></span>
        <img src="./${mainSrc}" alt="${t(main.alt)}" width="1200" height="750" loading="lazy" decoding="async">
        <span class="shot__note" aria-hidden="true"><svg viewBox="0 0 1200 750" preserveAspectRatio="none">
          <circle cx="877" cy="376" r="26"/><path d="M877 402 C877 480 860 520 830 566"/>
        </svg></span>
      </a>
      <p class="shot__caption"><b>1</b>${t(projects.annotation)}</p>
      </div>
      <button type="button" class="shot shot--sub" data-wipe data-zoom="./${subSrc}" aria-label="${t(projects.enlarge)}: ${t(sub.alt)}" data-cursor="+">
        <img src="./${subSrc}" alt="${t(sub.alt)}" width="1200" height="750" loading="lazy" decoding="async">
      </button>
    </div>
    <div class="case__intro">
      <p class="case__text" data-reveal>${t(c.text)}</p>
      <div data-reveal>${actions(c)}</div>
    </div>
    <ol class="flow" aria-label="${t(L.flow)}" data-flow>
      ${c.flow.map((s, i) => `<li class="flow__step"><span dir="ltr">${String(i + 1).padStart(2, '0')}</span>${t(s)}</li>`).join('')}
    </ol>
    <div class="case__grid">
      <div class="case__block" data-reveal>
        <h4 class="label">${t(L.results)}</h4>
        <table class="results">
          <thead><tr><th>${t(L.model)}</th><th>${t(L.task)}</th><th>${t(L.score)}</th></tr></thead>
          <tbody>${c.results.rows.map((r) => `<tr data-row><td dir="ltr">${r.model}</td><td>${t(r.task)}</td><td dir="ltr"><strong>${r.score}</strong></td></tr>`).join('')}</tbody>
        </table>
        <p class="case__fine">${t(c.results.note)}</p>
      </div>
      <div class="case__block" data-reveal>
        <h4 class="label">${t(L.limits)}</h4>
        <ul class="limits">${c.limits.map((x) => `<li>${t(x)}</li>`).join('')}</ul>
        <h4 class="label case__stack-label">${t(L.stack)}</h4>
        <p class="stack">${c.stack.map((x) => `<span>${x}</span>`).join('')}</p>
      </div>
    </div>
  </article>`;
};

const rukon = (c) => `
  <article class="case case--rukon" id="case-${c.id}" data-shape="signals" data-shape-fade="1">
    <div class="case__split">
      <div class="case__body">
        <header class="case__head" data-stagger>
          <span class="proj__kicker" data-reveal>${t(c.kicker)}</span>
          <h3 class="case__name" data-split>${c.name}</h3>
          <p class="case__title" data-reveal>${t(c.title)}</p>
        </header>
        <p class="case__text" data-reveal>${t(c.text)}</p>
        <p class="case__metric" data-reveal><strong dir="ltr">${c.metric.value}</strong> ${t(c.metric.label)}</p>
        <p class="stack" data-reveal>${c.stack.map((x) => `<span>${x}</span>`).join('')}</p>
        <div data-reveal>${actions(c)}</div>
      </div>
      <div class="case__side">
        <div class="stage stage--band" data-stage aria-hidden="true"><span class="stage__label" dir="ltr">ECG · EDA · EMG · RESP</span></div>
        <div class="pipe__wrap">
          <ol class="pipe" aria-label="${c.name}">
            ${c.pipeline.map((s) => `<li class="pipe__node"><span class="pipe__k">${t(s.k)}</span><span class="pipe__v">${t(s.v)}</span></li>`).join('')}
          </ol>
          <button type="button" class="pipe__replay">↻ ${t(projects.replay)}</button>
        </div>
      </div>
    </div>
  </article>`;

const agenticCase = () => {
  const p = projects.more[0];
  return `
  <article class="case case--agentic" id="case-agentic">
    <header class="case__head" data-stagger>
      <span class="proj__kicker" data-reveal>${t(p.kicker)}</span>
      <h3 class="case__name" data-split>${p.name}</h3>
      <p class="case__title" data-reveal>${t(p.text)}</p>
    </header>
    <div class="case__story">${storyMarkup(agStory)}</div>
    <p class="stack" data-reveal>${p.tags.map((x) => `<span>${x}</span>`).join('')}</p>
  </article>`;
};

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
  <article class="card proj" data-reveal>
    <div class="proj__viz">${visual(p.visual)}</div>
    <div class="proj__body">
      <span class="proj__kicker">${t(p.kicker)}</span>
      <h3>${p.name}</h3>
      <p class="proj__text">${t(p.text)}</p>
      <p class="proj__tags">${p.tags.map((g) => `<span>${g}</span>`).join('')}</p>
      ${p.links.length ? `<div class="proj__links">${p.links.map((l) => `<a href="${l.href}" target="_blank" rel="noopener" data-cursor="${t(projects.codeLabel)}">${l.label} ${icons.arrowUpRight}</a>`).join('')}</div>` : ''}
    </div>
  </article>`;

export default {
  id: 'work',
  render: () => `
  <section class="section" id="work">
    <div class="wrap">
      <div class="work__head">
        <div class="section-head">
          <span class="eyebrow" data-reveal>${t(projects.eyebrow)}</span>
          <h2 data-split>${t(projects.title)}</h2>
          <p data-reveal>${t(projects.intro)}</p>
        </div>
      </div>
      ${muayin(projects.cases[0])}
      ${rukon(projects.cases[1])}
      ${agenticCase()}
    </div>
  </section>`,

  init() {
    mountStory(muStory);
    mountStory(agStory);
    // Screenshot lightbox (native <dialog>, Esc closes).
    let dlg = document.getElementById('zoom');
    if (!dlg) {
      dlg = document.createElement('dialog');
      dlg.id = 'zoom'; dlg.className = 'zoom';
      document.body.append(dlg);
      dlg.addEventListener('click', () => dlg.close());
    }
    document.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => {
      dlg.innerHTML = `<img src="${b.dataset.zoom}" alt=""><button type="button" class="zoom__close">${t(projects.close)} ✕</button>`;
      dlg.showModal();
    }));

    // Flow: the connector draws, then each step lights in order. Results rows rise once.
    const flow = document.querySelector('[data-flow]');
    if (flow) {
      const steps = flow.querySelectorAll('.flow__step');
      if (reducedMotion) { flow.classList.add('is-drawn'); steps.forEach((s) => s.classList.add('is-on')); }
      else ScrollTrigger.create({ trigger: flow, start: 'top 82%', once: true, onEnter: () => {
        gsap.timeline()
          .fromTo(flow, { '--line': 0 }, { '--line': 1, duration: 0.8, ease: 'power2.inOut' })
          .add(() => {}, 0.1);
        steps.forEach((s, i) => gsap.delayedCall(0.15 + i * 0.12, () => s.classList.add('is-on')));
      } });
    }
    const rows = document.querySelectorAll('[data-row]');
    if (rows.length && !reducedMotion) {
      gsap.fromTo(rows, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.35, stagger: 0.08, ease: 'power2.out',
        scrollTrigger: { trigger: rows[0].closest('table'), start: 'top 85%', once: true } });
    }

    const pipe = document.querySelector('.pipe');
    if (pipe) {
      ScrollTrigger.create({ trigger: pipe, start: 'top 75%', once: true, onEnter: () => playPipeline(pipe) });
      document.querySelector('.pipe__replay')?.addEventListener('click', () => playPipeline(pipe));
    }
  },
};

export const moreWork = {
  id: 'more',
  render: () => `
  <section class="section section--tight" id="more" data-shape="none">
    <div class="wrap">
      <div class="section-head">
        <span class="eyebrow" data-reveal>${t(projects.moreEyebrow)}</span>
        <h2 data-split>${t(projects.moreTitle)}</h2>
      </div>
      <div class="proj-grid" data-stagger>${projects.more.slice(1).map(card).join('')}</div>
      <details class="archive" data-reveal>
        <summary class="label">${t(projects.archiveTitle)} (${projects.archive.length})</summary>
        <ul>${projects.archive.map((a) => `<li>${a.href ? `<a href="${a.href}" target="_blank" rel="noopener">${t(a.name)} ${icons.arrowUpRight}</a>` : t(a.name)}</li>`).join('')}</ul>
      </details>
    </div>
  </section>`,

  init() {
    const grid = document.querySelector('#more .proj-grid');
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add('is-in')), { threshold: 0.35 });
    grid.querySelectorAll('.proj').forEach((c) => io.observe(c));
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

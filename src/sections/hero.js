import { hero } from '../content/hero.js';
import { profile } from '../content/profile.js';
import { t } from '../lib/i18n.js';
import { icons } from '../lib/icons.js';
import { gsap, reducedMotion } from '../lib/motion.js';
import '../styles/hero.css';

// Axonometric plane: local 150×90 rectangle projected with an isometric matrix.
const ISO = (tx, ty) => `matrix(0.75 0.43 -0.75 0.43 ${tx} ${ty})`;
const plane = (tx, ty, inner) => `
  <g class="dw-plane" data-plane>
    <g transform="${ISO(tx, ty + 12)}"><rect class="dw-slab" width="150" height="90"/></g>
    <path class="dw-edge" d="M${tx - 67} ${ty + 39} v12 M${tx + 45} ${ty + 103} v12 M${tx + 112} ${ty + 65} v12"/>
    <g transform="${ISO(tx, ty)}">
      <rect class="dw-face" width="150" height="90"/>
      ${inner}
    </g>
  </g>`;

// Contents drawn on each plane (local coordinates).
const reqs = `<g class="dw-detail">
  <rect x="16" y="18" width="9" height="9"/><path d="M34 22.5h70"/>
  <rect x="16" y="40" width="9" height="9"/><path d="M34 44.5h90"/>
  <rect x="16" y="62" width="9" height="9"/><path d="M34 66.5h52"/></g>`;
const arch = `<g class="dw-detail">
  <rect x="14" y="16" width="34" height="22"/><rect x="58" y="52" width="34" height="22"/><rect x="102" y="16" width="34" height="22"/>
  <path d="M31 38v25h27M92 63h27V38"/></g>`;
const deploy = `<g class="dw-detail">
  ${[0, 1, 2, 3].map((i) => `<rect x="${16 + i * 31}" y="18" width="24" height="54"/><path d="M${20 + i * 31} 30h16M${20 + i * 31} 42h16M${20 + i * 31} 54h16"/><circle class="dw-led" cx="${34 + i * 31}" cy="64" r="2"/>`).join('')}</g>`;

const drawing = () => `
  <svg class="dw" viewBox="0 0 600 560" role="img" aria-label="${t(hero.drawing.aria)}">
    <g class="dw-annot">
      <path class="dw-dim" d="M40 30H580M40 24v12M580 24v12"/>
      <text x="310" y="18" text-anchor="middle">${t(hero.drawing.title)}</text>
      <path class="dw-cross" d="M14 60h16M22 52v16M570 470h16M578 462v16"/>
    </g>
    ${plane(150, 70, reqs)}
    ${plane(300, 200, arch)}
    ${plane(450, 330, deploy)}
    <g class="dw-labels">
      <path class="dw-leader" d="M150 58V70M228 238H212M380 368H364"/>
      <text x="150" y="52" text-anchor="middle"><tspan class="dw-n">01</tspan> ${t(hero.drawing.stages[0])}</text>
      <text x="206" y="243" text-anchor="end"><tspan class="dw-n">02</tspan> ${t(hero.drawing.stages[1])}</text>
      <text x="358" y="373" text-anchor="end"><tspan class="dw-n">03</tspan> ${t(hero.drawing.stages[2])}</text>
    </g>
    <path class="dw-path" d="M172 122V184H322V252V314H472V382V470"/>
    <circle class="dw-node" cx="172" cy="122" r="4"/><circle class="dw-node" cx="322" cy="252" r="4"/><circle class="dw-node" cx="472" cy="382" r="4"/>
    <circle class="dw-pulse" r="3.5" cx="172" cy="122"/>
    <g class="dw-title">
      <rect x="40" y="478" width="250" height="52"/>
      <path d="M40 496H290M180 478v52"/>
      <text x="50" y="491">DWG-01</text><text x="190" y="491">REV 2026</text>
      <text x="50" y="517">D. ALQAISI</text><text x="190" y="517">AMMAN</text>
    </g>
  </svg>
  <span class="dw-anchor" data-anchor="start" style="--ax:${(472 / 600) * 100}%;--ay:${(470 / 560) * 100}%"></span>`;

let pulseTween, clockTimer;

export default {
  id: 'top',
  render: () => `
  <section class="hero" id="top">
    <div class="wrap hero__grid">
      <div class="hero__copy">
        <div class="hero__top hero__in">
          <span class="eyebrow">${t(hero.eyebrow)}</span>
          <span class="hero__loc">${t(profile.location)} · <span class="hero__clock" dir="ltr"></span></span>
        </div>
        <h1 class="hero__name" data-split="chars" data-split-now>${t(profile.name)}</h1>
        <p class="hero__role hero__in">${t(profile.role)}</p>
        <p class="hero__lead hero__in">${t(hero.lead)}</p>
        <div class="hero__cta hero__in">
          <a class="btn btn--primary" href="#experience" data-magnetic>${t(hero.cta.explore)} ${icons.arrow}</a>
          <a class="btn" href="./${profile.cv}" download data-magnetic>${icons.download} ${t(hero.cta.cv)}</a>
          <a class="hero__link" href="#contact">${t(hero.cta.contact)} ${icons.arrowUpRight}</a>
        </div>
        <div class="hero__foot hero__in">
          <span class="hero__status"><i aria-hidden="true"></i>${t(hero.status)}</span>
          <span class="hero__social">
            <a class="icon-btn" href="${profile.links.linkedin}" target="_blank" rel="noopener" aria-label="LinkedIn">${icons.linkedin}</a>
            <a class="icon-btn" href="${profile.links.github}" target="_blank" rel="noopener" aria-label="GitHub">${icons.github}</a>
            <a class="icon-btn" href="mailto:${profile.links.email}" aria-label="Email">${icons.mail}</a>
          </span>
        </div>
      </div>
      <div class="hero__drawing" aria-hidden="false">${drawing()}</div>
    </div>
  </section>`,

  // Called when the intro lifts: the drawing is drafted in front of the visitor.
  intro() {
    const svg = document.querySelector('.dw');
    if (!svg) return;
    const ready = () => document.documentElement.classList.add('pen-ready');
    if (reducedMotion) { svg.classList.add('is-drawn'); ready(); return; }
    const strokes = svg.querySelectorAll('.dw-face, .dw-slab, .dw-edge, .dw-detail rect, .dw-detail path, .dw-dim, .dw-cross, .dw-title rect, .dw-title path, .dw-path, .dw-leader');
    strokes.forEach((p) => { const L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L; });
    const tl = gsap.timeline({ delay: 0.2, onComplete: () => { svg.classList.add('is-drawn'); startPulse(svg); } });
    tl.call(ready, null, 2.1);   // the page line takes over as the hero line reaches its end
    tl.fromTo('.hero__in', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.06 }, 0)
      .to(svg.querySelectorAll('.dw-dim, .dw-cross'), { strokeDashoffset: 0, duration: 0.7, ease: 'power2.inOut' }, 0.1)
      .fromTo(svg.querySelectorAll('[data-plane]'), { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', stagger: 0.14 }, 0.2)
      .to(svg.querySelectorAll('.dw-slab, .dw-face, .dw-edge'), { strokeDashoffset: 0, duration: 1.1, ease: 'power2.inOut', stagger: 0.05 }, 0.2)
      .to(svg.querySelectorAll('.dw-detail rect, .dw-detail path'), { strokeDashoffset: 0, duration: 0.6, ease: 'power2.out', stagger: 0.02 }, 0.9)
      .to(svg.querySelectorAll('.dw-leader'), { strokeDashoffset: 0, duration: 0.4, ease: 'power2.out' }, 1.0)
      .fromTo(svg.querySelectorAll('.dw-labels text, .dw-annot text'), { opacity: 0 }, { opacity: 1, duration: 0.5, stagger: 0.1 }, 1.05)
      .to(svg.querySelector('.dw-path'), { strokeDashoffset: 0, duration: 1.1, ease: 'power2.inOut' }, 1.2)
      .fromTo(svg.querySelectorAll('.dw-node'), { scale: 0, transformOrigin: 'center' }, { scale: 1, duration: 0.4, ease: 'back.out(2)', stagger: 0.3 }, 1.3)
      .to(svg.querySelectorAll('.dw-title rect, .dw-title path'), { strokeDashoffset: 0, duration: 0.7, ease: 'power2.inOut' }, 1.4)
      .fromTo(svg.querySelectorAll('.dw-title text'), { opacity: 0 }, { opacity: 1, duration: 0.4, stagger: 0.05 }, 1.9);
  },

  init() {
    clearInterval(clockTimer);
    const clock = document.querySelector('.hero__clock');
    const tick = () => { clock.textContent = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Amman' }).format(new Date()); };
    tick();
    clockTimer = setInterval(tick, 30000);
    // After a language switch the intro does not replay: show the finished drawing.
    if (document.documentElement.classList.contains('pre-done')) {
      document.querySelector('.dw')?.classList.add('is-drawn');
      document.documentElement.classList.add('pen-ready');
      startPulse(document.querySelector('.dw'));
    }

  },
};

// A data pulse travels the system path: requirements → architecture → deployment.
function startPulse(svg) {
  if (!svg || reducedMotion) return;
  pulseTween?.kill();
  const path = svg.querySelector('.dw-path'), dot = svg.querySelector('.dw-pulse');
  const L = path.getTotalLength() - 88;   // stop at the deployment plane
  const o = { l: 0 };
  pulseTween = gsap.to(o, {
    l: L, duration: 2.6, ease: 'power1.inOut', repeat: -1, repeatDelay: 1.2,
    onUpdate: () => { const p = path.getPointAtLength(o.l); dot.setAttribute('cx', p.x); dot.setAttribute('cy', p.y); },
  });
}

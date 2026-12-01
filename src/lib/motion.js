import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText);

export const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let lenis;
let splits = [];
const velocityListeners = [];

export const onVelocity = (fn) => velocityListeners.push(fn);
export const getLenis = () => lenis;

export function initMotion() {
  if (reducedMotion) return;
  document.documentElement.classList.add('js-motion');

  lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.9 });
  window.__lenis = lenis;   // used by the screenshot/QA scripts
  lenis.on('scroll', (e) => { ScrollTrigger.update(); velocityListeners.forEach((fn) => fn(e.velocity)); });
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href');
    const target = id === '#top' ? 0 : document.querySelector(id);
    if (target === null) return;
    e.preventDefault();
    lenis.scrollTo(target, { offset: -72, duration: 1.6 });
  });
}

const isArabic = () => document.documentElement.lang === 'ar';

// Run after every render: split headings, set up reveals and counters.
export function refreshReveals() {
  ScrollTrigger.getAll().forEach((st) => st.vars.id?.startsWith('fx') && st.kill());
  splits.forEach((s) => s.revert());
  splits = [];
  if (reducedMotion) return;

  // Headings: masked rise. Arabic is split by words (never letters, to keep ligatures).
  gsap.utils.toArray('[data-split]').forEach((el) => {
    const byChars = el.dataset.split === 'chars' && !isArabic();
    const split = SplitText.create(el, { type: byChars ? 'lines,chars' : 'lines,words', mask: 'lines', linesClass: 'split-line' });
    splits.push(split);
    gsap.set(el, { opacity: 1 });
    const now = el.hasAttribute('data-split-now');
    gsap.from(byChars ? split.chars : split.words, {
      yPercent: 115, duration: byChars ? 1.25 : 0.8, ease: 'expo.out', stagger: byChars ? 0.03 : 0.035,
      delay: now ? Number(el.dataset.delay || 0) : 0,
      scrollTrigger: now ? undefined : { id: 'fx-split', trigger: el, start: 'top 86%', once: true },
    });
  });

  // Body content: short, quiet rise. Groups ([data-stagger]) cascade as one unit.
  gsap.utils.toArray('[data-reveal]').forEach((el) => {
    const group = el.closest('[data-stagger]');
    const i = group ? [...group.querySelectorAll('[data-reveal]')].indexOf(el) : 0;
    gsap.fromTo(el, { opacity: 0, y: 16 }, {
      opacity: 1, y: 0, duration: 0.6, ease: 'power2.out', delay: Math.min(i, 8) * 0.05,
      scrollTrigger: { id: 'fx-reveal', trigger: group || el, start: 'top 88%', once: true },
    });
  });

  // Line-draw for SVG diagrams ([data-draw] paths).
  gsap.utils.toArray('[data-draw]').forEach((svg) => {
    const paths = svg.querySelectorAll('path, line, polyline');
    paths.forEach((p) => { const L = p.getTotalLength?.() || 300; p.style.strokeDasharray = L; p.style.strokeDashoffset = L; });
    gsap.to(paths, {
      strokeDashoffset: 0, duration: 1.4, ease: 'power2.inOut', stagger: 0.12,
      scrollTrigger: { id: 'fx-draw', trigger: svg, start: 'top 80%', once: true },
      onComplete: () => svg.classList.add('is-drawn'),
    });
  });

  // Case-study screenshots: a short, quiet entrance. Images are never cropped or zoomed.
  gsap.utils.toArray('[data-wipe]').forEach((el, i) => {
    gsap.fromTo(el, { opacity: 0, y: 16, clipPath: 'inset(0% 0% 12% 0% round 12px)' }, {
      opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0% round 12px)', duration: 0.65, ease: 'power2.out', delay: (i % 2) * 0.1,
      scrollTrigger: { id: 'fx-wipe', trigger: el, start: 'top 88%', once: true },
    });
  });

  // Parallax drift for decorated elements.
  gsap.utils.toArray('[data-speed]').forEach((el) => {
    gsap.to(el, {
      yPercent: Number(el.dataset.speed) * -100, ease: 'none',
      scrollTrigger: { id: 'fx-par', trigger: el.closest('section') || el, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });

  ScrollTrigger.refresh();
}

// Sections declare data-shape="network" (+ data-shape-fade[-mobile]) and contain one [data-stage] box.
// The active section (center band, ~20vh hysteresis) owns the 3D shape.
// A section with data-shape-scrub is reached by a scroll-scrubbed transformation from the previous one.
export function bindShapes(morphTo, scrubMorph, hideShape) {
  ScrollTrigger.getAll().forEach((st) => st.vars.id?.startsWith('fx-shape') && st.kill());
  const secs = [...document.querySelectorAll('[data-shape]')];
  const narrow = () => window.matchMedia('(max-width: 900px)').matches;
  const stageOf = (sec) => sec.querySelector('[data-stage]') || sec;
  secs.forEach((sec, i) => {
    const go = () => sec.dataset.shape === 'none' ? hideShape?.() : morphTo(sec.dataset.shape, stageOf(sec), {
      fade: Number((narrow() && sec.dataset.shapeFadeMobile) || sec.dataset.shapeFade || 1),
    });
    ScrollTrigger.create({ id: 'fx-shape', trigger: sec, start: 'top 60%', end: 'bottom 40%', onEnter: go, onEnterBack: go });

    const prev = [...secs.slice(0, i)].reverse().find((s) => s.dataset.shape !== 'none');
    if (prev && sec.hasAttribute('data-shape-scrub') && scrubMorph) {
      const run = (p) => scrubMorph(prev.dataset.shape, sec.dataset.shape, stageOf(prev), stageOf(sec), p);
      ScrollTrigger.create({
        id: 'fx-shape-scrub', trigger: sec, start: 'top 95%', end: 'top 35%',
        onUpdate: (self) => run(self.progress),
        onLeave: () => run(1),
        onLeaveBack: () => run(0),
      });
    }
  });
}

export { gsap, ScrollTrigger, SplitText };

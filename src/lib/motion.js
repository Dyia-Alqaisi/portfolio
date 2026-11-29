import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

export const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let lenis;

export function initMotion() {
  if (reducedMotion) return;
  document.documentElement.classList.add('js-motion');

  lenis = new Lenis({ duration: 1.1, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  // In-page links scroll smoothly.
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href');
    const target = id === '#top' ? 0 : document.querySelector(id);
    if (target === null) return;
    e.preventDefault();
    lenis.scrollTo(target, { offset: -72 });
  });

  refreshReveals();
}

// Fade-up anything marked data-reveal; siblings inside [data-stagger] cascade.
export function refreshReveals() {
  if (reducedMotion) return;
  ScrollTrigger.getAll().forEach((st) => st.vars.id === 'reveal' && st.kill());
  gsap.utils.toArray('[data-reveal]').forEach((el) => {
    const group = el.closest('[data-stagger]');
    const i = group ? [...group.querySelectorAll(':scope [data-reveal]')].indexOf(el) : 0;
    gsap.to(el, {
      opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', delay: Math.min(i, 6) * 0.07,
      scrollTrigger: { id: 'reveal', trigger: el, start: 'top 88%', once: true },
    });
  });
}

export { gsap, ScrollTrigger };

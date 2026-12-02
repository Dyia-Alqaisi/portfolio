// Intro: the name rises, the curtain lifts, particles assemble into the core.
// Repeat visits in the same session skip the curtain.
import { gsap, reducedMotion } from './motion.js';

export function runPreloader({ name, onLift }) {
  const el = document.getElementById('preloader');
  let seen = false;
  try { seen = sessionStorage.getItem('intro') === '1'; sessionStorage.setItem('intro', '1'); } catch { /* blocked */ }

  if (reducedMotion || seen || !el) { el?.remove(); onLift(); return; }

  el.querySelector('.pre__name').textContent = name;
  const ready = Promise.race([document.fonts?.ready ?? Promise.resolve(), new Promise((r) => setTimeout(r, 1200))]);
  ready.then(() => {
    gsap.timeline()
      .fromTo('.pre__name', { yPercent: 110 }, { yPercent: 0, duration: 0.65, ease: 'expo.out' })
      .fromTo('.pre__line', { scaleX: 0 }, { scaleX: 1, duration: 0.65, ease: 'expo.inOut' }, 0)
      .call(onLift, null, '+=0.05')
      .to(el, { clipPath: 'inset(0 0 100% 0)', duration: 0.55, ease: 'expo.inOut' }, '-=0.2')
      .set(el, { display: 'none' });
  });
}

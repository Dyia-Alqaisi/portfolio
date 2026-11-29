// Custom cursor (dot + ring) and magnetic buttons. Mouse/pen only.
import { gsap, reducedMotion } from './motion.js';

export function initCursor() {
  if (reducedMotion || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const dot = document.createElement('div');
  const ring = document.createElement('div');
  dot.className = 'cursor-dot'; ring.className = 'cursor-ring';
  ring.innerHTML = '<span></span>';
  document.body.append(ring, dot);
  document.documentElement.classList.add('has-cursor');

  const dx = (v) => gsap.set(dot, { x: v });
  const dy = (v) => gsap.set(dot, { y: v });
  const rx = gsap.quickTo(ring, 'x', { duration: 0.16, ease: 'power3' });
  const ry = gsap.quickTo(ring, 'y', { duration: 0.16, ease: 'power3' });

  let shown = false;
  window.addEventListener('pointermove', (e) => {
    if (!shown) { shown = true; gsap.set([dot, ring], { x: e.clientX, y: e.clientY }); gsap.to([dot, ring], { opacity: 1, duration: 0.3 }); }
    dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY);
  }, { passive: true });
  document.addEventListener('pointerleave', () => gsap.to([dot, ring], { opacity: 0, duration: 0.3 }));
  document.addEventListener('pointerenter', () => shown && gsap.to([dot, ring], { opacity: 1, duration: 0.3 }));

  document.addEventListener('pointerover', (e) => {
    const t = e.target.closest('a, button, [data-cursor]');
    ring.classList.toggle('is-hover', !!t);
    ring.querySelector('span').textContent = t?.dataset.cursor || '';
    ring.classList.toggle('has-label', !!t?.dataset.cursor);
  });
  document.addEventListener('pointerdown', () => ring.classList.add('is-down'));
  document.addEventListener('pointerup', () => ring.classList.remove('is-down'));

  // Magnetic: elements with [data-magnetic] lean toward the pointer.
  document.addEventListener('pointermove', (e) => {
    const m = e.target.closest('[data-magnetic]');
    document.querySelectorAll('[data-magnetic].is-mag').forEach((el) => {
      if (el !== m) { el.classList.remove('is-mag'); gsap.to(el, { x: 0, y: 0, duration: 0.35, ease: 'power2.out' }); }
    });
    if (!m) return;
    const r = m.getBoundingClientRect();
    m.classList.add('is-mag');
    const clamp = gsap.utils.clamp(-6, 6);
    gsap.to(m, { x: clamp((e.clientX - r.left - r.width / 2) * 0.2), y: clamp((e.clientY - r.top - r.height / 2) * 0.3), duration: 0.25, ease: 'power2.out' });
  }, { passive: true });
}

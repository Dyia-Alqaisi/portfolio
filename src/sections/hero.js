import { hero } from '../content/hero.js';
import { profile } from '../content/profile.js';
import { t } from '../lib/i18n.js';
import { icons } from '../lib/icons.js';
import { createNetwork } from '../lib/network.js';
import { gsap, reducedMotion } from '../lib/motion.js';
import '../styles/hero.css';

let net, rotateTimer;

export default {
  id: 'top',
  render: () => `
  <section class="hero" id="top">
    <canvas class="hero__canvas" aria-hidden="true"></canvas>
    <div class="hero__fade" aria-hidden="true"></div>
    <div class="wrap hero__inner">
      <span class="eyebrow hero__in">${t(hero.eyebrow)}</span>
      <h1 class="hero__name hero__in">${t(profile.name)}</h1>
      <p class="hero__role hero__in"><span class="grad">${t(profile.role)}</span></p>
      <p class="hero__build hero__in">
        <span class="hero__build-pre">${t(hero.buildPrefix)}</span>
        <span class="hero__rotator" aria-live="polite"><span>${t(hero.rotating[0])}</span></span>
      </p>
      <p class="hero__lead hero__in">${t(hero.lead)}</p>
      <div class="hero__cta hero__in">
        <a class="btn btn--primary" href="#work">${t(hero.cta.work)} ${icons.arrow}</a>
        <a class="btn" href="./${profile.vcard}" download>${icons.contact} ${t(hero.cta.contact)}</a>
        <a class="btn" href="./${profile.cv}" download>${icons.download} ${t(hero.cta.cv)}</a>
      </div>
      <div class="hero__social hero__in">
        <a class="icon-btn" href="${profile.links.linkedin}" target="_blank" rel="noopener" aria-label="LinkedIn">${icons.linkedin}</a>
        <a class="icon-btn" href="${profile.links.github}" target="_blank" rel="noopener" aria-label="GitHub">${icons.github}</a>
        <a class="icon-btn" href="${profile.links.youtube}" target="_blank" rel="noopener" aria-label="YouTube">${icons.youtube}</a>
        <a class="icon-btn" href="mailto:${profile.links.email}" aria-label="Email">${icons.mail}</a>
      </div>
      <dl class="hero__stats hero__in">
        ${hero.stats.map((s) => `<div class="hero__stat"><dt dir="ltr">${s.value}</dt><dd>${t(s.label)}</dd></div>`).join('')}
      </dl>
    </div>
  </section>`,

  init() {
    net?.destroy();
    clearInterval(rotateTimer);
    net = createNetwork(document.querySelector('.hero__canvas'), { reduced: reducedMotion });

    const ins = document.querySelectorAll('.hero__in');
    if (!reducedMotion) gsap.fromTo(ins, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.08, delay: 0.1 });

    // Rotating "I build ..." line.
    const box = document.querySelector('.hero__rotator');
    let i = 0;
    rotateTimer = setInterval(() => {
      i = (i + 1) % hero.rotating.length;
      const next = t(hero.rotating[i]);
      if (reducedMotion) { box.firstElementChild.textContent = next; return; }
      gsap.to(box.firstElementChild, {
        y: -16, opacity: 0, duration: 0.35, ease: 'power2.in',
        onComplete() {
          box.firstElementChild.textContent = next;
          gsap.fromTo(box.firstElementChild, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: 'power3.out' });
        },
      });
    }, 2600);
  },

  recolor: () => net?.recolor(),
};

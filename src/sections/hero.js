import { hero } from '../content/hero.js';
import { profile } from '../content/profile.js';
import { t } from '../lib/i18n.js';
import { icons } from '../lib/icons.js';
import { gsap, reducedMotion } from '../lib/motion.js';
import '../styles/hero.css';

let rotateTimer;

export default {
  id: 'top',
  render: () => `
  <section class="hero" id="top" data-shape="core" data-shape-fade="1">
    <div class="hero__fade" aria-hidden="true"></div>
    <div class="wrap hero__inner">
      <div class="hero__stage" data-stage aria-hidden="true"></div>
      <div class="hero__top hero__in">
        <span class="eyebrow">${t(hero.eyebrow)}</span>
        <span class="hero__loc">${t(profile.location)} · <span class="hero__clock" dir="ltr"></span></span>
      </div>
      <h1 class="hero__name" data-split="chars" data-split-now>${t(profile.name)}</h1>
      <p class="hero__role hero__in"><span class="grad">${t(profile.role)}</span></p>
      <p class="hero__build hero__in">
        <span class="hero__build-pre">${t(hero.buildPrefix)}</span>
        <span class="hero__rotator"><span>${t(hero.rotating[0])}</span></span>
      </p>
      <p class="hero__lead hero__in">${t(hero.lead)}</p>
      <div class="hero__cta hero__in">
        <a class="btn btn--primary" href="#work" data-magnetic>${t(hero.cta.work)} ${icons.arrow}</a>
        <a class="btn" href="./${profile.vcard}" download data-magnetic>${icons.contact} ${t(hero.cta.contact)}</a>
        <a class="btn" href="./${profile.cv}" download data-magnetic>${icons.download} ${t(hero.cta.cv)}</a>
      </div>
      <div class="hero__social hero__in">
        <a class="icon-btn" href="${profile.links.linkedin}" target="_blank" rel="noopener" aria-label="LinkedIn" data-magnetic>${icons.linkedin}</a>
        <a class="icon-btn" href="${profile.links.github}" target="_blank" rel="noopener" aria-label="GitHub" data-magnetic>${icons.github}</a>
        <a class="icon-btn" href="mailto:${profile.links.email}" aria-label="Email" data-magnetic>${icons.mail}</a>
      </div>
      <dl class="hero__stats hero__in">
        ${hero.stats.map((s) => `<div class="hero__stat"><dt dir="ltr">${s.value}</dt><dd>${t(s.label)}</dd></div>`).join('')}
      </dl>
    </div>
    <a class="hero__scroll hero__in" href="#about" aria-label="Scroll"><span></span></a>
  </section>`,

  // Called when the preloader lifts.
  intro() {
    if (reducedMotion) return;
    gsap.fromTo('.hero__in', { opacity: 0, y: 18 }, {
      opacity: 1, y: 0, duration: 0.9, ease: 'expo.out', stagger: 0.06, delay: 0.25,
    });
  },

  init() {
    clearInterval(rotateTimer);
    const clock = document.querySelector('.hero__clock');
    const tick = () => { clock.textContent = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Amman' }).format(new Date()); };
    tick();

    if (reducedMotion) return;
    const box = document.querySelector('.hero__rotator');
    let i = 0;
    rotateTimer = setInterval(() => {
      tick();
      i = (i + 1) % hero.rotating.length;
      const next = t(hero.rotating[i]);
      const span = box.firstElementChild;
      if (reducedMotion) { span.textContent = next; return; }
      gsap.to(span, {
        yPercent: -100, opacity: 0, filter: 'blur(4px)', duration: 0.4, ease: 'power2.in',
        onComplete() {
          span.textContent = next;
          gsap.fromTo(span, { yPercent: 100, opacity: 0, filter: 'blur(4px)' }, { yPercent: 0, opacity: 1, filter: 'blur(0px)', duration: 0.6, ease: 'expo.out' });
        },
      });
    }, 4000);
  },
};

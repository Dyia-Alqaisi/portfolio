import { hero } from '../content/hero.js';
import { profile } from '../content/profile.js';
import { t } from '../lib/i18n.js';
import { icons } from '../lib/icons.js';
import { gsap, reducedMotion } from '../lib/motion.js';
import { createCloud } from '../gl/cloud.js';
import { onThemeChange } from '../lib/theme.js';
import '../styles/hero.css';

let clockTimer, cloud, themeBound = false;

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
        <h1 class="hero__name">${t(profile.name)}</h1>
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
      <figure class="hero__cloud" aria-label="${t(hero.cloud.aria)}">
        <canvas class="hero__canvas"></canvas>
        <figcaption class="hero__legend" aria-hidden="true">
          <span><i class="k-in"></i>${t(hero.cloud.legend[0])}</span>
          <span><i class="k-think"></i>${t(hero.cloud.legend[1])}</span>
          <span><i class="k-out"></i>${t(hero.cloud.legend[2])}</span>
        </figcaption>
      </figure>
    </div>
  </section>`,

  intro() {
    if (reducedMotion) return;
    gsap.fromTo('.hero__name', { opacity: 0, y: 24, filter: 'blur(10px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.1, ease: 'expo.out' });
    gsap.fromTo('.hero__in', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.06, delay: 0.15 });
    gsap.fromTo('.hero__cloud', { opacity: 0, scale: 0.96 }, { opacity: 1, scale: 1, duration: 1.6, ease: 'power2.out', delay: 0.1 });
  },

  init() {
    clearInterval(clockTimer);
    const clock = document.querySelector('.hero__clock');
    const tick = () => { clock.textContent = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Amman' }).format(new Date()); };
    tick();
    clockTimer = setInterval(tick, 30000);
    if (document.documentElement.classList.contains('pre-done')) document.querySelectorAll('.hero__in, .hero__name').forEach((el) => { el.style.opacity = 1; });
    // The calligraphy needs its font before the texture is drawn.
    const fontReady = document.fonts?.load('700 100px "Aref Ruqaa"').catch(() => {}) ?? Promise.resolve();
    Promise.race([fontReady, new Promise((r) => setTimeout(r, 1500))]).then(() => {
      cloud = createCloud(document.querySelector('.hero__canvas'));
      if (!cloud) document.querySelector('.hero__cloud')?.classList.add('is-static');
    });
    if (!themeBound) { themeBound = true; onThemeChange(() => cloud?.recolor()); }
  },
};

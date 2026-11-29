import { creative } from '../content/creative.js';
import { t } from '../lib/i18n.js';
import { icons } from '../lib/icons.js';
import '../styles/creative.css';

export default {
  id: 'creative',
  render: () => `
  <section class="section" id="creative">
    <div class="wrap">
      <div class="section-head" data-reveal>
        <span class="eyebrow">${t(creative.eyebrow)}</span>
        <h2>${t(creative.title)}</h2>
        <p>${t(creative.intro)}</p>
      </div>
      <div class="reels" data-stagger>
        ${creative.reels.map((r) => `
        <figure class="reel" data-reveal>
          <div class="reel__frame">
            <video src="./${r.src}" poster="./${r.poster}" muted loop playsinline preload="none"></video>
            ${r.silent ? '' : `<button class="reel__sound" aria-pressed="false" aria-label="${t(creative.sound.on)}">${icons.play}<span>${t(creative.sound.off)}</span></button>`}
          </div>
          <figcaption><strong>${t(r.title)}</strong><span>${r.client} · ${t(r.note)}</span></figcaption>
        </figure>`).join('')}
      </div>
      <div class="creative__bottom">
        <div class="webs" data-stagger>
          <h3 class="about__label">${t(creative.web.label)}</h3>
          ${creative.web.items.map((w) => `
          <a class="card web" href="${w.href}" target="_blank" rel="noopener" data-reveal>
            <span><strong>${w.name}</strong><small>${t(w.text)}</small></span>${icons.arrowUpRight}
          </a>`).join('')}
        </div>
        <div class="creative__tools" data-reveal>${creative.tools.map((x) => `<span class="chip">${x}</span>`).join('')}</div>
      </div>
    </div>
  </section>`,

  init() {
    const reels = [...document.querySelectorAll('.reel')];
    // Autoplay muted while visible; pause when scrolled away.
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      const v = e.target.querySelector('video');
      if (e.isIntersecting) v.play().catch(() => {}); else v.pause();
    }), { threshold: 0.5 });
    reels.forEach((r) => {
      io.observe(r);
      const v = r.querySelector('video');
      const b = r.querySelector('.reel__sound');
      if (!b) return;
      b.addEventListener('click', () => {
        const on = v.muted;
        // Only one reel plays sound at a time.
        reels.forEach((o) => { o.querySelector('video').muted = true; o.classList.remove('has-sound'); const s = o.querySelector('.reel__sound span'); if (s) s.textContent = t(creative.sound.off); });
        if (on) { v.muted = false; v.currentTime = 0; v.play(); r.classList.add('has-sound'); b.querySelector('span').textContent = t(creative.sound.on); }
        b.setAttribute('aria-pressed', String(on));
      });
    });
  },
};

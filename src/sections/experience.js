import { experience } from '../content/experience.js';
import { t } from '../lib/i18n.js';
import { icons } from '../lib/icons.js';
import '../styles/experience.css';

// Experience is the drawing's rail: each role has a marker the line passes through.
export default {
  id: 'experience',
  render: () => `
  <section class="section" id="experience">
    <div class="wrap">
      <span class="xp__turn" data-anchor="turn" aria-hidden="true"></span>
      <div class="section-head xp__head">
        <span class="eyebrow" data-reveal>${t(experience.eyebrow)}</span>
        <h2 data-split>${t(experience.title)}</h2>
        <p data-reveal>${t(experience.intro)}</p>
      </div>
      <ol class="xp">
        ${experience.items.map((x) => `
        <li class="xp__row" data-reveal>
          <span class="xp__mark" data-rail aria-hidden="true"></span>
          <div class="xp__when"><span class="xp__date">${t(x.date)}</span></div>
          <div class="xp__body">
            <h3>${t(x.role)}</h3>
            <p class="xp__company">${x.link
              ? `<a href="${x.link}" target="_blank" rel="noopener">${x.company} ${icons.arrowUpRight}</a>`
              : x.company}</p>
            <p class="xp__text">${t(x.text)}</p>
            <p class="xp__stack">${x.tags.map((g) => `<span>${g}</span>`).join('')}</p>
            ${x.caseId ? `<a class="xp__case" href="#${x.caseId === 'cloud' ? 'cloud' : `case-${x.caseId}`}">${t(experience.seeCase)} ${icons.arrow}</a>` : ''}
          </div>
        </li>`).join('')}
      </ol>
    </div>
  </section>`,

  init() {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.querySelector('.xp__mark')?.classList.add('is-on')), { rootMargin: '0px 0px -35% 0px' });
    document.querySelectorAll('.xp__row').forEach((r) => io.observe(r));
  },
};

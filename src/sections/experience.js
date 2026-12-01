import { experience } from '../content/experience.js';
import { t } from '../lib/i18n.js';
import { icons } from '../lib/icons.js';
import '../styles/experience.css';

export default {
  id: 'experience',
  render: () => `
  <section class="section" id="experience" data-shape="none">
    <div class="wrap exp">
      <div class="exp__side">
        <div class="section-head">
          <span class="eyebrow" data-reveal>${t(experience.eyebrow)}</span>
          <h2 data-split>${t(experience.title)}</h2>
          <p data-reveal>${t(experience.intro)}</p>
        </div>
      </div>
      <ol class="exp__list" data-stagger>
        ${experience.items.map((x, i) => `
        <li class="exp__row" data-reveal>
          <span class="exp__idx" dir="ltr">${String(i + 1).padStart(2, '0')}</span>
          <div class="exp__body">
            <div class="exp__top">
              <h3>${t(x.role)}</h3>
              <span class="exp__date">${t(x.date)}</span>
            </div>
            <p class="exp__company">${x.link
              ? `<a href="${x.link}" target="_blank" rel="noopener">${x.company} ${icons.arrowUpRight}</a>`
              : x.company}</p>
            <p class="exp__text">${t(x.text)}</p>
            <p class="exp__tags">${x.tags.map((g) => `<span>${g}</span>`).join('')}</p>
            ${x.caseId ? `<a class="exp__case" href="#${x.caseId === 'cloud' ? 'cloud' : `case-${x.caseId}`}">${t(experience.seeCase)} ${icons.arrow}</a>` : ''}
          </div>
        </li>`).join('')}
      </ol>
    </div>
  </section>`,
};

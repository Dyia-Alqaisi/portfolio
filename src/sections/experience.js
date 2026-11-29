import { experience } from '../content/experience.js';
import { t } from '../lib/i18n.js';
import { icons } from '../lib/icons.js';
import '../styles/experience.css';

export default {
  id: 'experience',
  render: () => `
  <section class="section" id="experience">
    <div class="wrap exp">
      <div class="section-head exp__head" data-reveal>
        <span class="eyebrow">${t(experience.eyebrow)}</span>
        <h2>${t(experience.title)}</h2>
        <p>${t(experience.intro)}</p>
      </div>
      <ol class="exp__list" data-stagger>
        ${experience.items.map((x) => `
        <li class="exp__item" data-reveal>
          <span class="exp__dot" aria-hidden="true"></span>
          <div class="exp__meta"><span class="exp__date">${t(x.date)}</span></div>
          <div class="card exp__card">
            <h3>${t(x.role)}</h3>
            <p class="exp__company">${x.link
              ? `<a href="${x.link}" target="_blank" rel="noopener">${x.company} ${icons.arrowUpRight}</a>`
              : x.company}</p>
            <p class="exp__text">${t(x.text)}</p>
            <div class="exp__tags">${x.tags.map((g) => `<span class="chip">${g}</span>`).join('')}</div>
          </div>
        </li>`).join('')}
      </ol>
    </div>
  </section>`,
};

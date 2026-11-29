import { about } from '../content/about.js';
import { t } from '../lib/i18n.js';
import '../styles/about.css';

export default {
  id: 'about',
  render: () => `
  <section class="section" id="about" data-shape="network" data-shape-fade="1" data-shape-scrub>
    <div class="wrap">
      <div class="stage-row">
        <div class="about__main">
          <div class="section-head">
            <span class="eyebrow" data-reveal>${t(about.eyebrow)}</span>
            <h2 data-split>${t(about.title)}</h2>
          </div>
          <div class="about__text" data-stagger>
            ${about.paragraphs.map((p) => `<p data-reveal>${t(p)}</p>`).join('')}
          </div>
          <p class="about__focus" data-reveal>${about.focus.map((f) => `<span>${t(f)}</span>`).join('')}</p>
        </div>
        <div class="stage stage--wide" data-stage aria-hidden="true"><span class="stage__label" dir="ltr">model.layers = 5</span></div>
      </div>
      <div class="facts" data-stagger>
        <div class="fact" data-reveal>
          <h3 class="label">${t(about.education.label)}</h3>
          ${about.education.items.map((e) => `
            <strong class="fact__title">${t(e.school)}</strong>
            <span>${t(e.degree)}</span>
            <span class="fact__date">${t(e.date)}</span>
            <p class="fact__note">${t(e.note)}</p>`).join('')}
        </div>
        <div class="fact" data-reveal>
          <h3 class="label">${t(about.leadership.label)}</h3>
          <ul class="fact__list">
            ${about.leadership.items.map((l) => `<li><strong>${t(l.org)}</strong><span>${t(l.text)}</span></li>`).join('')}
          </ul>
        </div>
        <div class="fact" data-reveal>
          <h3 class="label">${t(about.languages.label)}</h3>
          <p class="fact__note">${t(about.languages.text)}</p>
        </div>
      </div>
    </div>
  </section>`,
};

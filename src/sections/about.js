import { about } from '../content/about.js';
import { t } from '../lib/i18n.js';
import '../styles/about.css';

export default {
  id: 'about',
  render: () => `
  <section class="section" id="about">
    <div class="wrap about">
      <div class="about__main">
        <div class="section-head" data-reveal>
          <span class="eyebrow">${t(about.eyebrow)}</span>
          <h2>${t(about.title)}</h2>
        </div>
        <div class="about__text" data-stagger>
          ${about.paragraphs.map((p) => `<p data-reveal>${t(p)}</p>`).join('')}
        </div>
        <div class="about__focus" data-stagger>
          ${about.focus.map((f) => `<span class="chip" data-reveal>${t(f)}</span>`).join('')}
        </div>
      </div>
      <aside class="about__side" data-stagger>
        <div class="card about__card" data-reveal>
          <h3 class="about__label">${t(about.education.label)}</h3>
          ${about.education.items.map((e) => `
            <div class="about__edu">
              <strong>${t(e.school)}</strong>
              <span>${t(e.degree)}</span>
              <span class="about__date">${t(e.date)}</span>
              <p>${t(e.note)}</p>
            </div>`).join('')}
        </div>
        <div class="card about__card" data-reveal>
          <h3 class="about__label">${t(about.leadership.label)}</h3>
          <ul class="about__list">
            ${about.leadership.items.map((l) => `<li><strong>${t(l.org)}</strong><span>${t(l.text)}</span></li>`).join('')}
          </ul>
        </div>
        <div class="card about__card" data-reveal>
          <h3 class="about__label">${t(about.languages.label)}</h3>
          <p>${t(about.languages.text)}</p>
        </div>
      </aside>
    </div>
  </section>`,
};

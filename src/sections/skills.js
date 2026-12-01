import { skills } from '../content/skills.js';
import { t } from '../lib/i18n.js';
import '../styles/skills.css';

export default {
  id: 'skills',
  render: () => `
  <section class="section" id="skills" data-shape="embedding" data-shape-fade="1">
    <div class="wrap">
      <div class="stage-row">
        <div class="section-head">
          <span class="eyebrow" data-reveal>${t(skills.eyebrow)}</span>
          <h2 data-split>${t(skills.title)}</h2>
        </div>
        <div class="stage" data-stage aria-hidden="true">${skills.groups.map((g) => `<span class="embed-label" data-embed-label>${t(g.name)}</span>`).join('')}</div>
      </div>
      <div class="skills" data-stagger>
        ${skills.groups.map((g, i) => `
        <div class="skill" data-reveal>
          <span class="skill__num" dir="ltr">${String(i + 1).padStart(2, '0')}</span>
          <h3>${t(g.name)}</h3>
          <p class="skill__items">${g.items.map((x) => `<span>${x}</span>`).join('')}</p>
          <p class="skill__used"><span>${t(skills.usedIn)}</span> ${t(g.used)}</p>
        </div>`).join('')}
      </div>
      <h3 class="label certs__label" data-reveal>${t(skills.certs.label)}</h3>
      <ul class="certs" data-stagger>
        ${skills.certs.items.map((c) => `<li class="cert" data-reveal><span>${c.issuer}</span><strong>${t(c.name)}</strong></li>`).join('')}
      </ul>
    </div>
  </section>`,
};

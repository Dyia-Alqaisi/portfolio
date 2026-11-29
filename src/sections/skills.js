import { skills } from '../content/skills.js';
import { t } from '../lib/i18n.js';
import '../styles/skills.css';

export default {
  id: 'skills',
  render: () => `
  <section class="section" id="skills">
    <div class="wrap">
      <div class="section-head" data-reveal>
        <span class="eyebrow">${t(skills.eyebrow)}</span>
        <h2>${t(skills.title)}</h2>
      </div>
      <div class="skills" data-stagger>
        ${skills.groups.map((g, i) => `
        <div class="card skill" data-reveal>
          <span class="skill__num">${String(i + 1).padStart(2, '0')}</span>
          <h3>${t(g.name)}</h3>
          <div class="skill__items">${g.items.map((x) => `<span class="chip">${x}</span>`).join('')}</div>
        </div>`).join('')}
      </div>
      <h3 class="about__label certs__label" data-reveal>${t(skills.certs.label)}</h3>
      <ul class="certs" data-stagger>
        ${skills.certs.items.map((c) => `<li class="cert" data-reveal><span>${c.issuer}</span><strong>${t(c.name)}</strong></li>`).join('')}
      </ul>
    </div>
  </section>`,
};

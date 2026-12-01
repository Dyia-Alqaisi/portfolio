import { about } from '../content/about.js';
import { t } from '../lib/i18n.js';
import { icons } from '../lib/icons.js';
import '../styles/about.css';

export default {
  id: 'about',
  render: () => `
  <section class="section" id="about" data-shape="none">
    <div class="wrap about2">
      <div class="section-head">
        <span class="eyebrow" data-reveal>${t(about.eyebrow)}</span>
        <h2 data-split>${t(about.title)}</h2>
        ${about.paragraphs.map((p) => `<p class="about__lead" data-reveal>${t(p)}</p>`).join('')}
      </div>
      <div class="about2__side" data-stagger>
        <dl class="facts2">
          ${about.facts.map((f) => `<div data-reveal><dt class="label">${t(f.k)}</dt><dd>${t(f.v)}</dd></div>`).join('')}
        </dl>
        <div class="community" data-reveal>
          <h3 class="label">${t(about.community.label)}</h3>
          <ul>${about.community.items.map((c) => `<li>${c.href ? `<a href="${c.href}" target="_blank" rel="noopener">${t(c)} ${icons.arrowUpRight}</a>` : t(c)}</li>`).join('')}</ul>
        </div>
      </div>
    </div>
  </section>`,
};

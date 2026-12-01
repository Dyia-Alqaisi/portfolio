import { cloud } from '../content/cloud.js';
import { t } from '../lib/i18n.js';
import { icons } from '../lib/icons.js';
import '../styles/cloud.css';

export default {
  id: 'cloud',
  render: () => `
  <section class="section" id="cloud" data-shape="cloud" data-shape-fade="1">
    <div class="wrap">
      <div class="stage-row">
        <div class="section-head">
          <span class="eyebrow" data-reveal>${t(cloud.eyebrow)}</span>
          <h2 data-split>${t(cloud.title)}</h2>
          <p data-reveal>${t(cloud.intro)}</p>
        </div>
        <div class="stage stage--tall" data-stage aria-hidden="true"><span class="stage__label" dir="ltr">requirements → architecture → price</span></div>
      </div>
      <ol class="csteps" data-stagger>
        ${cloud.steps.map((s, i) => `
        <li class="cstep" data-reveal>
          <span class="cstep__n" dir="ltr">${String(i + 1).padStart(2, '0')}</span>
          <strong>${t(s.k)}</strong>
          <span>${t(s.v)}</span>
        </li>`).join('')}
      </ol>
      <div class="cevidence" data-reveal>
        <h3 class="label">${t(cloud.evidence.label)}</h3>
        <ul>
          ${cloud.evidence.items.map((e) => `
          <li>
            <span class="cevidence__k">${t(e.k)}</span>
            ${e.href
              ? `<a href="${e.href}" ${e.href.startsWith('#') ? '' : 'target="_blank" rel="noopener"'}>${t(e.v)} ${icons.arrowUpRight}</a>`
              : `<span>${t(e.v)}</span>`}
          </li>`).join('')}
        </ul>
      </div>
    </div>
  </section>`,
};

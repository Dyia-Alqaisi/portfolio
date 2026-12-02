import { cloud } from '../content/cloud.js';
import { t } from '../lib/i18n.js';
import { icons } from '../lib/icons.js';
import '../styles/cloud.css';
import { storyMarkup, mountStory } from '../lib/storyboard.js';
import { cloudwork } from '../explainers/cloudwork.js';

export default {
  id: 'cloud',
  render: () => `
  <section class="section" id="cloud" >
    <div class="wrap">
      <div class="stage-row">
        <div class="section-head">
          <span class="eyebrow" data-reveal>${t(cloud.eyebrow)}</span>
          <h2 data-split>${t(cloud.title)}</h2>
          <p data-reveal>${t(cloud.intro)}</p>
        </div>
      </div>
      <div class="case__story">${storyMarkup(cloudwork)}</div>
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

  init() { mountStory(cloudwork); },
};

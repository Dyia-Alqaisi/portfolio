import { contact } from '../content/contact.js';
import { profile } from '../content/profile.js';
import { t } from '../lib/i18n.js';
import { icons } from '../lib/icons.js';

const L = profile.links;

export default {
  id: 'contact',
  render: () => {
    const items = [
      { icon: 'mail', label: contact.labels.email, value: L.email, href: `mailto:${L.email}` },
      { icon: 'whatsapp', label: contact.labels.whatsapp, value: '+962 78 695 9679', href: L.whatsapp, ext: true },
      { icon: 'linkedin', label: contact.labels.linkedin, value: 'in/dyia-alqaisi', href: L.linkedin, ext: true },
      { icon: 'github', label: contact.labels.github, value: 'Dyia-Alqaisi', href: L.github, ext: true },
      { icon: 'phone', label: contact.labels.phone, value: '+962 78 695 9679', href: `tel:${L.phone}` },
      { icon: 'youtube', label: contact.labels.youtube, value: '@alq-ai', href: L.youtube, ext: true },
    ];
    return `
  <section class="section contact" id="contact">
    <div class="wrap">
      <div class="stage-row contact__row">
        <div class="contact__head">
          <span class="eyebrow" data-reveal>${t(contact.eyebrow)}</span>
          <h2 data-split>${t(contact.title)}</h2>
          <p data-reveal>${t(contact.text)}</p>
          <div class="hero__cta" data-reveal>
            <a class="btn btn--primary" href="mailto:${L.email}" data-magnetic>${icons.mail} ${L.email}</a>
            <a class="btn" href="./${profile.cv}" download data-magnetic>${icons.download} ${t(contact.labels.cv)}</a>
            <a class="btn" href="./${profile.vcard}" download data-magnetic>${icons.contact} ${t(contact.labels.save)}</a>
          </div>
        </div>
        <div class="orb"><a href="mailto:${L.email}"><small>${t(contact.labels.email)}</small><strong dir="ltr">${L.email}</strong></a></div>
      </div>
      <ul class="contact__list" data-stagger>
        ${items.map((i) => `
        <li data-reveal><a href="${i.href}" ${i.ext ? 'target="_blank" rel="noopener"' : ''}>
          <span class="contact__icon">${icons[i.icon]}</span>
          <span class="contact__txt"><small>${t(i.label)}</small><span dir="ltr">${i.value}</span></span>
          ${icons.arrowUpRight}
        </a></li>`).join('')}
      </ul>
    </div>
  </section>`;
  },
};

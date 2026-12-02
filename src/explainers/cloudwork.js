// Cloud solutions explainer (UC-Tech) — input: a client's needs → output: a priced cloud design and follow-up.
// Generic service categories only; no client data or prices are shown.
import { t } from '../lib/i18n.js';
import { defs, solid, focus } from '../lib/storyboard.js';

const ID = 'cw';
const L = {
  summary: { en: 'Input: what a business needs  →  Output: a priced cloud design, followed through', ar: 'المدخل: احتياجات الشركة  ←  المخرج: تصميم سحابي مُسعَّر مع المتابعة' },
  client: { en: 'Client meeting', ar: 'اجتماع العميل' },
  needs: [{ en: 'users & traffic', ar: 'المستخدمون والحركة' }, { en: 'data to keep', ar: 'البيانات المحفوظة' }, { en: 'budget', ar: 'الميزانية' }],
  arch: { en: 'Architecture · Huawei Cloud', ar: 'المعمارية · Huawei Cloud' },
  parts: [{ en: 'Load balancer', ar: 'موازن الحمل' }, { en: 'Compute', ar: 'الحوسبة' }, { en: 'Database', ar: 'قاعدة البيانات' }, { en: 'Storage', ar: 'التخزين' }],
  price: { en: 'Pricing', ar: 'التسعير' },
  total: { en: 'monthly estimate', ar: 'تقدير شهري' },
  proposal: { en: 'Proposal sent', ar: 'تم إرسال العرض' },
  follow: { en: 'Follow-up', ar: 'المتابعة' },
  q: { en: 'Can we scale in summer?', ar: 'هل يمكن التوسّع في الصيف؟' },
  a: { en: 'Review capacity, update the design.', ar: 'نراجع السعة ونحدّث التصميم.' },
};

export const cloudwork = {
  id: 'cloudwork',
  summary: L.summary,
  tag: { en: 'Illustrative workflow · sample dialogue · no client data', ar: 'سير عمل توضيحي · حوار مثال · بلا بيانات عملاء' },
  svg: () => `
  <svg viewBox="0 0 800 460" role="img" aria-label="${t(L.summary)}">
    ${defs(ID)}
    <g class="scene">
      <g data-zone="client"><g id="cw-client">
        ${solid(ID, 32, 60, 190, 220, 14)}
        <text class="sv-tm tx" x="48" y="84">${t(L.client)}</text>
        <circle cx="72" cy="122" r="18" class="sv-human"/><circle cx="72" cy="117" r="6" style="fill:var(--bg-2)"/><path d="M60 133 q12 -12 24 0" style="fill:var(--bg-2)"/>
        <circle cx="118" cy="122" r="18" class="sv-in"/><circle cx="118" cy="117" r="6" style="fill:var(--bg-2)"/><path d="M106 133 q12 -12 24 0" style="fill:var(--bg-2)"/>
        ${L.needs.map((n, i) => `<g class="cw-need" id="cw-n${i}"><rect x="48" y="${158 + i * 36}" width="158" height="28" rx="8" style="fill:color-mix(in srgb, var(--c-input) 14%, transparent);stroke:var(--c-input)"/><text class="sv-t tx" x="62" y="${177 + i * 36}" style="font-size:13px">${t(n)}</text></g>`).join('')}
      </g></g>

      <g data-zone="arch"><g id="cw-arch">
        ${solid(ID, 252, 40, 296, 260, 16)}
        <text class="sv-tm tx" x="270" y="64">${t(L.arch)}</text>
        <path id="cw-cloudline" d="M300 120 q-30 0 -30 -26 q0 -24 28 -24 q8 -24 36 -22 q22 -26 54 -10 q32 -10 44 14 q30 -2 32 24 q2 30 -30 30 z" transform="translate(96 62) scale(.72)" style="fill:none;stroke:var(--stroke-1);stroke-width:1.6"/>
        ${L.parts.map((p, i) => `<g class="cw-part" id="cw-p${i}"><rect x="${272 + (i % 2) * 136}" y="${152 + Math.floor(i / 2) * 64}" width="124" height="48" rx="10" style="fill:var(--surface-2);stroke:var(--edge)"/><text class="sv-t tx" x="${334 + (i % 2) * 136}" y="${181 + Math.floor(i / 2) * 64}" text-anchor="middle" style="font-size:13.5px">${t(p)}</text></g>`).join('')}
        <path class="cw-wire" d="M334 200 V216 M470 200 V216 M396 176 H408" style="fill:none;stroke:var(--c-think);stroke-width:1.6"/>
      </g></g>

      <g data-zone="price"><g id="cw-price">
        ${solid(ID, 578, 40, 190, 260, 16)}
        <text class="sv-tb tx" x="596" y="74">${t(L.price)}</text>
        ${L.parts.map((p, i) => `<g class="cw-row"><text class="sv-t2 tx" x="596" y="${110 + i * 34}">${t(p)}</text><rect x="596" y="${116 + i * 34}" width="${[86, 140, 112, 64][i]}" height="7" rx="3.5" style="fill:var(--c-out);opacity:.75"/></g>`).join('')}
        <path class="sv-line cw-row" d="M596 252 H750"/>
        <g class="cw-row"><rect x="596" y="262" width="120" height="22" rx="11" style="fill:none;stroke:var(--c-out)"/><text class="tx" x="656" y="277" text-anchor="middle" style="font:600 12px var(--font-body);fill:var(--c-out)">${t(L.total)}</text></g>
      </g></g>

      <g data-zone="follow"><g id="cw-follow">
        ${solid(ID, 252, 322, 516, 112, 16)}
        <text class="sv-tm tx" x="270" y="346">${t(L.follow)}</text>
        <g id="cw-sent"><rect x="270" y="360" width="150" height="30" rx="15" class="sv-out"/><text class="tx" x="345" y="380" text-anchor="middle" style="font:600 13px var(--font-body);fill:var(--accent-ink)">${t(L.proposal)} ✓</text></g>
        <g id="cw-q"><rect x="440" y="358" width="200" height="30" rx="12" style="fill:color-mix(in srgb, var(--c-human) 18%, transparent);stroke:var(--c-human)"/><text class="sv-t tx" x="452" y="378" style="font-size:12.5px">${t(L.q)}</text></g>
        <g id="cw-a"><rect x="500" y="394" width="250" height="30" rx="12" style="fill:color-mix(in srgb, var(--c-out) 14%, transparent);stroke:var(--c-out)"/><text class="sv-t tx" x="512" y="414" style="font-size:12.5px">${t(L.a)}</text></g>
      </g></g>

      <g id="cw-card" opacity="0"><rect x="-60" y="-14" width="120" height="28" rx="8" style="fill:var(--c-input)"/></g>
      <circle id="cw-packet" class="sv-out sv-glow" style="color:var(--c-out)" r="7" cx="0" cy="0" opacity="0"/>
    </g>
  </svg>`,

  beats: [
    { en: 'Understand what the client needs', ar: 'فهم احتياجات العميل' },
    { en: 'Design the architecture', ar: 'تصميم المعمارية' },
    { en: 'Price every component', ar: 'تسعير كل مكوّن' },
    { en: 'Send the proposal', ar: 'إرسال العرض' },
    { en: 'Follow up with the client', ar: 'متابعة العميل' },
  ],

  build(svg, tl, beat) {
    const q = (s) => [...svg.querySelectorAll(s)];
    const io = 'power3.inOut', out = 'power2.out';
    tl.set(['#cw-arch', '#cw-price', '#cw-follow', '#cw-card', '#cw-packet'].flatMap((s) => q(s)), { opacity: 0 });
    tl.set(q('[data-zone]'), { opacity: 1 }).set('.scene', { scale: 1, x: 0, y: 0, svgOrigin: '400 230' });
    tl.set(q('.cw-need, .cw-part, .cw-row'), { opacity: 0 }).set(['#cw-sent', '#cw-q', '#cw-a'].flatMap((s) => q(s)), { opacity: 0 });
    const cl = svg.querySelector('#cw-cloudline'); const CL = cl.getTotalLength(); tl.set(cl, { strokeDasharray: CL, strokeDashoffset: CL });
    const wire = svg.querySelector('.cw-wire'); const WL = wire.getTotalLength(); tl.set(wire, { strokeDasharray: WL, strokeDashoffset: WL });

    beat(0);
    focus(tl, svg, ['client'], { s: 1.3, x: 240, y: 20 }, 0.05);
    tl.to(q('.cw-need'), { opacity: 1, x: 0, duration: 0.35, stagger: 0.2, ease: 'back.out(1.6)' }, '+=0.3');

    beat(1);
    focus(tl, svg, ['client', 'arch'], { s: 1.1, x: 80, y: 20 }, '+=0.2');
    tl.to('#cw-arch', { opacity: 1, duration: 0.35, ease: out }, '<')
      .to(cl, { strokeDashoffset: 0, duration: 0.8, ease: io }, '-=0.1');
    // each need becomes a component of the design
    [[0, 0], [1, 2], [2, 3]].forEach(([n, p], k) => {
      tl.set('#cw-card', { opacity: 1, x: 127, y: 172 + n * 36 }, k ? '-=0.2' : '+=0')
        .to('#cw-card', { x: 334 + (p % 2) * 136, y: 176 + Math.floor(p / 2) * 64, scale: 0.6, duration: 0.55, ease: io })
        .to('#cw-card', { opacity: 0, duration: 0.12 })
        .to(`#cw-p${p}`, { opacity: 1, duration: 0.25 }, '<');
    });
    tl.to('#cw-p1', { opacity: 1, duration: 0.25 }).to(wire, { strokeDashoffset: 0, duration: 0.5, ease: out }, '<');

    beat(2);
    focus(tl, svg, ['arch', 'price'], { s: 1.08, x: -60, y: 24 }, '+=0.2', ['price']);
    tl.to('#cw-price', { opacity: 1, duration: 0.35, ease: out }, '<')
      .to(q('.cw-row'), { opacity: 1, duration: 0.3, stagger: 0.14, ease: out });

    beat(3);
    focus(tl, svg, ['price', 'follow'], { s: 1.06, x: -40, y: -40 }, '+=0.25', ['follow']);
    tl.to('#cw-follow', { opacity: 1, duration: 0.35, ease: out }, '<')
      .set('#cw-packet', { opacity: 1, attr: { cx: 672, cy: 300 } })
      .to('#cw-packet', { attr: { cx: 345, cy: 374 }, duration: 0.7, ease: io })
      .to('#cw-packet', { opacity: 0, duration: 0.15 })
      .fromTo('#cw-sent', { opacity: 0, scale: 0.85, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: 0.35, ease: 'back.out(2)' }, '<');

    beat(4);
    tl.fromTo('#cw-q', { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.4, ease: out }, '+=0.3')
      .fromTo('#cw-a', { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.4, ease: out }, '+=0.5')
      .to('#cw-p1 rect', { stroke: 'var(--c-out)', duration: 0.3 }, '<');
    focus(tl, svg, ['client', 'arch', 'price', 'follow'], { s: 1, x: 0, y: 0 }, '+=0.4', ['follow']);
  },
};

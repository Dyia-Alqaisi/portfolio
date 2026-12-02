// Mu'ayin explainer — input: car photos → outcome: a reviewed repair estimate (PDF).
// Beats: photos → photo check → damage + part outlines → repair/replace rules → JOD estimate → human review → PDF.
import { t } from '../lib/i18n.js';
import { defs, solid, focus } from '../lib/storyboard.js';

const L = {
  summary: { en: 'Input: car photos  →  Output: reviewed repair estimate', ar: 'المدخل: صور السيارة  ←  المخرج: تقدير إصلاح بعد المراجعة' },
  inspection: { en: 'Inspection', ar: 'الفحص' },
  dent: { en: 'dent', ar: 'انبعاج' }, scratch: { en: 'scratch', ar: 'خدش' },
  check: { en: 'damage types found', ar: 'أنواع الضرر المكتشفة' },
  outline: { en: 'damage outline', ar: 'حدود الضرر' }, part: { en: 'vehicle part · rear door', ar: 'القطعة · الباب الخلفي' },
  rules: { en: 'Rules: size × type × part', ar: 'القواعد: الحجم × النوع × القطعة' },
  repair: { en: 'repair', ar: 'إصلاح' }, replace: { en: 'replace', ar: 'استبدال' },
  estimate: { en: 'Estimate', ar: 'التقدير' },
  row1: { en: 'Rear door · dent', ar: 'الباب الخلفي · انبعاج' }, row1b: { en: 'repair · 105–150', ar: 'إصلاح · 105–150' },
  row2: { en: 'Paint · one panel', ar: 'دهان · لوح واحد' },
  demo: { en: 'DEMO prices', ar: 'أسعار تجريبية' },
  review: { en: 'Insurer review', ar: 'مراجعة شركة التأمين' }, reviewSub: { en: 'evidence + estimate', ar: 'الأدلة + التقدير' },
  approve: { en: 'Approve', ar: 'موافقة' }, assessor: { en: 'Assessor', ar: 'مُقيّم' },
  report: { en: 'Reviewed report', ar: 'تقرير بعد المراجعة' },
};

const ID = 'mu';
const car = `
  <path class="sv-ink" style="fill:var(--surface-2)" d="M-150 20 L-150 -5 Q-145 -20 -120 -22 L-80 -24 L-50 -55 Q-40 -62 -25 -62 L45 -62 Q60 -62 72 -52 L105 -26 L140 -20 Q155 -16 155 0 L155 20 Z"/>
  <path class="sv-line" d="M-42 -50 L-22 -56 L4 -56 L4 -28 L-55 -28 Z M14 -56 L44 -56 Q56 -55 64 -48 L86 -28 L14 -28 Z M9 -28 V18 M-60 -26 V18"/>
  <circle class="sv-ink" style="fill:var(--bg-2)" cx="-95" cy="22" r="22"/><circle class="sv-line" cx="-95" cy="22" r="9"/>
  <circle class="sv-ink" style="fill:var(--bg-2)" cx="100" cy="22" r="22"/><circle class="sv-line" cx="100" cy="22" r="9"/>
  <path class="sv-ink" style="stroke:var(--c-human)" d="M-34 -14 l8 6 -5 4 9 7"/>`;
const miniCar = (x, y) => `<g transform="translate(${x} ${y}) scale(.22)">${car}</g>`;

export const muayin = {
  id: 'muayin',
  summary: L.summary,
  tag: { en: 'Illustration · demo prices', ar: 'رسم توضيحي · أسعار تجريبية' },
  svg: () => `
  <svg viewBox="0 0 800 460" role="img" aria-label="${t(L.summary)}">
    ${defs(ID)}
    <g class="scene">

      <g data-zone="phone">
        <g id="mu-phone">${solid(ID, 40, 96, 112, 226, 18)}<rect class="sv-soft" x="51" y="118" width="90" height="182" rx="8"/><rect class="sv-line" x="80" y="104" width="32" height="5" rx="2.5"/></g>
        <g id="mu-card1">${solid(ID, 58, 132, 76, 56, 6)}${miniCar(96, 164)}</g>
        <g id="mu-card2">${solid(ID, 58, 198, 76, 56, 6)}${miniCar(96, 230)}</g>
      </g>

      <g data-zone="surface">
        ${solid(ID, 196, 56, 368, 276, 16)}
        <text class="sv-tm tx" x="214" y="82">${t(L.inspection)}</text>
        <g id="mu-car" transform="translate(380 214)">${car}</g>
        <rect id="mu-beam" class="sv-in sv-glow" style="color:var(--c-input)" x="206" y="66" width="5" height="256" rx="2.5" opacity="0"/>
        <g id="mu-chips">
          <g class="mu-chip"><rect class="sv-think" x="214" y="94" width="66" height="24" rx="12"/><text class="sv-tw tx" x="247" y="110" text-anchor="middle">${t(L.dent)}</text></g>
          <g class="mu-chip"><rect class="sv-think" x="286" y="94" width="78" height="24" rx="12" opacity=".55"/><text class="sv-tw tx" x="325" y="110" text-anchor="middle">${t(L.scratch)}</text></g>
          <text class="sv-t2 tx mu-chip" x="372" y="110">${t(L.check)}</text>
        </g>
        <g id="mu-m2"><path id="mu-dmg" class="sv-dash sv-s-think" d="M334 192 q18 -14 36 -4 q16 10 8 26 q-6 16 -26 14 q-22 -2 -24 -18 q-2 -10 6 -18z"/><path class="sv-s-think" d="M372 190 L440 140" style="fill:none;stroke-width:1"/><text class="sv-t2 tx" x="444" y="138" style="fill:var(--c-think)">${t(L.outline)}</text></g>
        <g id="mu-m3"><rect id="mu-part" class="sv-dash sv-s-in" x="320" y="158" width="69" height="76" rx="4"/><path class="sv-s-in" d="M330 234 L300 262" style="fill:none;stroke-width:1"/><text class="sv-t2 tx" x="214" y="272" style="fill:var(--c-input)">${t(L.part)}</text></g>
        <g id="mu-rules">
          <text class="sv-t2 tx" x="214" y="302">${t(L.rules)}</text>
          <g id="mu-repair"><rect id="mu-repair-bg" x="404" y="284" width="72" height="28" rx="14" style="fill:none;stroke:var(--c-out);stroke-width:1.5"/><text class="sv-t tx" x="440" y="303" text-anchor="middle" style="font-size:13px">${t(L.repair)}</text></g>
          <g opacity=".6"><rect x="484" y="284" width="72" height="28" rx="14" style="fill:none;stroke:var(--stroke-2)"/><text class="sv-t2 tx" x="520" y="303" text-anchor="middle">${t(L.replace)}</text></g>
        </g>
      </g>

      <g data-zone="estimate"><g id="mu-estz">
        ${solid(ID, 584, 56, 180, 276, 16)}
        <text class="sv-tb tx" x="602" y="90">${t(L.estimate)}</text>
        <g class="mu-row" id="mu-row1"><text class="sv-t tx" x="602" y="128" style="font-size:14px">${t(L.row1)}</text><text class="sv-t2 tx" x="602" y="148">${t(L.row1b)}</text></g>
        <g class="mu-row"><text class="sv-t tx" x="602" y="184" style="font-size:14px">${t(L.row2)}</text><text class="sv-t2 tx" x="602" y="204">55–95</text></g>
        <path class="sv-line mu-row" d="M602 228 H746"/>
        <text id="mu-total" class="sv-tb tx" x="602" y="266" style="font-size:24px;fill:var(--c-out)" dir="ltr">JOD 160–245</text>
        <g id="mu-demo"><rect x="602" y="284" width="104" height="22" rx="11" style="fill:none;stroke:var(--stroke-2)"/><text class="sv-tm tx" x="654" y="299" text-anchor="middle">${t(L.demo)}</text></g>
      </g></g>
      <circle id="mu-token" class="sv-think sv-glow" style="color:var(--c-think)" cx="352" cy="206" r="6" opacity="0"/>

      <g data-zone="review"><g id="mu-reviewz">
        ${solid(ID, 196, 352, 368, 84, 16)}
        <circle class="sv-human" cx="238" cy="394" r="17"/><circle cx="238" cy="389" r="5.5" style="fill:var(--bg-2)"/><path d="M227 403 q11 -11 22 0" style="fill:var(--bg-2)"/>
        <text class="sv-t tx" x="266" y="390">${t(L.review)}</text><text class="sv-t2 tx" x="266" y="409">${t(L.reviewSub)}</text>
        <g><rect id="mu-approve-bg" x="392" y="380" width="78" height="30" rx="15" style="fill:none;stroke:var(--c-out);stroke-width:1.5"/><text id="mu-approve-t" class="sv-t tx" x="431" y="400" text-anchor="middle" style="font-size:13px">${t(L.approve)}</text></g>
        <g opacity=".6"><rect x="478" y="380" width="78" height="30" rx="15" style="fill:none;stroke:var(--stroke-2)"/><text class="sv-t2 tx" x="517" y="399" text-anchor="middle" style="font-size:11.5px">${t(L.assessor)}</text></g>
        <circle id="mu-ripple" cx="431" cy="395" r="6" style="fill:none;stroke:var(--c-human);stroke-width:2" opacity="0"/>
        <path id="mu-cursor" class="sv-human" d="M0 0 L0 18 L5 13 L9 22 L12 21 L8 12 L15 12 Z" transform="translate(330 440)" opacity="0"/>
      </g></g>

      <g data-zone="pdf"><g id="mu-pdf">
        <g filter="url(#${ID}-depth)"><path d="M598 352 h56 l20 20 v64 h-76z" fill="url(#${ID}-panel)" class="sv-edge"/></g><path class="sv-line" d="M654 352 v20 h20"/>
        <path class="sv-line mu-pdf-l" d="M610 384 h48 M610 396 h54 M610 408 h38"/>
        <rect class="sv-out" x="684" y="364" width="48" height="24" rx="12"/><text class="sv-tw tx" x="708" y="380" text-anchor="middle" style="fill:var(--accent-ink)">PDF</text>
        <path id="mu-check" d="M690 410 l9 9 18 -20" style="fill:none;stroke:var(--c-out);stroke-width:3;stroke-linecap:round;stroke-linejoin:round"/>
        <text class="sv-t2 tx" x="598" y="452">${t(L.report)}</text>
      </g></g>
    </g>
  </svg>`,

  beats: [
    { en: 'Photograph the damage', ar: 'تصوير الضرر' },
    { en: 'Check which damage is visible', ar: 'فحص الأضرار الظاهرة' },
    { en: 'Outline the damage and the part', ar: 'تحديد الضرر والقطعة' },
    { en: 'Apply repair or replace rules', ar: 'تطبيق قواعد الإصلاح أو الاستبدال' },
    { en: 'Estimate the cost in JOD', ar: 'تقدير الكلفة بالدينار' },
    { en: 'A person reviews and decides', ar: 'إنسان يراجع ويقرر' },
    { en: 'Export the reviewed report', ar: 'تصدير التقرير بعد المراجعة' },
  ],

  build(svg, tl, beat) {
    const q = (s) => [...svg.querySelectorAll(s)];
    const one = (s) => svg.querySelector(s);
    const dash = (el) => { const L = el.getTotalLength(); return { strokeDasharray: L, strokeDashoffset: L }; };
    const io = 'power3.inOut', out = 'power2.out';

    // Initial state, re-applied every loop.
    tl.set(['#mu-car', '#mu-chips .mu-chip', '#mu-m2', '#mu-m3', '#mu-rules', '#mu-estz', '#mu-reviewz', '#mu-pdf', '#mu-token', '#mu-beam'].flatMap((s) => q(s)), { opacity: 0 });
    tl.set(q('[data-zone]'), { opacity: 1 }).set('.scene', { scale: 1, x: 0, y: 0, svgOrigin: '400 230' });
    tl.set(q('#mu-card1, #mu-card2'), { x: 0, y: 0, scale: 1, opacity: 1, transformOrigin: '50% 50%' });
    tl.set(q('.mu-row'), { opacity: 0 }).set('#mu-total', { opacity: 0 }).set('#mu-demo', { opacity: 0 });
    tl.set(one('#mu-dmg'), dash(one('#mu-dmg'))).set(one('#mu-part'), dash(one('#mu-part'))).set(one('#mu-check'), dash(one('#mu-check')));
    tl.set('#mu-approve-bg', { fill: 'none' }).set('#mu-repair-bg', { fill: 'none' }).set('#mu-approve-t', { fill: 'var(--text)' });

    // 1 · photos leave the phone and become the inspection image
    beat(0);
    focus(tl, svg, ['phone', 'surface'], { s: 1.06, x: 50, y: 0 }, 0.05);
    tl.from('#mu-phone', { y: 16, opacity: 0, duration: 0.55, ease: out }, '<')
      .to('#mu-card1', { x: 240, y: 34, scale: 1.45, duration: 0.7, ease: io }, '+=0.25')
      .to('#mu-card2', { x: 240, y: -30, scale: 1.45, duration: 0.7, ease: io }, '<0.12')
      .to(q('#mu-card1, #mu-card2'), { opacity: 0, duration: 0.3, ease: out }, '-=0.15')
      .to('#mu-car', { opacity: 1, duration: 0.45, ease: out }, '<');

    // 2 · photo check: a scan finds the damage types
    beat(1);
    focus(tl, svg, ['surface'], { s: 1.12, x: 20, y: 26 }, '-=0.15');
    tl.set('#mu-beam', { x: 0, opacity: 1 }, '<0.2')
      .to('#mu-beam', { x: 345, duration: 1.15, ease: 'power1.inOut' })
      .to('#mu-beam', { opacity: 0, duration: 0.2 }, '-=0.1')
      .fromTo(q('#mu-chips .mu-chip'), { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.3, stagger: 0.08, ease: 'back.out(2)' }, '-=0.25');

    // 3 · damage outline and the vehicle part resolve on the same image
    beat(2);
    tl.to('#mu-m2', { opacity: 1, duration: 0.2 }, '+=0.15')
      .to('#mu-dmg', { strokeDashoffset: 0, duration: 0.65, ease: io }, '<')
      .to('#mu-m3', { opacity: 1, duration: 0.2 }, '-=0.45')
      .to('#mu-part', { strokeDashoffset: 0, duration: 0.65, ease: io }, '<');

    // 4 · rules turn evidence into a decision
    beat(3);
    focus(tl, svg, ['surface'], { s: 1.1, x: 10, y: -18 }, '+=0.2');
    tl.to('#mu-rules', { opacity: 1, duration: 0.3, ease: out }, '<0.1')
      .set('#mu-token', { attr: { cx: 352, cy: 206 }, opacity: 1 }, '-=0.05')
      .to('#mu-token', { attr: { cx: 440, cy: 298 }, duration: 0.6, ease: io })
      .to('#mu-repair-bg', { fill: 'var(--c-out)', duration: 0.3, ease: out }, '-=0.05');

    // 5 · the evidence travels into the estimate row
    beat(4);
    focus(tl, svg, ['surface', 'estimate'], { s: 1.05, x: -60, y: 0 }, '+=0.15', ['estimate']);
    tl.to('#mu-estz', { opacity: 1, duration: 0.35, ease: out }, '<')
      .to('#mu-token', { attr: { cx: 600, cy: 136 }, duration: 0.65, ease: io }, '<0.1')
      .to('#mu-token', { opacity: 0, duration: 0.15 }, '-=0.05')
      .fromTo(q('.mu-row'), { opacity: 0, x: 8 }, { opacity: 1, x: 0, duration: 0.3, stagger: 0.09, ease: out }, '-=0.1')
      .fromTo('#mu-total', { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.4, ease: 'power3.out' }, '-=0.1')
      .to('#mu-demo', { opacity: 1, duration: 0.3 }, '-=0.15');

    // 6 · a person decides — the AI never approves on its own
    beat(5);
    focus(tl, svg, ['review', 'estimate'], { s: 1.08, x: 10, y: -50 }, '+=0.25', ['review']);
    tl.to('#mu-reviewz', { opacity: 1, duration: 0.35, ease: out }, '<')
      .set('#mu-cursor', { opacity: 1, x: 330, y: 444 }, '-=0.1')
      .to('#mu-cursor', { x: 434, y: 398, duration: 0.7, ease: io })
      .set('#mu-ripple', { opacity: 1, attr: { r: 6 } })
      .to('#mu-ripple', { attr: { r: 30 }, opacity: 0, duration: 0.55, ease: out })
      .to('#mu-approve-bg', { fill: 'var(--c-out)', duration: 0.25, ease: out }, '<')
      .to('#mu-approve-t', { fill: 'var(--accent-ink)', duration: 0.25 }, '<')
      .to('#mu-cursor', { opacity: 0, duration: 0.25 }, '+=0.15');

    // 7 · the reviewed report — back to the whole picture
    beat(6);
    focus(tl, svg, ['phone', 'surface', 'estimate', 'review', 'pdf'], { s: 1, x: 0, y: 0 }, '+=0.1', ['pdf']);
    tl.fromTo('#mu-pdf', { opacity: 0, y: -18 }, { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out' }, '<0.1')
      .to('#mu-check', { strokeDashoffset: 0, duration: 0.4, ease: out }, '-=0.1');
  },
};

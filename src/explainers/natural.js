// Natural Images explainer — input: everyday photos → output: one of eight classes (99.71% on the test set).
// Uses real photos from the project's dataset.
import { t } from '../lib/i18n.js';
import { defs, solid, focus } from '../lib/storyboard.js';

const ID = 'ni';
const CLASSES = [
  { en: 'airplane', ar: 'طائرة' }, { en: 'car', ar: 'سيارة' }, { en: 'cat', ar: 'قطة' }, { en: 'dog', ar: 'كلب' },
  { en: 'flower', ar: 'زهرة' }, { en: 'fruit', ar: 'فاكهة' }, { en: 'motorbike', ar: 'دراجة نارية' }, { en: 'person', ar: 'شخص' },
];
const L = {
  summary: { en: 'Input: everyday photos  →  Output: one of 8 classes · 99.71% on the test set', ar: 'المدخل: صور عادية  ←  المخرج: إحدى 8 فئات · 99.71% على مجموعة الاختبار' },
  photos: { en: 'Photos', ar: 'الصور' },
  prep: { en: 'fix rotation · keep proportions', ar: 'تصحيح الدوران · حفظ النسب' },
  backbone: { en: 'MobileNetV2', ar: 'MobileNetV2' },
  pre: { en: 'pretrained features', ar: 'سمات مدرّبة مسبقاً' },
  head: { en: 'new 8-class head', ar: 'طبقة جديدة لـ 8 فئات' },
  unseen: { en: 'unseen photo', ar: 'صورة جديدة' },
  plaque: { en: 'test accuracy', ar: 'دقة الاختبار' },
};
const PHOTOS = [
  { src: 'cat', x: 52, y: 92, rot: -12 },
  { src: 'car', x: 70, y: 188, rot: 90 },
  { src: 'flower', x: 48, y: 290, rot: 8 },
];

const photo = (p, i) => `
  <g class="ni-photo" id="ni-p${i}" data-rot="${p.rot}">
    <g class="ni-pad"><rect x="${p.x - 8}" y="${p.y - 8}" width="112" height="96" rx="6" style="fill:var(--bg-2);stroke:var(--edge)"/></g>
    <clipPath id="ni-c${i}"><rect x="${p.x}" y="${p.y}" width="96" height="72" rx="4"/></clipPath>
    <image class="tx" href="./projects/natural/${p.src}.jpg" x="${p.x}" y="${p.y}" width="96" height="72" preserveAspectRatio="xMidYMid slice" clip-path="url(#ni-c${i})"/>
  </g>`;

export const natural = {
  id: 'natural',
  summary: L.summary,
  tag: { en: 'Illustration · real dataset photos', ar: 'رسم توضيحي · صور حقيقية من البيانات' },
  svg: () => `
  <svg viewBox="0 0 800 460" role="img" aria-label="${t(L.summary)}">
    ${defs(ID)}
    <g class="scene">
      <g data-zone="photos">
        <text class="sv-tm tx" x="44" y="72">${t(L.photos)}</text>
        ${PHOTOS.map(photo).join('')}
        <text id="ni-prep" class="sv-t2 tx" x="44" y="402">${t(L.prep)}</text>
      </g>

      <g data-zone="model"><g id="ni-model">
        ${solid(ID, 246, 120, 210, 220, 16)}
        <text class="sv-t tx" x="264" y="150">${t(L.backbone)}</text>
        <text class="sv-t2 tx" x="264" y="170">${t(L.pre)}</text>
        ${[0, 1, 2, 3, 4, 5].map((i) => `<rect class="ni-layer" x="${264 + i * 28}" y="${192 + Math.abs(i - 2.5) * 10}" width="20" height="${110 - Math.abs(i - 2.5) * 20}" rx="5" style="fill:var(--surface-2);stroke:var(--edge)"/>`).join('')}
        <g transform="translate(430 140)"><rect x="-8" y="-2" width="16" height="12" rx="2" style="fill:var(--stroke-2)"/><path d="M-5 -2 v-4 a5 5 0 0 1 10 0 v4" style="fill:none;stroke:var(--stroke-2);stroke-width:2"/></g>
      </g></g>

      <g data-zone="head"><g id="ni-head">
        ${solid(ID, 476, 186, 60, 88, 12)}
        <text class="sv-t2 tx" x="476" y="292" style="font-size:11px">${t(L.head)}</text>
        ${[0, 1, 2].map((i) => `<rect class="ni-hl" x="488" y="${200 + i * 22}" width="36" height="14" rx="4" style="fill:var(--surface-2);stroke:var(--edge)"/>`).join('')}
      </g></g>

      <g data-zone="classes"><g id="ni-classes">
        ${CLASSES.map((c, i) => `<g class="ni-bin" id="ni-b${i}">
          <rect x="${566 + (i % 2) * 104}" y="${86 + Math.floor(i / 2) * 76}" width="96" height="62" rx="10" style="fill:var(--panel-bot);stroke:var(--edge)"/>
          <text class="sv-t2 tx" x="${614 + (i % 2) * 104}" y="${122 + Math.floor(i / 2) * 76}" text-anchor="middle">${t(c)}</text></g>`).join('')}
      </g></g>

      <g id="ni-unseen" opacity="0">
        <clipPath id="ni-cu"><rect x="-48" y="-36" width="96" height="72" rx="4"/></clipPath>
        <rect x="-54" y="-42" width="108" height="84" rx="6" style="fill:var(--bg-2);stroke:var(--c-input);stroke-width:2"/>
        <image class="tx" href="./projects/natural/dog.jpg" x="-48" y="-36" width="96" height="72" preserveAspectRatio="xMidYMid slice" clip-path="url(#ni-cu)"/>
        <text class="sv-t2 tx" x="0" y="60" text-anchor="middle" style="fill:var(--c-input)">${t(L.unseen)}</text>
      </g>

      <g data-zone="plaque"><g id="ni-plaque">
        ${solid(ID, 246, 364, 290, 70, 14)}
        <text class="tx" x="266" y="408" style="font:600 30px var(--font-display);fill:var(--c-out)" dir="ltr">99.71%</text>
        <text class="sv-t2 tx" x="398" y="406">${t(L.plaque)}</text>
      </g></g>
    </g>
  </svg>`,

  beats: [
    { en: 'Start with everyday photos', ar: 'البدء بصور عادية' },
    { en: 'Fix rotation, keep proportions', ar: 'تصحيح الدوران وحفظ النسب' },
    { en: 'Reuse pretrained visual features', ar: 'إعادة استخدام سمات مدرّبة مسبقاً' },
    { en: 'Adapt the model to 8 classes', ar: 'تكييف النموذج لـ 8 فئات' },
    { en: 'Classify a photo it never saw', ar: 'تصنيف صورة لم يرها' },
    { en: '99.71% on the held-out test set', ar: '99.71% على مجموعة الاختبار' },
  ],

  build(svg, tl, beat) {
    const q = (s) => [...svg.querySelectorAll(s)];
    const io = 'power3.inOut', out = 'power2.out';
    const photos = q('.ni-photo');
    tl.set(['#ni-model', '#ni-head', '#ni-classes', '#ni-unseen', '#ni-plaque', '#ni-prep'].flatMap((s) => q(s)), { opacity: 0 });
    tl.set(q('[data-zone]'), { opacity: 1 }).set('.scene', { scale: 1, x: 0, y: 0, svgOrigin: '400 230' });
    photos.forEach((p) => tl.set(p, { rotation: +p.dataset.rot, svgOrigin: `${+p.querySelector('image').getAttribute('x') + 48} ${+p.querySelector('image').getAttribute('y') + 36}`, opacity: 1 }));
    tl.set(q('.ni-pad'), { opacity: 0 }).set(q('.ni-layer, .ni-hl'), { fill: 'var(--surface-2)' }).set(q('.ni-bin rect'), { stroke: 'var(--edge)', fill: 'var(--panel-bot)' });

    beat(0);
    focus(tl, svg, ['photos'], { s: 1.35, x: 260, y: 20 }, 0.05);
    tl.from(photos, { opacity: 0, y: 14, duration: 0.45, stagger: 0.12, ease: out }, '<');

    beat(1);
    tl.to(photos, { rotation: 0, duration: 0.7, stagger: 0.1, ease: io }, '+=0.3')
      .to(q('.ni-pad'), { opacity: 1, duration: 0.35, stagger: 0.08 }, '-=0.3')
      .to('#ni-prep', { opacity: 1, duration: 0.3 }, '-=0.2');

    beat(2);
    focus(tl, svg, ['photos', 'model'], { s: 1.08, x: 90, y: 0 }, '+=0.2');
    tl.to('#ni-model', { opacity: 1, duration: 0.35, ease: out }, '<')
      .to(photos, { x: 210, y: (i) => [120, 24, -80][i], scale: 0.4, opacity: 0, transformOrigin: '50% 50%', duration: 0.7, stagger: 0.08, ease: io })
      .to(q('.ni-layer'), { fill: 'var(--c-think)', duration: 0.18, stagger: 0.08, ease: out }, '-=0.3')
      .to(q('.ni-layer'), { fill: 'var(--surface-2)', duration: 0.3, stagger: 0.08 }, '-=0.25');

    beat(3);
    focus(tl, svg, ['model', 'head', 'classes'], { s: 1.04, x: -40, y: 0 }, '+=0.15');
    tl.to(['#ni-head', '#ni-classes'], { opacity: 1, duration: 0.35, ease: out }, '<')
      .to(q('.ni-hl'), { fill: 'var(--c-think)', duration: 0.2, stagger: 0.1 }, '-=0.05')
      .from(q('.ni-bin'), { opacity: 0, y: 8, duration: 0.3, stagger: 0.05, ease: out }, '-=0.2');

    beat(4);
    tl.set('#ni-unseen', { opacity: 1, x: 140, y: 230, scale: 0.9, transformOrigin: '50% 50%' }, '+=0.2')
      .from('#ni-unseen', { opacity: 0, scale: 0.6, duration: 0.4, ease: 'back.out(1.6)' })
      .to('#ni-unseen', { x: 350, y: 230, scale: 0.55, duration: 0.6, ease: io }, '+=0.2')
      .to(q('.ni-layer'), { fill: 'var(--c-think)', duration: 0.15, stagger: 0.05 }, '-=0.2')
      .to('#ni-unseen', { x: 718, y: 207, scale: 0.55, duration: 0.7, ease: io })
      .to(q('.ni-layer'), { fill: 'var(--surface-2)', duration: 0.3 }, '<')
      .to('#ni-b3 rect', { stroke: 'var(--c-out)', fill: 'color-mix(in srgb, var(--c-out) 16%, var(--panel-bot))', duration: 0.3 }, '-=0.15');

    beat(5);
    focus(tl, svg, ['model', 'classes', 'plaque'], { s: 1.03, x: 0, y: -24 }, '+=0.3', ['plaque', 'classes']);
    tl.fromTo('#ni-plaque', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }, '<0.1');
  },
};

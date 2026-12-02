// Rukon360° explainer — input: VR training + four body signals → output: an Arabic after-action report.
// Signals are illustrative traces, not recorded participant data.
import { t } from '../lib/i18n.js';
import { defs, solid, focus } from '../lib/storyboard.js';

const ID = 'rk';
const L = {
  summary: { en: 'Input: VR training + body signals  →  Output: an Arabic after-action report', ar: 'المدخل: تدريب VR + إشارات الجسم  ←  المخرج: تقرير عربي بعد التدريب' },
  vr: { en: 'VR training', ar: 'تدريب VR' },
  events: [{ en: 'target hit', ar: 'إصابة الهدف' }, { en: 'reaction time', ar: 'زمن الاستجابة' }],
  signals: ['ECG', 'EDA', 'EMG', { en: 'Breathing', ar: 'التنفس' }],
  timeline: { en: 'one timeline', ar: 'خط زمني واحد' },
  model: { en: 'Stress classifier', ar: 'مصنّف التوتر' },
  modelSub: { en: 'multimodal deep learning', ar: 'تعلّم عميق متعدد الوسائط' },
  out: { en: 'example: high stress', ar: 'مثال: توتر مرتفع' },
  acc: { en: '~91% reported accuracy', ar: 'دقة مُبلغ عنها ~91%' },
  refs: { en: 'Reference material', ar: 'مراجع' },
  llm: { en: 'Local LLM + RAG', ar: 'نموذج لغوي محلي + RAG' },
  llmSub: { en: 'runs on-premise', ar: 'يعمل محلياً' },
  report: { en: 'تقرير ما بعد التدريب', ar: 'تقرير ما بعد التدريب' },
};
const TRACES = [
  'M0 10 L20 10 L26 -14 L32 22 L38 10 L70 10 L76 -14 L82 22 L88 10 L120 10 L126 -14 L132 22 L138 10 L170 10 L176 -14 L182 22 L188 10 L230 10',
  'M0 14 C30 14 40 4 70 2 C100 0 120 12 150 10 C180 8 200 -4 230 -6',
  'M0 8 l6 -8 5 14 6 -12 5 10 6 -6 8 4 6 -10 5 12 6 -9 7 6 8 -2 6 -8 5 12 7 -10 6 8 9 -4 6 -9 5 11 6 -6 8 3 7 -7 6 9 8 -5 9 2 6 -8 5 10',
  'M0 6 C20 -8 40 -8 58 6 C76 20 96 20 115 6 C134 -8 154 -8 172 6 C190 20 210 20 230 6',
];

export const rukon = {
  id: 'rukon',
  summary: L.summary,
  tag: { en: 'Illustration · example signals and output', ar: 'رسم توضيحي · إشارات ومخرجات مثال' },
  svg: () => `
  <svg viewBox="0 0 800 460" role="img" aria-label="${t(L.summary)}">
    ${defs(ID)}
    <g class="scene">
      <g data-zone="vr"><g id="rk-vr">
        ${solid(ID, 36, 52, 230, 150, 14)}
        <text class="sv-tm tx" x="52" y="76">${t(L.vr)}</text>
        <g transform="translate(96 132)">
          <circle r="34" class="sv-ink" style="fill:var(--surface-2)"/>
          <rect x="-34" y="-14" width="68" height="26" rx="10" class="sv-in"/><rect x="-28" y="-8" width="24" height="14" rx="5" style="fill:var(--bg)"/><rect x="4" y="-8" width="24" height="14" rx="5" style="fill:var(--bg)"/>
        </g>
        ${L.events.map((e, i) => `<g class="rk-event"><rect x="150" y="${104 + i * 34}" width="104" height="26" rx="13" style="fill:none;stroke:var(--c-input)"/><text class="sv-t2 tx" x="202" y="${121 + i * 34}" text-anchor="middle">${t(e)}</text></g>`).join('')}
      </g></g>

      <g data-zone="signals"><g id="rk-sig">
        ${solid(ID, 36, 222, 300, 206, 14)}
        ${TRACES.map((d, i) => `<g transform="translate(96 ${258 + i * 44})"><text class="sv-tm tx" x="-48" y="12">${typeof L.signals[i] === 'string' ? L.signals[i] : t(L.signals[i])}</text><path class="rk-trace" d="${d}" style="fill:none;stroke:var(--c-input);stroke-width:1.8;stroke-linejoin:round"/></g>`).join('')}
        <g id="rk-cursor"><path d="M96 250 V418" style="stroke:var(--c-human);stroke-width:1.5;stroke-dasharray:4 4"/><text class="sv-t2 tx" x="104" y="244" style="fill:var(--c-human)">${t(L.timeline)}</text></g>
      </g></g>

      <g data-zone="model"><g id="rk-model">
        ${solid(ID, 372, 150, 176, 150, 16)}
        <text class="sv-t tx" x="388" y="180">${t(L.model)}</text>
        <text class="sv-t2 tx" x="388" y="198">${t(L.modelSub)}</text>
        ${[0, 1, 2, 3].map((i) => `<rect class="rk-layer" x="${390 + i * 38}" y="212" width="28" height="${62 - Math.abs(i - 1.5) * 14}" rx="6" transform="translate(0 ${Math.abs(i - 1.5) * 7})" style="fill:var(--surface-2);stroke:var(--edge)"/>`).join('')}
        <g id="rk-out"><rect x="388" y="312" width="146" height="28" rx="14" class="sv-human"/><text class="tx" x="461" y="331" text-anchor="middle" style="font:600 13px var(--font-body);fill:#1b1606">${t(L.out)}</text></g>
        <text id="rk-acc" class="sv-t2 tx" x="388" y="360">${t(L.acc)}</text>
      </g></g>

      <g data-zone="refs"><g id="rk-refs">
        ${solid(ID, 584, 40, 180, 110, 12)}
        <text class="sv-tm tx" x="600" y="64">${t(L.refs)}</text>
        ${[0, 1, 2].map((i) => `<g class="rk-doc"><rect x="${600 + i * 52}" y="76" width="40" height="54" rx="4" style="fill:var(--surface-2);stroke:var(--edge)"/><path d="M${607 + i * 52} 90 h26 M${607 + i * 52} 100 h20 M${607 + i * 52} 110 h24" class="sv-line"/></g>`).join('')}
      </g></g>

      <g data-zone="llm"><g id="rk-llm">
        ${solid(ID, 584, 170, 180, 86, 14)}
        <text class="sv-t tx" x="600" y="202">${t(L.llm)}</text>
        <text class="sv-t2 tx" x="600" y="222">${t(L.llmSub)}</text>
        <circle id="rk-llm-dot" cx="744" cy="194" r="6" class="sv-think"/>
      </g></g>

      <g data-zone="report"><g id="rk-report">
        <g filter="url(#${ID}-depth)"><path d="M592 276 h132 l24 24 v140 h-156z" fill="url(#${ID}-panel)" class="sv-edge"/></g><path class="sv-line" d="M724 276 v24 h24"/>
        <text class="tx" x="736" y="318" text-anchor="start" style="font:600 14px 'IBM Plex Sans Arabic', sans-serif;fill:var(--text)" direction="rtl">${L.report.ar}</text>
        ${[0, 1, 2, 3, 4].map((i) => `<rect class="rk-line" x="${606 + (i % 2) * 18}" y="${334 + i * 18}" width="${126 - (i % 2) * 18}" height="7" rx="3.5" style="fill:var(--stroke-2);opacity:.55"/>`).join('')}
      </g></g>

      <circle id="rk-packet" class="sv-glow" style="color:var(--c-think);fill:var(--c-think)" r="7" cx="0" cy="0" opacity="0"/>
      <g id="rk-chunk" opacity="0"><rect x="-20" y="-14" width="40" height="28" rx="4" style="fill:var(--c-input);opacity:.85"/></g>
    </g>
  </svg>`,

  beats: [
    { en: 'Train in virtual reality', ar: 'تدريب بالواقع الافتراضي' },
    { en: 'Capture four body signals', ar: 'التقاط أربع إشارات حيوية' },
    { en: 'Combine performance and signals', ar: 'دمج الأداء والإشارات' },
    { en: 'Classify the trainee’s stress', ar: 'تصنيف توتر المتدرّب' },
    { en: 'Retrieve relevant references', ar: 'استرجاع المراجع ذات الصلة' },
    { en: 'Write with a local LLM', ar: 'الكتابة بنموذج لغوي محلي' },
    { en: 'Deliver an Arabic report', ar: 'تسليم تقرير عربي' },
  ],

  build(svg, tl, beat) {
    const q = (s) => [...svg.querySelectorAll(s)];
    const io = 'power3.inOut', out = 'power2.out';
    tl.set(['#rk-sig', '#rk-model', '#rk-refs', '#rk-llm', '#rk-report', '#rk-packet', '#rk-chunk', '#rk-cursor', '#rk-out', '#rk-acc'].flatMap((s) => q(s)), { opacity: 0 });
    tl.set(q('[data-zone]'), { opacity: 1 }).set('.scene', { scale: 1, x: 0, y: 0, svgOrigin: '400 230' });
    tl.set(q('.rk-event'), { opacity: 0 }).set(q('.rk-layer'), { fill: 'var(--surface-2)' }).set(q('.rk-line'), { scaleX: 0, transformOrigin: 'right center' }).set('#rk-cursor', { x: 0 });
    q('.rk-trace').forEach((p) => { const L2 = p.getTotalLength(); tl.set(p, { strokeDasharray: L2, strokeDashoffset: L2 }); });

    beat(0);
    focus(tl, svg, ['vr'], { s: 1.25, x: 170, y: 90 }, 0.05);
    tl.from('#rk-vr', { opacity: 0, y: 12, duration: 0.5, ease: out }, '<')
      .to(q('.rk-event'), { opacity: 1, x: 0, duration: 0.35, stagger: 0.25, ease: 'back.out(1.6)' }, '+=0.2');

    beat(1);
    focus(tl, svg, ['vr', 'signals'], { s: 1.12, x: 140, y: 10 }, '+=0.15');
    tl.to('#rk-sig', { opacity: 1, duration: 0.35, ease: out }, '<')
      .to(q('.rk-trace'), { strokeDashoffset: 0, duration: 1.1, stagger: 0.12, ease: 'none' }, '-=0.1');

    beat(2);
    tl.set('#rk-cursor', { opacity: 1 }, '+=0.15')
      .to('#rk-cursor', { x: 220, duration: 1.1, ease: 'power1.inOut' })
      .to(q('.rk-event rect'), { stroke: 'var(--c-human)', duration: 0.25 }, '-=0.6');

    beat(3);
    focus(tl, svg, ['signals', 'model'], { s: 1.08, x: 40, y: 0 }, '+=0.15');
    tl.to('#rk-model', { opacity: 1, duration: 0.35, ease: out }, '<')
      .set('#rk-chunk', { opacity: 1, x: 300, y: 320 }, '<0.2')
      .to('#rk-chunk', { x: 430, y: 240, scale: 0.6, duration: 0.6, ease: io })
      .to('#rk-chunk', { opacity: 0, duration: 0.15 }, '-=0.05')
      .to(q('.rk-layer'), { fill: 'var(--c-think)', duration: 0.2, stagger: 0.12, ease: out }, '-=0.1')
      .to(q('.rk-layer'), { fill: 'var(--surface-2)', duration: 0.35, stagger: 0.12 }, '-=0.35')
      .fromTo('#rk-out', { opacity: 0, scale: 0.8, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: 0.35, ease: 'back.out(2)' }, '-=0.25')
      .to('#rk-acc', { opacity: 1, duration: 0.3 }, '-=0.1');

    beat(4);
    focus(tl, svg, ['model', 'refs', 'llm'], { s: 1.06, x: -60, y: 40 }, '+=0.25');
    tl.to(['#rk-refs', '#rk-llm'], { opacity: 1, duration: 0.35, ease: out }, '<')
      .fromTo(q('.rk-doc'), { y: 0 }, { y: -6, duration: 0.25, stagger: 0.1, yoyo: true, repeat: 1, ease: out })
      .to(q('.rk-doc rect'), { stroke: 'var(--c-input)', duration: 0.25 }, '<');

    beat(5);
    tl.set('#rk-packet', { opacity: 1, attr: { cx: 500, cy: 326 } }, '+=0.1')
      .to('#rk-packet', { attr: { cx: 600, cy: 214 }, duration: 0.6, ease: io })
      .set('#rk-chunk', { opacity: 1, x: 652, y: 130, scale: 0.5 }, '<')
      .to('#rk-chunk', { y: 200, opacity: 0, duration: 0.6, ease: io }, '<')
      .to('#rk-packet', { opacity: 0, duration: 0.15 })
      .fromTo('#rk-llm-dot', { scale: 1, transformOrigin: '50% 50%' }, { scale: 1.7, duration: 0.3, yoyo: true, repeat: 3, ease: out }, '<');

    beat(6);
    focus(tl, svg, ['llm', 'report'], { s: 1.1, x: -150, y: -70 }, '+=0.1');
    tl.to('#rk-report', { opacity: 1, duration: 0.35, ease: out }, '<')
      .to(q('.rk-line'), { scaleX: 1, duration: 0.3, stagger: 0.12, ease: out }, '-=0.1');
    focus(tl, svg, ['vr', 'signals', 'model', 'refs', 'llm', 'report'], { s: 1, x: 0, y: 0 }, '+=0.5', ['model', 'report']);
  },
};

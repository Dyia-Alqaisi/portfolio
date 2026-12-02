// EmotionCam explainer — input: a camera frame → output: an expression label on a live dashboard,
// with all inference running on the ESP32-S3 chip itself.
import { t } from '../lib/i18n.js';
import { defs, solid, focus } from '../lib/storyboard.js';

const ID = 'em';
const L = {
  summary: { en: 'Input: camera frame  →  Output: expression label, live — inference stays on the chip', ar: 'المدخل: إطار من الكاميرا  ←  المخرج: تعبير الوجه مباشرة — والاستدلال على الشريحة نفسها' },
  camera: { en: 'Camera', ar: 'الكاميرا' },
  frame: { en: 'frame', ar: 'إطار' },
  chip: { en: 'ESP32-S3 · on the device', ar: 'ESP32-S3 · على الجهاز' },
  model: { en: 'MobileNetV2 · INT8', ar: 'MobileNetV2 · INT8' },
  example: { en: 'example output', ar: 'مخرجات مثال' },
  labels: [{ en: 'happy', ar: 'سعيد' }, { en: 'neutral', ar: 'محايد' }, { en: 'surprise', ar: 'متفاجئ' }, { en: 'sad', ar: 'حزين' }],
  dash: { en: 'Live dashboard', ar: 'لوحة مباشرة' },
  wifi: { en: 'Wi-Fi', ar: 'واي فاي' },
};
const BARS = [0.82, 0.38, 0.22, 0.12];   // illustrative bar lengths (not measured values)

const face = (cx, cy, s = 1) => `
  <g transform="translate(${cx} ${cy}) scale(${s})">
    <circle r="30" class="sv-ink" style="fill:var(--surface-2)"/>
    <circle cx="-10" cy="-6" r="3" class="sv-fill"/><circle cx="10" cy="-6" r="3" class="sv-fill"/>
    <path class="em-mouth sv-ink" d="M-12 9 Q0 20 12 9"/>
  </g>`;

export const emotioncam = {
  id: 'emotioncam',
  summary: L.summary,
  tag: { en: 'Illustration · example output', ar: 'رسم توضيحي · مخرجات مثال' },
  svg: () => `
  <svg viewBox="0 0 800 460" role="img" aria-label="${t(L.summary)}">
    ${defs(ID)}
    <g class="scene">
      <g data-zone="camera">
        <g id="em-cam">
          ${solid(ID, 40, 150, 140, 104, 16)}
          <circle cx="110" cy="202" r="34" style="fill:var(--bg)" class="sv-edge"/><circle cx="110" cy="202" r="22" class="sv-in" opacity=".35"/><circle cx="110" cy="202" r="10" class="sv-in"/>
          <circle cx="160" cy="166" r="4" class="sv-human"/>
          <text class="sv-tm tx" x="52" y="278">${t(L.camera)}</text>
        </g>
        <g id="em-flash"><circle cx="110" cy="202" r="34" style="fill:none;stroke:var(--c-input);stroke-width:2"/></g>
        <g id="em-frame">${solid(ID, 46, 300, 128, 112, 10)}${face(110, 354)}<text class="sv-tm tx" x="58" y="404">${t(L.frame)}</text></g>
      </g>

      <g data-zone="chip">
        <g id="em-chip">
          ${Array.from({ length: 7 }, (_, i) => `<rect x="${306 + i * 28}" y="98" width="8" height="16" rx="2" class="sv-line" style="fill:var(--stroke-2)"/><rect x="${306 + i * 28}" y="326" width="8" height="16" rx="2" class="sv-line" style="fill:var(--stroke-2)"/>`).join('')}
          ${solid(ID, 290, 112, 220, 216, 18)}
          <text class="sv-tm tx" x="306" y="138">${t(L.chip)}</text>
          <text class="sv-t tx" x="306" y="166" style="font-size:14px">${t(L.model)}</text>
          ${[0, 1, 2, 3, 4].map((i) => `<rect class="em-layer" x="${306 + i * 38}" y="186" width="30" height="${110 - Math.abs(i - 2) * 22}" rx="6" style="fill:var(--surface-2);stroke:var(--edge)" transform="translate(0 ${Math.abs(i - 2) * 11})"/>`).join('')}
          <rect id="em-boundary" x="290" y="112" width="220" height="216" rx="18" style="fill:none;stroke:var(--c-think);stroke-width:2;stroke-dasharray:5 6" opacity="0"/>
        </g>
        <g id="em-tile" opacity="0">${Array.from({ length: 16 }, (_, i) => `<rect x="${(i % 4) * 12}" y="${Math.floor(i / 4) * 12}" width="10" height="10" rx="2" class="sv-in" opacity="${0.35 + ((i * 7) % 5) / 8}"/>`).join('')}</g>
      </g>

      <g data-zone="result"><g id="em-result">
        ${solid(ID, 560, 60, 210, 170, 14)}
        <text class="sv-t2 tx" x="752" y="98" text-anchor="end">${t(L.example)}</text><g id="em-label"><rect x="578" y="78" width="96" height="30" rx="15" class="sv-out"/><text class="tx" x="626" y="98" text-anchor="middle" style="font:600 15px var(--font-body);fill:var(--accent-ink)">${t(L.labels[0])}</text></g>
        ${L.labels.map((l, i) => `<g class="em-bar"><text class="sv-t2 tx" x="578" y="${138 + i * 24}">${t(l)}</text><rect x="652" y="${128 + i * 24}" width="100" height="10" rx="5" style="fill:var(--surface-2)"/><rect class="em-fill" x="652" y="${128 + i * 24}" width="${100 * BARS[i]}" height="10" rx="5" style="fill:${i ? 'var(--c-think)' : 'var(--c-out)'};opacity:${i ? 0.5 : 1}"/></g>`).join('')}
      </g></g>

      <g data-zone="dash"><g id="em-dash">
        ${solid(ID, 560, 256, 210, 176, 14)}
        <circle cx="578" cy="274" r="4" style="fill:#ff6159"/><circle cx="592" cy="274" r="4" style="fill:#ffbd2e"/><circle cx="606" cy="274" r="4" style="fill:#28c941"/>
        <text class="sv-tm tx" x="622" y="278">${t(L.dash)}</text>
        <path class="sv-line" d="M578 410 H752"/>
        <path id="em-chart" d="M578 392 L600 384 L622 388 L644 360 L666 370 L688 340 L710 352 L732 318 L752 324" style="fill:none;stroke:var(--c-out);stroke-width:2.2;stroke-linejoin:round"/>
        <circle id="em-live" cx="752" cy="324" r="5" class="sv-out"/>
        <g id="em-dlabel"><rect x="578" y="292" width="80" height="22" rx="11" style="fill:none;stroke:var(--c-out)"/><text class="tx" x="618" y="307" text-anchor="middle" style="font:600 12.5px var(--font-body);fill:var(--c-out)">${t(L.labels[0])}</text></g>
      </g></g>

      <g id="em-wifi" opacity="0">
        <path d="M520 262 q14 -14 28 0" style="fill:none;stroke:var(--c-out);stroke-width:2"/><path d="M512 254 q22 -22 44 0" style="fill:none;stroke:var(--c-out);stroke-width:2;opacity:.6"/>
        <text class="sv-tm tx" x="522" y="286">${t(L.wifi)}</text>
      </g>
      <circle id="em-packet" class="sv-out sv-glow" style="color:var(--c-out)" r="7" cx="0" cy="0" opacity="0"/>
    </g>
  </svg>`,

  beats: [
    { en: 'Capture a camera frame', ar: 'التقاط إطار من الكاميرا' },
    { en: 'Send the pixels into the chip', ar: 'إدخال البكسلات إلى الشريحة' },
    { en: 'Run MobileNetV2 (INT8) on the chip', ar: 'تشغيل MobileNetV2 على الشريحة' },
    { en: 'Classify the facial expression', ar: 'تصنيف تعبير الوجه' },
    { en: 'Send the result over Wi-Fi', ar: 'إرسال النتيجة عبر واي فاي' },
    { en: 'Watch it update live', ar: 'متابعة التحديث المباشر' },
  ],

  build(svg, tl, beat) {
    const q = (s) => [...svg.querySelectorAll(s)];
    const io = 'power3.inOut', out = 'power2.out';
    tl.set(['#em-frame', '#em-tile', '#em-result', '#em-dash', '#em-wifi', '#em-packet', '#em-boundary', '#em-flash'].flatMap((s) => q(s)), { opacity: 0 });
    tl.set(q('[data-zone]'), { opacity: 1 }).set('.scene', { scale: 1, x: 0, y: 0, svgOrigin: '400 230' });
    tl.set(q('.em-layer'), { fill: 'var(--surface-2)' }).set(q('.em-fill'), { scaleX: 0, transformOrigin: 'left center' });
    const chart = svg.querySelector('#em-chart'); const CL = chart.getTotalLength();
    tl.set(chart, { strokeDasharray: CL, strokeDashoffset: CL });

    beat(0);
    focus(tl, svg, ['camera'], { s: 1.18, x: 150, y: -10 }, 0.05);
    tl.set('#em-flash', { opacity: 1, scale: 1, transformOrigin: '50% 50%' }, '+=0.3')
      .to('#em-flash', { scale: 1.8, opacity: 0, duration: 0.6, ease: out })
      .fromTo('#em-frame', { opacity: 0, y: -16 }, { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out' }, '-=0.4');

    beat(1);
    focus(tl, svg, ['camera', 'chip'], { s: 1.08, x: 60, y: 0 }, '+=0.2');
    tl.set('#em-tile', { opacity: 1, x: 86, y: 330 }, '<')
      .to('#em-frame', { opacity: 0.5, duration: 0.3 }, '<')
      .to('#em-tile', { x: 376, y: 206, duration: 0.8, ease: io }, '<0.1')
      .to('#em-tile', { opacity: 0, scale: 0.6, transformOrigin: '50% 50%', duration: 0.3 }, '-=0.1');

    beat(2);
    focus(tl, svg, ['chip'], { s: 1.2, x: 0, y: 6 }, '+=0.1');
    tl.to('#em-boundary', { opacity: 1, duration: 0.3 }, '<0.2')
      .to(q('.em-layer'), { fill: 'var(--c-think)', duration: 0.25, stagger: 0.18, ease: out })
      .to(q('.em-layer'), { fill: 'var(--surface-2)', duration: 0.4, stagger: 0.18 }, '-=0.6');

    beat(3);
    focus(tl, svg, ['chip', 'result'], { s: 1.06, x: -50, y: 30 }, '+=0.15');
    tl.fromTo('#em-result', { opacity: 0, x: 14 }, { opacity: 1, x: 0, duration: 0.45, ease: 'power3.out' }, '<')
      .to(q('.em-fill'), { scaleX: 1, duration: 0.5, stagger: 0.06, ease: out }, '-=0.15')
      .fromTo('#em-label', { scale: 0.7, opacity: 0, transformOrigin: '50% 50%' }, { scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(2)' }, '-=0.2');

    beat(4);
    focus(tl, svg, ['chip', 'dash'], { s: 1.05, x: -40, y: -40 }, '+=0.2');
    tl.to('#em-dash', { opacity: 1, duration: 0.35, ease: out }, '<')
      .to('#em-wifi', { opacity: 1, duration: 0.3 }, '<0.1')
      .set('#em-packet', { opacity: 1, attr: { cx: 510, cy: 300 } })
      .to('#em-packet', { attr: { cx: 618, cy: 304 }, duration: 0.6, ease: io })
      .to('#em-packet', { opacity: 0, duration: 0.15 }, '-=0.05');

    beat(5);
    tl.to(chart, { strokeDashoffset: 0, duration: 1.4, ease: 'power1.inOut' }, '+=0.05')
      .fromTo('#em-live', { scale: 1, transformOrigin: '50% 50%' }, { scale: 1.6, yoyo: true, repeat: 3, duration: 0.3 }, '-=0.3');
    focus(tl, svg, ['camera', 'chip', 'result', 'dash'], { s: 1, x: 0, y: 0 }, '+=0.2', ['result', 'dash']);
  },
};

// Agentic OS explainer — input: four different AI agents → outcome: shared skills + memory, real work shipped.
import { t } from '../lib/i18n.js';
import { defs, solid, focus } from '../lib/storyboard.js';

const ID = 'ag';
const AGENTS = [
  { name: 'Claude Code', y: 112 },
  { name: 'Codex · ChatGPT', y: 186 },
  { name: 'Gemini', y: 260 },
  { name: 'Copilot', y: 334 },
];
const L = {
  summary: { en: 'Four AI agents  →  one shared brain  →  real work shipped', ar: 'أربعة وكلاء ذكاء اصطناعي  ←  دماغ مشترك واحد  ←  عمل حقيقي منجز' },
  title: { en: 'Agentic OS · control center', ar: 'Agentic OS · لوحة التحكم' },
  skills: { en: 'Shared skills', ar: 'مهارات مشتركة' },
  memory: { en: 'Shared memory', ar: 'ذاكرة مشتركة' },
  skillNames: [{ en: 'coding', ar: 'برمجة' }, { en: 'video-edit', ar: 'مونتاج فيديو' }, { en: 'design', ar: 'تصميم' }, { en: 'research', ar: 'بحث' }],
  saved: { en: 'client decision', ar: 'قرار العميل' },
  notes: [{ en: 'brand rules', ar: 'قواعد العلامة' }, { en: 'project notes', ar: 'ملاحظات المشروع' }],
  code: { en: 'Pull request', ar: 'طلب دمج' },
  merged: { en: 'merged ✓', ar: 'تم الدمج ✓' },
  ads: { en: 'Video ads · real output', ar: 'إعلانات فيديو · مخرجات حقيقية' },
};
// Connector from agent i to the shared library (through the MCP gate), and the way back.
const toLib = (y) => `M226 ${y} C262 ${y} 262 242 300 242 C338 242 340 220 382 220`;
const fromLib = (y) => `M382 220 C340 220 338 242 300 242 C262 242 262 ${y} 226 ${y}`;

export const agentic = {
  id: 'agentic',
  summary: L.summary,
  tag: { en: 'Illustrative workflow · real ad thumbnails', ar: 'سير عمل توضيحي · صور إعلانات حقيقية' },
  svg: () => `
  <svg viewBox="0 0 800 460" role="img" aria-label="${t(L.summary)}">
    ${defs(ID)}
    <g class="scene">

      <g data-zone="agents">
        ${AGENTS.map((a, i) => `
        <g class="ag-agent">${solid(ID, 40, a.y - 25, 186, 50, 12)}
          <circle class="sv-in" cx="66" cy="${a.y}" r="8"/><text class="sv-t tx" x="84" y="${a.y + 5}">${a.name}</text>
          <circle class="ag-ping" cx="66" cy="${a.y}" r="8" style="fill:none;stroke:var(--c-input);stroke-width:2" opacity="0"/></g>`).join('')}
      </g>

      <g data-zone="mcp">
        <g id="ag-mcp">
          <path d="M300 64 V430" style="stroke:var(--c-think);stroke-width:2;stroke-dasharray:4 6;fill:none"/>
          <rect x="272" y="229" width="56" height="26" rx="13" class="sv-think"/><text class="sv-tw tx" x="300" y="246" text-anchor="middle">MCP</text>
        </g>
        ${AGENTS.map((a, i) => `<path class="ag-link" id="ag-l${i}" d="${toLib(a.y)}" style="fill:none;stroke:var(--c-input);stroke-width:1.6;opacity:.85"/>
        <path id="ag-r${i}" d="${fromLib(a.y)}" style="fill:none;stroke:none"/>`).join('')}
      </g>

      <g data-zone="library"><g id="ag-lib">
        ${solid(ID, 382, 64, 188, 366, 14)}
        <text class="sv-tm tx" x="400" y="92">${t(L.skills)}</text>
        ${L.skillNames.map((s, i) => `<g class="ag-skill" id="ag-skill${i}"><rect x="400" y="${104 + i * 36}" width="152" height="28" rx="7" class="sv-soft"/><text class="sv-t tx" x="414" y="${123 + i * 36}" style="font-size:13.5px">${t(s)}</text></g>`).join('')}
        <text class="sv-tm tx" x="400" y="276">${t(L.memory)}</text>
        <rect id="ag-slot" x="400" y="288" width="152" height="28" rx="7" style="fill:none;stroke:var(--stroke-2);stroke-dasharray:3 4"/>
        <g id="ag-kept" opacity="0"><rect x="400" y="288" width="152" height="28" rx="7" class="sv-human"/><text class="tx" x="414" y="307" style="font:600 13px var(--font-body);fill:#1b1606">${t(L.saved)}</text></g>
        ${L.notes.map((n, i) => `<rect x="400" y="${324 + i * 36}" width="152" height="28" rx="7" class="sv-soft"/><text class="sv-t tx" x="414" y="${343 + i * 36}" style="font-size:13.5px">${t(n)}</text>`).join('')}
      </g></g>

      <g data-zone="code"><g id="ag-code">
        ${solid(ID, 594, 64, 182, 172, 12)}
        <text class="sv-tm tx" x="610" y="88">${t(L.code)}</text>
        <g font-family="var(--font-mono)" font-size="10.5">
          <rect class="ag-diff" x="608" y="98" width="154" height="18" rx="3" style="fill:color-mix(in srgb, #ef4444 20%, transparent)"/><text class="ag-diff tx" x="614" y="111" style="fill:var(--muted)">- sections = [hero, work]</text>
          <rect class="ag-diff" x="608" y="120" width="154" height="18" rx="3" style="fill:color-mix(in srgb, #22c55e 22%, transparent)"/><text class="ag-diff tx" x="614" y="133" style="fill:var(--text)">+ sections = [hero,</text>
          <rect class="ag-diff" x="608" y="142" width="154" height="18" rx="3" style="fill:color-mix(in srgb, #22c55e 22%, transparent)"/><text class="ag-diff tx" x="614" y="155" style="fill:var(--text)">+   experience, work]</text>
          <rect class="ag-diff" x="608" y="164" width="154" height="18" rx="3" style="fill:color-mix(in srgb, #22c55e 22%, transparent)"/><text class="ag-diff tx" x="614" y="177" style="fill:var(--text)">+ ci: build ✓</text>
        </g>
        <g id="ag-merged"><rect class="sv-out" x="608" y="196" width="104" height="26" rx="13"/><text class="tx" x="660" y="213" text-anchor="middle" style="font:600 13px var(--font-body);fill:var(--accent-ink)">${t(L.merged)}</text></g>
      </g></g>

      <g data-zone="video"><g id="ag-video">
        ${solid(ID, 594, 250, 182, 180, 12)}
        <text class="sv-tm tx" x="610" y="272">${t(L.ads)}</text>
        <clipPath id="ag-c1"><rect x="610" y="284" width="72" height="128" rx="8"/></clipPath>
        <clipPath id="ag-c2"><rect x="690" y="284" width="72" height="128" rx="8"/></clipPath>
        <image class="ag-thumb tx" href="./projects/agentic/sport-island-last-day.jpg" x="610" y="284" width="72" height="128" preserveAspectRatio="xMidYMid slice" clip-path="url(#ag-c1)"/>
        <image class="ag-thumb tx" href="./projects/agentic/sport-island-delivery-reel.jpg" x="690" y="284" width="72" height="128" preserveAspectRatio="xMidYMid slice" clip-path="url(#ag-c2)"/>
      </g></g>

      <g id="ag-skillcard" opacity="0"><rect x="-50" y="-14" width="100" height="28" rx="7" class="sv-think"/><text class="sv-tw tx" x="0" y="5" text-anchor="middle">${t(L.skillNames[1])}</text></g>
      <g id="ag-skillcard2" opacity="0"><rect x="-50" y="-14" width="100" height="28" rx="7" class="sv-think"/><text class="sv-tw tx" x="0" y="5" text-anchor="middle">${t(L.skillNames[1])}</text></g>
      <g id="ag-memcard" opacity="0"><rect x="-62" y="-14" width="124" height="28" rx="7" class="sv-human"/><text class="tx" x="0" y="5" text-anchor="middle" style="font:600 13px var(--font-body);fill:#1b1606">${t(L.saved)}</text></g>
      <g id="ag-memcard2" opacity="0"><rect x="-62" y="-14" width="124" height="28" rx="7" class="sv-human"/><text class="tx" x="0" y="5" text-anchor="middle" style="font:600 13px var(--font-body);fill:#1b1606">${t(L.saved)}</text></g>
      <circle id="ag-packet" class="sv-out sv-glow" style="color:var(--c-out)" r="7" cx="0" cy="0" opacity="0"/>
    </g>
  </svg>`,

  beats: [
    { en: 'Four AI agents, one workspace', ar: 'أربعة وكلاء، مساحة عمل واحدة' },
    { en: 'They connect through MCP', ar: 'يتصلون عبر MCP' },
    { en: 'Skills are written once, reused by all', ar: 'مهارة تُكتب مرة ويستخدمها الجميع' },
    { en: 'Memory carries between agents', ar: 'الذاكرة تنتقل بين الوكلاء' },
    { en: 'Coding work ships as pull requests', ar: 'البرمجة تُسلَّم كطلبات دمج' },
    { en: 'Video ads are produced end to end', ar: 'إنتاج إعلانات الفيديو بالكامل' },
  ],

  build(svg, tl, beat) {
    const q = (s) => [...svg.querySelectorAll(s)];
    const io = 'power3.inOut', out = 'power2.out';
    const along = (sel, path, extra = {}) => tl.to(sel, { motionPath: { path, align: path, alignOrigin: [0.5, 0.5] }, duration: 0.75, ease: io, ...extra });
    const links = q('.ag-link');

    tl.set([...q('.ag-agent'), '#ag-mcp', '#ag-lib', '#ag-code', '#ag-video', '#ag-skillcard', '#ag-skillcard2', '#ag-memcard', '#ag-memcard2', '#ag-packet', '#ag-kept'].flatMap((s) => (typeof s === 'string' ? q(s) : [s])), { opacity: 0 });
    tl.set(q('[data-zone]'), { opacity: 1 }).set('.scene', { scale: 1, x: 0, y: 0, svgOrigin: '400 230' });
    links.forEach((l) => { const len = l.getTotalLength(); tl.set(l, { strokeDasharray: len, strokeDashoffset: len }); });
    tl.set(q('.ag-diff'), { opacity: 0 }).set('#ag-merged', { opacity: 0 }).set(q('.ag-thumb'), { opacity: 0, y: 10 });

    beat(0);
    focus(tl, svg, ['agents', 'library'], { s: 1.04, x: 60, y: 0 }, 0.05, ['agents']);
    tl.fromTo(q('.ag-agent'), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.45, stagger: 0.09, ease: 'power3.out' }, '<')
      .fromTo('#ag-lib', { opacity: 0, x: 14 }, { opacity: 1, x: 0, duration: 0.55, ease: 'power3.out' }, '-=0.25');

    beat(1);
    tl.to('#ag-mcp', { opacity: 1, duration: 0.35, ease: out }, '+=0.2')
      .to(links, { strokeDashoffset: 0, duration: 0.65, stagger: 0.07, ease: io }, '-=0.15');

    // One skill card travels along the real connectors to two different agents; the library keeps it.
    beat(2);
    focus(tl, svg, ['agents', 'mcp', 'library'], { s: 1.06, x: 50, y: 0 }, '+=0.15');
    tl.to('#ag-skill1 rect', { fill: 'var(--c-think)', duration: 0.25 }, '<');
    tl.set('#ag-skillcard', { opacity: 1 }, '<0.2');
    along('#ag-skillcard', '#ag-r0');
    tl.to('#ag-skillcard', { opacity: 0, duration: 0.2 }, '-=0.05').to(q('.ag-ping')[0], { attr: { r: 18 }, opacity: 0, startAt: { opacity: 1, attr: { r: 8 } }, duration: 0.5 }, '<');
    tl.set('#ag-skillcard2', { opacity: 1 }, '-=0.45');
    along('#ag-skillcard2', '#ag-r2');
    tl.to('#ag-skillcard2', { opacity: 0, duration: 0.2 }, '-=0.05').to(q('.ag-ping')[2], { attr: { r: 18 }, opacity: 0, startAt: { opacity: 1, attr: { r: 8 } }, duration: 0.5 }, '<')
      .to('#ag-skill1 rect', { clearProps: 'fill', duration: 0.01 });

    // Codex saves a decision; it stays in memory; Copilot reads the same card later.
    beat(3);
    tl.set('#ag-memcard', { opacity: 1 }, '+=0.15');
    along('#ag-memcard', '#ag-l1');
    tl.to('#ag-memcard', { x: '+=94', y: '+=82', duration: 0.4, ease: out })
      .to('#ag-memcard', { opacity: 0, duration: 0.15 })
      .to('#ag-kept', { opacity: 1, duration: 0.2 }, '<')
      .set('#ag-memcard2', { opacity: 1 }, '+=0.35');
    along('#ag-memcard2', '#ag-r3');
    tl.to('#ag-memcard2', { opacity: 0, duration: 0.2 }, '-=0.05').to(q('.ag-ping')[3], { attr: { r: 18 }, opacity: 0, startAt: { opacity: 1, attr: { r: 8 } }, duration: 0.5 }, '<');

    // Coding: a task leaves Claude Code and becomes a reviewed, merged pull request.
    beat(4);
    focus(tl, svg, ['agents', 'code'], { s: 1.05, x: -30, y: 20 }, '+=0.1');
    tl.to('#ag-code', { opacity: 1, duration: 0.35, ease: out }, '<')
      .set('#ag-packet', { opacity: 1, attr: { cx: 226, cy: 112 } }, '<')
      .to('#ag-packet', { attr: { cx: 594, cy: 120 }, duration: 0.7, ease: io })
      .to('#ag-packet', { opacity: 0, duration: 0.15 }, '-=0.05')
      .to(q('.ag-diff'), { opacity: 1, duration: 0.22, stagger: 0.06, ease: out }, '-=0.1')
      .fromTo('#ag-merged', { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.35, ease: 'back.out(2)' });

    // Video: the same shared skills produce real ads.
    beat(5);
    focus(tl, svg, ['agents', 'library', 'video'], { s: 1.05, x: -30, y: -30 }, '+=0.15');
    tl.to('#ag-video', { opacity: 1, duration: 0.35, ease: out }, '<')
      .set('#ag-packet', { opacity: 1, attr: { cx: 226, cy: 260 } }, '<')
      .to('#ag-packet', { attr: { cx: 594, cy: 330 }, duration: 0.7, ease: io })
      .to('#ag-packet', { opacity: 0, duration: 0.15 }, '-=0.05')
      .to(q('.ag-thumb'), { opacity: 1, y: 0, duration: 0.45, stagger: 0.12, ease: 'power3.out' }, '-=0.1');
    focus(tl, svg, ['agents', 'mcp', 'library', 'code', 'video'], { s: 1, x: 0, y: 0 }, '+=0.4', ['code', 'video']);
  },
};

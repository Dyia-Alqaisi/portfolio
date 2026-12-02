// "The Working Drawing": one continuous line drawn down the page as you scroll.
// Route (built from the real DOM, so it follows layout, RTL and mobile):
//   hero drawing [data-anchor="start"] → down → across at [data-anchor="turn"] → the rail
//   → down through the experience markers [data-rail] → a bracket around each [data-frame]
//   → [data-anchor="end"].
// Scroll mapping: vertical runs follow the pen 1:1; every horizontal run gets its own ~120px
// of scroll (centred on its height) so it is drawn, not teleported.
import { reducedMotion } from './motion.js';

const NS = 'http://www.w3.org/2000/svg';
const TIP_AT = 0.78;      // the pen sits at 78% of the viewport height (content appears as it is reached)
const H_SPAN = 120;       // scroll distance given to each horizontal run
const R = 6;              // routing corner radius

let root, svg, guide, ink, tip;
let keys = [];            // [penY, length] — piecewise-linear scroll → length map
let total = 0, drawn = 0, target = 0, lastT = 0;
let marks = [], frames = [];   // cached { el, y } / { el, top }
let settled = false;

const docRect = (el) => { const r = el.getBoundingClientRect(); return { x: r.left + scrollX, y: r.top + scrollY, w: r.width, h: r.height }; };
const center = (el) => { const r = docRect(el); return { x: r.x + r.w / 2, y: r.y + r.h / 2 }; };

// Polyline (axis-aligned) → path with small rounded corners.
function toPath(pts) {
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], [x2, y2] = pts[i + 1];
    const a = Math.min(R, Math.hypot(x1 - x0, y1 - y0) / 2), b = Math.min(R, Math.hypot(x2 - x1, y2 - y1) / 2);
    const ux = Math.sign(x1 - x0), uy = Math.sign(y1 - y0), vx = Math.sign(x2 - x1), vy = Math.sign(y2 - y1);
    d += ` L${x1 - ux * a} ${y1 - uy * a} Q${x1} ${y1} ${x1 + vx * b} ${y1 + vy * b}`;
  }
  const [xl, yl] = pts[pts.length - 1];
  return `${d} L${xl} ${yl}`;
}

function build() {
  const start = document.querySelector('[data-anchor="start"]');
  const railEls = [...document.querySelectorAll('[data-rail]')];
  if (!start || !railEls.length) { if (root) root.style.display = 'none'; return; }
  root.style.display = '';

  const W = document.documentElement.scrollWidth, H = document.documentElement.scrollHeight;
  svg.setAttribute('width', W); svg.setAttribute('height', H); svg.setAttribute('viewBox', `0 0 ${W} ${H}`);

  const s = center(start);
  const railX = Math.round(center(railEls[0]).x) + 0.5;
  const turnEl = document.querySelector('[data-anchor="turn"]');
  const turnY = turnEl ? center(turnEl).y : center(railEls[0]).y - 120;

  // Axis-aligned route points.
  const pts = [[s.x, s.y], [s.x, turnY], [railX, turnY]];
  const pad = 16;
  frames = [...document.querySelectorAll('[data-frame]')]
    .map((el) => ({ el, r: docRect(el) })).sort((a, b) => a.r.y - b.r.y);
  frames.forEach(({ r }) => {
    const top = r.y - pad, bottom = r.y + r.h + pad;
    const far = railX < r.x + r.w / 2 ? r.x + r.w + pad : r.x - pad;
    pts.push([railX, top], [far, top], [far, bottom], [railX, bottom]);
  });
  const endEl = document.querySelector('[data-anchor="end"]');
  pts.push([railX, endEl ? center(endEl).y : H - 160]);

  const d = toPath(pts);
  guide.setAttribute('d', d);
  ink.setAttribute('d', d);
  total = ink.getTotalLength();
  ink.style.strokeDasharray = `${total} ${total}`;

  // Length at each corner point, measured on the real (rounded) path.
  const probe = document.createElementNS(NS, 'path');
  svg.append(probe);
  const lenAt = pts.map((_, i) => (i === 0 ? 0 : (probe.setAttribute('d', toPath(pts.slice(0, i + 1))), probe.getTotalLength())));
  probe.remove();

  // Scroll → length keys. Horizontal run at y: drawn while the pen moves from y-60 to y+60.
  keys = [[-Infinity, 0]];
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
    if (y0 === y1) {
      keys.push([y0 - H_SPAN / 2, lenAt[i - 1]], [y0 + H_SPAN / 2, lenAt[i]]);
    } else {
      const prevH = i > 1 && pts[i - 2][1] === y0, nextH = i < pts.length - 1 && pts[i + 1][1] === y1;
      const a = prevH ? Math.min(H_SPAN / 2, (y1 - y0) / 2) : 0, b = nextH ? Math.min(H_SPAN / 2, (y1 - y0) / 2) : 0;
      keys.push([y0 + a, lenAt[i - 1] + a], [y1 - b, lenAt[i] - b]);
    }
    void x0; void x1;
  }
  keys.push([Infinity, total]);
  keys.sort((p, q) => p[0] - q[0]);

  marks = railEls.map((el) => ({ el, y: center(el).y, len: lengthAt(center(el).y) }));
  settled = false;
  update(true);
}

function lengthAt(penY) {
  for (let i = 1; i < keys.length; i++) {
    const [ya, la] = keys[i - 1], [yb, lb] = keys[i];
    if (penY <= yb) {
      if (!isFinite(ya)) return lb;
      if (!isFinite(yb)) return la;
      const t = yb === ya ? 1 : (penY - ya) / (yb - ya);
      return Math.max(la, Math.min(lb, la + (lb - la) * t));
    }
  }
  return total;
}

function update(force) {
  if (!keys.length) return;
  target = reducedMotion ? total : lengthAt(scrollY + innerHeight * TIP_AT);
  if (force || reducedMotion) drawn = target;
  settled = false;
}

function frame(t) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.05, (t - (lastT || t)) / 1000); lastT = t;
  if (!keys.length || settled) return;
  // Time-based easing (~120ms) so horizontal runs read as drawn strokes.
  drawn += (target - drawn) * (reducedMotion ? 1 : 1 - Math.exp(-dt / 0.12));
  if (Math.abs(target - drawn) < 0.3) { drawn = target; settled = true; }
  ink.style.strokeDashoffset = total - drawn;
  const p = ink.getPointAtLength(drawn);
  tip.setAttribute('cx', p.x); tip.setAttribute('cy', p.y);
  tip.style.opacity = drawn >= total - 1 || drawn <= 1 ? 0 : 1;

  // What the pen has reached stays reached.
  marks.forEach((m) => { if (drawn >= m.len - 1) { m.el.classList.add('is-on'); m.el.closest('[data-pen]')?.classList.add('is-reached'); } });
  frames.forEach((f) => { if (drawn > 0 && p.y >= f.r.y - 20) f.el.classList.add('is-framed'); });
}

export function initDrawline() {
  if (!root) {
    root = document.createElement('div');
    root.className = 'drawline';
    root.setAttribute('aria-hidden', 'true');
    svg = document.createElementNS(NS, 'svg');
    guide = document.createElementNS(NS, 'path'); guide.setAttribute('class', 'drawline__guide');
    ink = document.createElementNS(NS, 'path'); ink.setAttribute('class', 'drawline__ink');
    tip = document.createElementNS(NS, 'circle'); tip.setAttribute('class', 'drawline__tip'); tip.setAttribute('r', 3);
    svg.append(guide, ink, tip);
    root.append(svg);
    document.body.prepend(root);
    addEventListener('scroll', () => update(), { passive: true });
    addEventListener('resize', () => build());
    const ro = new ResizeObserver(() => { clearTimeout(ro.t); ro.t = setTimeout(build, 150); });
    ro.observe(document.getElementById('main'));
    document.fonts?.ready.then(build);
    if (reducedMotion) document.documentElement.classList.add('pen-static');
    requestAnimationFrame(frame);
  }
  build();
}

export const rebuildDrawline = () => root && build();

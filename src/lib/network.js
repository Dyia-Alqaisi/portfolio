// Animated neural-network background: drifting nodes, nearby links, and signal pulses
// travelling along links. Uses a spatial grid so link checks stay cheap.
export function createNetwork(canvas, { reduced = false } = {}) {
  const ctx = canvas.getContext('2d');
  let w = 0, h = 0, dpr = 1, nodes = [], pulses = [], raf = 0, running = true;
  let rgb = readColor();
  const LINK = 140;
  const mouse = { x: -9999, y: -9999 };

  function readColor() {
    return getComputedStyle(document.documentElement).getPropertyValue('--particle').trim() || '34, 211, 238';
  }

  function resize() {
    const r = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = r.width; h = r.height;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.round(Math.min(150, (w * h) / 9000));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25,
      r: Math.random() * 1.4 + 0.6,
    }));
    pulses = [];
  }

  function step() {
    ctx.clearRect(0, 0, w, h);
    const grid = new Map();
    const key = (cx, cy) => cx + ',' + cy;

    for (const n of nodes) {
      if (!reduced) {
        // Gentle pull toward the cursor.
        const dx = mouse.x - n.x, dy = mouse.y - n.y, d2 = dx * dx + dy * dy;
        if (d2 < 200 * 200) { n.vx += dx * 0.00002; n.vy += dy * 0.00002; }
        n.vx *= 0.995; n.vy *= 0.995;
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
      }
      const k = key(Math.floor(n.x / LINK), Math.floor(n.y / LINK));
      (grid.get(k) || grid.set(k, []).get(k)).push(n);
    }

    const links = [];
    ctx.lineWidth = 1;
    for (const n of nodes) {
      const cx = Math.floor(n.x / LINK), cy = Math.floor(n.y / LINK);
      for (let gx = cx - 1; gx <= cx + 1; gx++) for (let gy = cy - 1; gy <= cy + 1; gy++) {
        const cell = grid.get(key(gx, gy));
        if (!cell) continue;
        for (const m of cell) {
          if (m === n || m.x < n.x) continue;
          const dx = m.x - n.x, dy = m.y - n.y, d = Math.hypot(dx, dy);
          if (d > LINK) continue;
          const a = (1 - d / LINK) * 0.35;
          ctx.strokeStyle = `rgba(${rgb}, ${a})`;
          ctx.beginPath(); ctx.moveTo(n.x, n.y); ctx.lineTo(m.x, m.y); ctx.stroke();
          links.push([n, m]);
        }
      }
    }

    // Spawn and draw signal pulses.
    if (!reduced && links.length && pulses.length < 18 && Math.random() < 0.15) {
      const [a, b] = links[(Math.random() * links.length) | 0];
      pulses.push({ a, b, t: 0, s: 0.012 + Math.random() * 0.02 });
    }
    pulses = pulses.filter((p) => (p.t += p.s) < 1);
    for (const p of pulses) {
      const x = p.a.x + (p.b.x - p.a.x) * p.t, y = p.a.y + (p.b.y - p.a.y) * p.t;
      const g = ctx.createRadialGradient(x, y, 0, x, y, 8);
      g.addColorStop(0, `rgba(${rgb}, .9)`); g.addColorStop(1, `rgba(${rgb}, 0)`);
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 8, 0, Math.PI * 2); ctx.fill();
    }

    for (const n of nodes) {
      ctx.fillStyle = `rgba(${rgb}, .75)`;
      ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2); ctx.fill();
    }

    if (running && !reduced) raf = requestAnimationFrame(step);
  }

  const onMove = (e) => { const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; };
  const onLeave = () => { mouse.x = mouse.y = -9999; };
  const ro = new ResizeObserver(() => { resize(); if (reduced) step(); });
  ro.observe(canvas);
  window.addEventListener('pointermove', onMove, { passive: true });
  document.addEventListener('pointerleave', onLeave);

  // Pause when the hero is off-screen.
  const io = new IntersectionObserver(([e]) => {
    const vis = e.isIntersecting;
    if (vis && !running && !reduced) { running = true; raf = requestAnimationFrame(step); }
    if (!vis) { running = false; cancelAnimationFrame(raf); }
  });
  io.observe(canvas);

  resize();
  step();

  return {
    recolor() { rgb = readColor(); if (reduced) step(); },
    destroy() { running = false; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); window.removeEventListener('pointermove', onMove); },
  };
}

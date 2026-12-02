// Target shapes for the particle system. Each builder returns `count` points as
// [x, y, z, progress]: progress (0..1) is where the point sits along the shape's
// data flow, so pulses travel along real paths (layer to layer, up a data column...).
// Points are sorted by x so morphs read as an unfold instead of an explosion.
const TAU = Math.PI * 2;

function rng(seed) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}
const gauss = (r) => { let u = 0, v = 0; while (!u) u = r(); while (!v) v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(TAU * v); };

// 0 — scattered dust (intro start)
function chaos(n, r, out) {
  for (let i = 0; i < n; i++) {
    const th = r() * TAU, ph = Math.acos(2 * r() - 1), rad = 4 + r() * 6;
    out(i, rad * Math.sin(ph) * Math.cos(th), rad * Math.sin(ph) * Math.sin(th), rad * Math.cos(ph), r());
  }
}

// 1 — neural core: fibonacci shell + inner filaments. Pulses run pole to pole.
function core(n, r, out) {
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    if (i % 5 === 0) {
      const k = Math.floor(r() * 40), t = r() * TAU, rad = 0.55 + (k % 4) * 0.22, q = k * 2.39996;
      out(i, Math.cos(t) * rad, Math.sin(t) * rad * Math.cos(q), Math.sin(t) * rad * Math.sin(q), t / TAU);
    } else {
      const yy = 1 - (i / (n - 1)) * 2, rr = Math.sqrt(1 - yy * yy), th = golden * i, rad = 1.65 + gauss(r) * 0.03;
      out(i, Math.cos(th) * rr * rad, yy * rad, Math.sin(th) * rr * rad, (yy + 1) / 2);
    }
  }
}

// 2 — model architecture: 5 layers of nodes with connections. Pulses = forward pass.
function network(n, r, out) {
  const layers = [4, 7, 9, 7, 3];
  const maxL = Math.max(...layers);
  const nodes = layers.map((c, li) => Array.from({ length: c }, (_, k) => [(li - 2) * 1.25, ((k - (c - 1) / 2) * 2.9) / maxL, (r() - 0.5) * 0.25]));
  for (let i = 0; i < n; i++) {
    if (r() < 0.45) {
      const li = Math.floor(r() * nodes.length), nd = nodes[li][Math.floor(r() * nodes[li].length)];
      out(i, nd[0] + gauss(r) * 0.045, nd[1] + gauss(r) * 0.045, nd[2] + gauss(r) * 0.045, li / 4);
    } else {
      const li = Math.floor(r() * (nodes.length - 1));
      const A = nodes[li][Math.floor(r() * nodes[li].length)], B = nodes[li + 1][Math.floor(r() * nodes[li + 1].length)];
      const t = r();
      out(i, A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t + gauss(r) * 0.006, A[2] + (B[2] - A[2]) * t, (li + t) / 4);
    }
  }
}

// 3 — biosignals: ECG, EDA, EMG, respiration ribbons. Pulses run along time (x).
function signals(n, r, out) {
  const ecg = (x) => { const m = ((x % 1.4) + 1.4) % 1.4; return m > 0.6 && m < 0.66 ? -0.3 : m > 0.66 && m < 0.72 ? 0.75 : m > 0.72 && m < 0.78 ? -0.22 : Math.sin(m * 9) * 0.04; };
  const fns = [ecg, (x) => Math.sin(x * 0.9) * 0.22 + Math.sin(x * 0.31) * 0.12, (x) => (r() - 0.5) * 0.3 * (0.5 + Math.sin(x * 2) * 0.5), (x) => Math.sin(x * 1.6) * 0.25];
  const qrs = [[0.6, 0], [0.66, -0.3], [0.72, 0.75], [0.78, -0.22], [0.84, 0]];
  for (let i = 0; i < n; i++) {
    const k = i % 4;
    let x = (r() - 0.5) * 6.4, y = fns[k](x + 3.2);
    if (k === 0 && r() < 0.35) {
      // Sample along the QRS polyline so the spikes are continuous strokes, not detached specks.
      const beat = Math.floor(r() * 4), seg = Math.floor(r() * 4), t = r();
      const [a0, b0] = qrs[seg], [a1, b1] = qrs[seg + 1];
      x = beat * 1.4 + a0 + (a1 - a0) * t - 3.2; y = b0 + (b1 - b0) * t;
    }
    out(i, x, 1.05 - k * 0.72 + y + gauss(r) * 0.01, (k - 1.5) * 0.3 + gauss(r) * 0.02, (x + 3.2) / 6.4);
  }
}

// 4 — cloud over server racks, linked by data columns. Pulses travel rack → cloud.
function cloud(n, r, out) {
  const blobs = [[0, 1.05, 0, 0.78], [-0.85, 0.82, 0.1, 0.58], [0.85, 0.8, -0.1, 0.6], [-0.4, 1.4, 0, 0.52], [0.45, 1.36, 0.1, 0.5]];
  const racks = [-1.35, -0.45, 0.45, 1.35];
  const RW = 0.62, RD = 0.5, RB = -1.45, RT = -0.3, UNITS = 7;
  for (let i = 0; i < n; i++) {
    const u = r();
    if (u < 0.36) {
      const b = blobs[Math.floor(r() * blobs.length)];
      const th = r() * TAU, ph = Math.acos(2 * r() - 1);
      let y = b[1] + b[3] * Math.cos(ph) * 0.8;
      if (y < 0.55) y = 0.55 + r() * 0.03;
      out(i, b[0] + b[3] * Math.sin(ph) * Math.cos(th), y, b[2] + b[3] * Math.sin(ph) * Math.sin(th), 1);
    } else if (u < 0.82) {
      // Rack: box edges + server unit lines on the front face + status LEDs.
      const cx = racks[Math.floor(r() * racks.length)];
      const kind = r();
      let x, y, z;
      if (kind < 0.35) {
        const e = Math.floor(r() * 4), sx = e & 1 ? 1 : -1, sz = e & 2 ? 1 : -1;
        x = cx + (sx * RW) / 2; z = (sz * RD) / 2; y = RB + r() * (RT - RB);
      } else if (kind < 0.85) {
        const k = Math.floor(r() * (UNITS + 1));
        x = cx + (r() - 0.5) * RW; y = RB + (k / UNITS) * (RT - RB); z = RD / 2;
      } else {
        const k = Math.floor(r() * UNITS);
        x = cx + RW / 2 - 0.08 - (r() < 0.5 ? 0 : 0.07); y = RB + ((k + 0.5) / UNITS) * (RT - RB); z = RD / 2 + 0.01;
      }
      out(i, x, y, z, 0.05 + ((y - RB) / (RT - RB)) * 0.25);
    } else {
      // Data columns from each rack top up into the cloud.
      const cx = racks[Math.floor(r() * racks.length)] * 0.75;
      const t = r();
      out(i, cx + gauss(r) * 0.012, RT + t * (0.6 - RT), gauss(r) * 0.012, 0.3 + t * 0.7);
    }
  }
}

// 5 — embedding space: 6 clusters (one per skill domain) linked to a shared center.
export const EMBED_CENTERS = Array.from({ length: 6 }, (_, k) => {
  const a = (k / 6) * TAU + 0.3;
  return [Math.cos(a) * 1.75, Math.sin(a) * 1.05 + (k % 2 ? 0.25 : -0.25), Math.sin(a * 2) * 0.6];
});
function embedding(n, r, out) {
  const centers = EMBED_CENTERS;
  for (let i = 0; i < n; i++) {
    const k = Math.floor(r() * 6), c = centers[k];
    if (r() < 0.82) {
      const s = 0.28 + (k % 3) * 0.05;
      out(i, c[0] + gauss(r) * s, c[1] + gauss(r) * s * 0.8, c[2] + gauss(r) * s, 1);
    } else {
      const t = r();
      out(i, c[0] * t + gauss(r) * 0.01, c[1] * t + gauss(r) * 0.01, c[2] * t, t);
    }
  }
}

// 6 — ring / portal (contact). Pulses circle it.
function ring(n, r, out) {
  for (let i = 0; i < n; i++) {
    const t = r() * TAU, k = i % 3, R = 1.7 + k * 0.18, w = 0.05 + k * 0.03;
    out(i, Math.cos(t) * (R + gauss(r) * w), Math.sin(t) * (R + gauss(r) * w), gauss(r) * w, t / TAU);
  }
}

export const SHAPES = { chaos: 0, core: 1, network: 2, signals: 3, cloud: 4, embedding: 5, ring: 6 };

// Natural size (world units) used to fit a shape into its stage box, plus held orientation and spin.
export const SHAPE_META = {
  chaos:     { w: 8, h: 8, rot: [0, 0, 0], spin: 0.02, spinAxis: 'y' },
  core:      { w: 3.6, h: 3.6, rot: [0.2, 0, 0], spin: 0.06, spinAxis: 'y' },
  network:   { w: 5.6, h: 3.4, rot: [0, -0.15, 0], spin: 0, spinAxis: 'y' },
  signals:   { w: 6.8, h: 3.8, rot: [0, -0.08, 0], spin: 0, spinAxis: 'y' },
  cloud:     { w: 4.0, h: 3.6, rot: [0.12, -0.35, 0], spin: 0, spinAxis: 'y' },
  embedding: { w: 4.8, h: 3.4, rot: [0.25, 0, 0], spin: 0.05, spinAxis: 'y' },
  ring:      { w: 4.3, h: 4.3, rot: [0, 0, 0], spin: 0.04, spinAxis: 'z' },
};

const builders = [chaos, core, network, signals, cloud, embedding, ring];

export function buildShapes(count) {
  return builders.map((b, s) => {
    const r = rng(1000 + s * 7919);
    const pts = new Array(count);
    b(count, r, (i, x, y, z, p) => { pts[i] = [x, y, z, p]; });
    if (s !== 0) pts.sort((a, c) => a[0] - c[0]);
    const arr = new Float32Array(count * 4);
    pts.forEach((p, i) => arr.set(p, i * 4));
    return arr;
  });
}

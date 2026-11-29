// Small code-drawn SVG motifs for project cards (decorative, not screenshots).
// Colors come from CSS: stroke="currentColor" with .viz color = accent.
const rnd = (seed) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

const wrap = (inner, vb = '0 0 400 220') =>
  `<svg class="viz" viewBox="${vb}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${inner}</svg>`;

const motifs = {
  signals() {
    const r = rnd(7);
    const rows = [40, 85, 130, 175];
    return wrap(rows.map((y, i) => {
      let d = `M0 ${y}`;
      for (let x = 0; x <= 400; x += 4) {
        const ecg = i === 0 && x % 80 > 36 && x % 80 < 48 ? (x % 80 < 42 ? -28 : 18) : 0;
        d += ` L${x} ${(y + Math.sin(x / (10 + i * 6)) * (4 + i * 2) + (r() - 0.5) * 3 + ecg).toFixed(1)}`;
      }
      return `<path d="${d}" fill="none" stroke="currentColor" stroke-width="1.4" opacity="${1 - i * 0.18}" class="viz-draw"/>`;
    }).join(''));
  },
  grid() {
    const r = rnd(3); let s = '';
    for (let y = 0; y < 5; y++) for (let x = 0; x < 9; x++) {
      const hit = r() > 0.82;
      s += `<rect x="${14 + x * 42}" y="${12 + y * 40}" width="34" height="32" rx="6" fill="currentColor" opacity="${hit ? 0.55 : 0.08 + r() * 0.1}"/>`;
    }
    return wrap(s);
  },
  graph() {
    const pts = [[200, 110], [90, 50], [310, 50], [80, 170], [320, 170], [200, 30], [200, 195]];
    let s = pts.slice(1).map(([x, y]) => `<line x1="200" y1="110" x2="${x}" y2="${y}" stroke="currentColor" stroke-width="1.2" opacity=".35" class="viz-draw"/>`).join('');
    s += `<path d="M90 50 L200 30 L310 50 M80 170 L200 195 L320 170" fill="none" stroke="currentColor" opacity=".2"/>`;
    s += pts.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i ? 9 : 20}" fill="${i ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.5" opacity="${i ? 0.6 : 1}"/>`).join('');
    return wrap(s);
  },
  chip() {
    let s = `<rect x="150" y="60" width="100" height="100" rx="10" fill="none" stroke="currentColor" stroke-width="1.6"/><rect x="172" y="82" width="56" height="56" rx="4" fill="currentColor" opacity=".25"/>`;
    for (let i = 0; i < 6; i++) {
      const o = 70 + i * 16;
      s += `<path d="M150 ${o} H${100 - i * 12} V${o + (i % 2 ? 30 : -30)}" fill="none" stroke="currentColor" opacity=".45" class="viz-draw"/>`;
      s += `<path d="M250 ${o} H${300 + i * 12} V${o + (i % 2 ? -30 : 30)}" fill="none" stroke="currentColor" opacity=".45" class="viz-draw"/>`;
    }
    return wrap(s);
  },
  curve() {
    return wrap(`<path d="M60 190 H360 M60 190 V20" stroke="currentColor" opacity=".3"/>
      <path d="M60 190 L360 20" stroke="currentColor" stroke-dasharray="4 6" opacity=".3"/>
      <path d="M60 190 C 70 60, 120 32, 360 22" fill="none" stroke="currentColor" stroke-width="2.4" class="viz-draw"/>
      <path d="M60 190 C 70 60, 120 32, 360 22 V190 Z" fill="currentColor" opacity=".08"/>`);
  },
  face() {
    const r = rnd(11); let s = '';
    for (let i = 0; i < 70; i++) {
      const a = r() * Math.PI * 2, rad = Math.sqrt(r());
      s += `<circle cx="${(200 + Math.cos(a) * rad * 70).toFixed(1)}" cy="${(110 + Math.sin(a) * rad * 88).toFixed(1)}" r="1.6" fill="currentColor" opacity=".55"/>`;
    }
    return wrap(`<ellipse cx="200" cy="110" rx="78" ry="96" fill="none" stroke="currentColor" opacity=".45"/>
      <rect x="110" y="8" width="180" height="204" fill="none" stroke="currentColor" stroke-dasharray="10 6" opacity=".5"/>${s}`);
  },
  scan() {
    return wrap(`<path d="M70 150 Q90 100 150 95 L190 70 H260 L300 100 Q340 105 340 150 Z" fill="none" stroke="currentColor" stroke-width="1.6"/>
      <circle cx="120" cy="155" r="20" fill="none" stroke="currentColor"/><circle cx="290" cy="155" r="20" fill="none" stroke="currentColor"/>
      <rect x="230" y="78" width="70" height="50" fill="currentColor" opacity=".15" stroke="currentColor" stroke-dasharray="4 4"/>
      <line x1="40" x2="370" y1="40" y2="40" stroke="currentColor" opacity=".6" class="viz-scan"/>`);
  },
  arm() {
    let g = '';
    for (let i = 1; i < 3; i++) g += `<line x1="${250 + i * 30}" x2="${250 + i * 30}" y1="60" y2="150" stroke="currentColor" opacity=".4"/><line x1="250" x2="340" y1="${60 + i * 30}" y2="${60 + i * 30}" stroke="currentColor" opacity=".4"/>`;
    return wrap(`${g}<text x="262" y="83" fill="currentColor" font-size="22" opacity=".7">X</text><circle cx="305" cy="105" r="10" fill="none" stroke="currentColor" opacity=".7"/>
      <path d="M60 190 H160 M110 190 V140 L170 80 L240 100" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
      <circle cx="110" cy="140" r="7" fill="currentColor"/><circle cx="170" cy="80" r="7" fill="currentColor"/><circle cx="240" cy="100" r="5" fill="currentColor"/>`);
  },
};

export const visual = (kind) => (motifs[kind] || motifs.grid)();

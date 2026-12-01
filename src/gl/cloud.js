// "ضياء — Light in the Cloud": a luminous cloud that thinks.
//   body   – depth-sorted soft sprites with coherent world-space lighting (bright upper lobes, dark underside)
//   rim    – an additive pass on the lit edge (dark theme) so the cloud glows rather than smokes
//   mind   – a neural graph inside; a 12 s cycle: receive → interpret → route → deliver
//   ports  – three service platforms under the base (the cloud platform), lit when work arrives
//   ضياء   – the owner's name (it means "light"), written in calligraphy by a wipe of light
import * as THREE from 'three';
import { reducedMotion } from '../lib/motion.js';

const PALETTE = {
  dark: {
    shadow: '#25324f', lit: '#b9c9ef', rim: '#f2f6ff', alpha: 0.12, rimAlpha: 0.045,
    input: '#6aa8ff', think: '#a395ff', out: '#7de3d4', node: '#c9d6ff', edge: '#5d74c9', edgeBase: 0.05,
    port: '#121937', portEdge: '#5d74c9', glow: THREE.AdditiveBlending,
  },
  light: {
    shadow: '#9baac4', lit: '#ffffff', rim: '#ffffff', alpha: 0.15, rimAlpha: 0,
    input: '#2a5bd7', think: '#5b3fd0', out: '#0f8f7e', node: '#3a4f9a', edge: '#7a8cc8', edgeBase: 0.08,
    port: '#e9edf5', portEdge: '#9baac4', glow: THREE.NormalBlending,
  },
};

const BLOBS = [
  [0, 0.3, 0, 1.15], [-1.05, 0.02, 0.2, 0.82], [1.08, -0.04, -0.1, 0.86],
  [-0.45, 0.9, 0, 0.74], [0.55, 0.83, 0.1, 0.7], [1.75, -0.3, 0, 0.55], [-1.75, -0.3, 0.1, 0.5],
];
const BASE_Y = -0.56;
const PORTS = [[-1.0, -0.98, 0.15], [0, -1.02, 0.25], [1.0, -0.98, 0.15]];

function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
const smooth = THREE.MathUtils.smoothstep;

const bodyVS = /* glsl */`
uniform float uTime, uScale, uPixel;
attribute vec3 aData;              // size, shade, phase
varying float vShade;
void main() {
  vec3 p = position + vec3(sin(uTime * .22 + aData.z * 6.), cos(uTime * .18 + aData.z * 5.) * .7, sin(uTime * .15 + aData.z * 4.)) * .03;
  vec4 mv = modelViewMatrix * vec4(p, 1.);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = aData.x * uScale * uPixel / -mv.z;
  vShade = aData.y;
}`;
const bodyFS = /* glsl */`
uniform vec3 uShadow, uLit, uRim; uniform float uAlpha, uRimOnly;
varying float vShade;
void main() {
  float d = length(gl_PointCoord - .5);
  float a = pow(smoothstep(.5, .0, d), 1.8);
  vec3 col = mix(uShadow, uLit, smoothstep(.0, 1., vShade));
  col = mix(col, uRim, smoothstep(.78, 1., vShade) * .7);
  if (uRimOnly > .5) { a *= smoothstep(.72, .95, vShade); col = uRim; }
  if (a < .003) discard;
  gl_FragColor = vec4(col, a * uAlpha);
}`;

const glowVS = /* glsl */`
uniform float uScale, uPixel;
attribute float aSize; attribute vec3 aColor; attribute float aGlow; attribute float aShape;
varying vec3 vColor; varying float vGlow;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.);
  gl_Position = projectionMatrix * mv;
  float grow = aShape < .5 ? 1. + aGlow * 1.4 : 1.;
  gl_PointSize = aSize * grow * uScale * uPixel / -mv.z;
  if (aShape > .5 && aGlow < .01) gl_PointSize = 0.;
  vColor = aColor; vGlow = aGlow;
}`;
const glowFS = /* glsl */`
uniform float uLight;
varying vec3 vColor; varying float vGlow;
void main() {
  float d = length(gl_PointCoord - .5);
  float core = smoothstep(.5, .15, d);
  float halo = smoothstep(.5, .0, d) * .45 * (1. - uLight);
  float a = core * (.4 + .6 * vGlow) + halo * vGlow;
  if (a < .01) discard;
  gl_FragColor = vec4(vColor, a);
}`;
const edgeVS = /* glsl */`
attribute float aAct; varying float vAct;
void main() { vAct = aAct; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`;
const edgeFS = /* glsl */`
uniform float uBase; uniform vec3 uColor, uHot; varying float vAct;
void main() { gl_FragColor = vec4(mix(uColor, uHot, vAct), uBase + vAct * .8); }`;

// The calligraphy plane: a wipe of light writes ضياء right-to-left.
const wordVS = /* glsl */`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`;
const wordFS = /* glsl */`
uniform sampler2D uMap, uGlowMap; uniform float uReveal, uFade, uLight; uniform vec3 uColor;
varying vec2 vUv;
void main() {
  float edge = 1. - uReveal * 1.15;                       // wipe travels right → left
  float m = smoothstep(edge - .02, edge + .1, vUv.x);
  float spark = exp(-pow((vUv.x - edge - .04) * 28., 2.)) * step(.001, uReveal) * (1. - step(.999, uReveal));
  float ink = texture2D(uMap, vUv).a, glow = texture2D(uGlowMap, vUv).a;
  float a = (ink * m * .85 + glow * m * mix(.3, .18, uLight) + glow * spark * 1.6) * uFade;
  if (a < .01) discard;
  vec3 col = mix(uColor, vec3(1.), ink * (1. - uLight) * .35 + spark * .6);
  gl_FragColor = vec4(col, min(a, 1.));
}`;

export function createCloud(canvas) {
  const mobile = matchMedia('(max-width: 760px)').matches;
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); }
  catch { return null; }
  const dpr = Math.min(devicePixelRatio, mobile ? 1.5 : 1.75);
  renderer.setPixelRatio(dpr);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 50);
  camera.position.set(0, 0.05, 6.4);
  const group = new THREE.Group();
  group.rotation.x = 0.1;
  scene.add(group);
  scene.add(new THREE.AmbientLight(0xffffff, 0.75));
  const sun = new THREE.DirectionalLight(0xffffff, 1.4); sun.position.set(-2, 4, 3); scene.add(sun);
  const r = rng(7);

  // ── Body: coherent lighting, back-to-front ──
  const SPR = mobile ? 1500 : 3200;
  const BASE_SPR = mobile ? 260 : 520;
  const L = new THREE.Vector3(-0.45, 0.85, 0.35).normalize();
  const pts = [];
  for (let i = 0; i < SPR; i++) {
    const b = BLOBS[(r() * BLOBS.length) | 0];
    const th = r() * Math.PI * 2, ph = Math.acos(2 * r() - 1), k = Math.pow(r(), 0.3), rad = b[3] * k;
    const n = new THREE.Vector3(Math.sin(ph) * Math.cos(th), Math.cos(ph), Math.sin(ph) * Math.sin(th));
    let y = b[1] + n.y * rad * 0.85;
    if (y < BASE_Y) y = BASE_Y + r() * 0.04;
    const p = new THREE.Vector3(b[0] + n.x * rad, y, b[2] + n.z * rad);
    pts.push({ p, n, k, b });
  }
  // One continuous flat base so the cloud sits on a coherent underside.
  for (let i = 0; i < BASE_SPR; i++) {
    const x = (r() * 2 - 1) * 1.9, z = (r() * 2 - 1) * 0.45;
    const p = new THREE.Vector3(x * (1 - 0.12 * Math.abs(z)), BASE_Y + 0.06 + r() * 0.12, z);
    pts.push({ p, n: new THREE.Vector3(0, -1, 0), k: 1, b: BLOBS[0], base: true });
  }
  const proj = pts.map((q) => q.p.dot(L));
  const pMin = Math.min(...proj), pMax = Math.max(...proj);
  pts.forEach((q, i) => {
    const global = (proj[i] - pMin) / (pMax - pMin);                    // facing the light overall
    const local = THREE.MathUtils.clamp(q.n.dot(L) * 0.5 + 0.5, 0, 1) * q.k + 0.5 * (1 - q.k);
    const under = smooth(q.p.y, BASE_Y, BASE_Y + 0.55);                  // dark flat underside
    q.shade = q.base ? 0.18 + 0.12 * global : THREE.MathUtils.clamp((0.75 * global + 0.25 * local) * (0.35 + 0.65 * under), 0, 1);
    q.size = q.base ? 0.62 + r() * 0.2 : (0.58 + r() * 0.3) * (q.k > 0.8 ? 0.9 : 1.15);
  });
  pts.sort((a, b) => a.p.z - b.p.z);
  const TOTAL = pts.length;
  const sp = new Float32Array(TOTAL * 3), sd = new Float32Array(TOTAL * 3);
  pts.forEach((q, i) => { sp.set(q.p.toArray(), i * 3); sd.set([q.size, q.shade, r()], i * 3); });
  const sGeo = new THREE.BufferGeometry();
  sGeo.setAttribute('position', new THREE.BufferAttribute(sp, 3));
  sGeo.setAttribute('aData', new THREE.BufferAttribute(sd, 3));
  const bodyU = () => ({ uTime: { value: 0 }, uScale: { value: 430 }, uPixel: { value: dpr }, uShadow: { value: new THREE.Color() }, uLit: { value: new THREE.Color() }, uRim: { value: new THREE.Color() }, uAlpha: { value: 0.14 }, uRimOnly: { value: 0 } });
  const bodyMat = new THREE.ShaderMaterial({ vertexShader: bodyVS, fragmentShader: bodyFS, transparent: true, depthWrite: false, uniforms: bodyU() });
  const rimMat = new THREE.ShaderMaterial({ vertexShader: bodyVS, fragmentShader: bodyFS, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: bodyU() });
  rimMat.uniforms.uRimOnly.value = 1;
  group.add(new THREE.Points(sGeo, bodyMat));
  const rimPts = new THREE.Points(sGeo, rimMat); rimPts.renderOrder = 1; group.add(rimPts);

  // ── Mind: neurons + synapses ──
  const N = mobile ? 60 : 110;
  const nodes = [];
  for (let i = 0; i < N; i++) {
    const b = BLOBS[(r() * BLOBS.length) | 0];
    const th = r() * Math.PI * 2, ph = Math.acos(2 * r() - 1), rad = b[3] * 0.7 * Math.cbrt(r());
    const y = Math.max(BASE_Y + 0.14, b[1] + Math.cos(ph) * rad * 0.8);
    nodes.push({ p: new THREE.Vector3(b[0] + Math.sin(ph) * Math.cos(th) * rad, y, b[2] + Math.sin(ph) * Math.sin(th) * rad + 0.3), nb: [], act: 0, t: Infinity });
  }
  const edges = [];
  nodes.forEach((a, i) => {
    nodes.map((b, j) => [j, a.p.distanceTo(b.p)]).filter(([j]) => j !== i).sort((x, y) => x[1] - y[1]).slice(0, 3)
      .forEach(([j, d]) => { if (d < 1.1 && !edges.some((e) => e.a === j && e.b === i)) { edges.push({ a: i, b: j }); a.nb.push(j); nodes[j].nb.push(i); } });
  });
  const byX = [...nodes.keys()].sort((x, y) => nodes[x].p.x - nodes[y].p.x);
  const entries = byX.slice(0, 3);
  const exits = PORTS.map((pt) => [...nodes.keys()].sort((x, y) => nodes[x].p.distanceTo(new THREE.Vector3(...pt)) - nodes[y].p.distanceTo(new THREE.Vector3(...pt)))[0]);

  const ePos = new Float32Array(edges.length * 6), eAct = new Float32Array(edges.length * 2);
  edges.forEach((e, k) => ePos.set([...nodes[e.a].p.toArray(), ...nodes[e.b].p.toArray()], k * 6));
  const eGeo = new THREE.BufferGeometry();
  eGeo.setAttribute('position', new THREE.BufferAttribute(ePos, 3));
  eGeo.setAttribute('aAct', new THREE.BufferAttribute(eAct, 1));
  const eMat = new THREE.ShaderMaterial({ vertexShader: edgeVS, fragmentShader: edgeFS, transparent: true, depthWrite: false, uniforms: { uBase: { value: 0.05 }, uColor: { value: new THREE.Color() }, uHot: { value: new THREE.Color() } } });
  const eLines = new THREE.LineSegments(eGeo, eMat); eLines.renderOrder = 2; group.add(eLines);

  // ── Ports: service platforms + stems ──
  const icons = ['model', 'api', 'data'].map(iconTexture);
  const portMeshes = PORTS.map(([x, y, z], k) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.06, 0.34), new THREE.MeshStandardMaterial({ roughness: 0.6, metalness: 0.05 }));
    m.position.set(x, y, z);
    const top = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.26), new THREE.MeshBasicMaterial({ transparent: true, map: icons[k] }));
    top.rotation.x = -Math.PI / 2; top.position.y = 0.037; m.add(top);
    group.add(m);
    return { m, top };
  });
  const stemPos = new Float32Array(PORTS.length * 6);
  PORTS.forEach((pt, k) => stemPos.set([pt[0], BASE_Y + 0.02, pt[2], pt[0], pt[1] + 0.04, pt[2]], k * 6));
  const stemGeo = new THREE.BufferGeometry(); stemGeo.setAttribute('position', new THREE.BufferAttribute(stemPos, 3));
  const stemMat = new THREE.LineDashedMaterial({ dashSize: 0.05, gapSize: 0.05, transparent: true, opacity: 0.6 });
  const stems = new THREE.LineSegments(stemGeo, stemMat); stems.computeLineDistances(); group.add(stems);
  const portActiveUntil = PORTS.map(() => -1);

  // ── Glow points: neurons, packets ──
  const PACKETS = 30;
  const G = N + PACKETS;
  const gPos = new Float32Array(G * 3), gSize = new Float32Array(G), gCol = new Float32Array(G * 3), gGlow = new Float32Array(G), gShape = new Float32Array(G);
  nodes.forEach((n, i) => { gPos.set(n.p.toArray(), i * 3); gSize[i] = 2.5 + r() * 1.5; });
  for (let k = 0; k < PACKETS; k++) { gSize[N + k] = 7; gShape[N + k] = 1; }
  const gGeo = new THREE.BufferGeometry();
  gGeo.setAttribute('position', new THREE.BufferAttribute(gPos, 3));
  gGeo.setAttribute('aSize', new THREE.BufferAttribute(gSize, 1));
  gGeo.setAttribute('aColor', new THREE.BufferAttribute(gCol, 3));
  gGeo.setAttribute('aGlow', new THREE.BufferAttribute(gGlow, 1));
  gGeo.setAttribute('aShape', new THREE.BufferAttribute(gShape, 1));
  const gMat = new THREE.ShaderMaterial({ vertexShader: glowVS, fragmentShader: glowFS, transparent: true, depthWrite: false, uniforms: { uScale: { value: 11 }, uPixel: { value: dpr }, uLight: { value: 0 } } });
  const glow = new THREE.Points(gGeo, gMat); glow.renderOrder = 3; group.add(glow);

  // ── ضياء calligraphy ──
  const word = makeWordTextures('ضياء');
  const wordMat = new THREE.ShaderMaterial({ vertexShader: wordVS, fragmentShader: wordFS, transparent: true, depthWrite: false,
    uniforms: { uMap: { value: word.ink }, uGlowMap: { value: word.glow }, uReveal: { value: 0 }, uFade: { value: 0 }, uLight: { value: 0 }, uColor: { value: new THREE.Color() } } });
  const wordPlane = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 1.1), wordMat);
  wordPlane.position.set(0, 0.28, 0.95); wordPlane.renderOrder = 4; group.add(wordPlane);

  // ── Theme ──
  let pal;
  const C = (h) => new THREE.Color(h);
  function recolor() {
    pal = PALETTE[document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'];
    const light = pal === PALETTE.light;
    [bodyMat, rimMat].forEach((m) => { m.uniforms.uShadow.value.set(pal.shadow); m.uniforms.uLit.value.set(pal.lit); m.uniforms.uRim.value.set(pal.rim); });
    bodyMat.uniforms.uAlpha.value = pal.alpha; rimMat.uniforms.uAlpha.value = pal.rimAlpha; rimPts.visible = !light;
    gMat.blending = pal.glow; eMat.blending = pal.glow; gMat.needsUpdate = eMat.needsUpdate = true;
    gMat.uniforms.uLight.value = light ? 1 : 0;
    eMat.uniforms.uBase.value = pal.edgeBase; eMat.uniforms.uColor.value.set(pal.edge); eMat.uniforms.uHot.value.set(pal.think);
    wordMat.uniforms.uLight.value = light ? 1 : 0; wordMat.uniforms.uColor.value.set(pal.out);
    wordMat.blending = light ? THREE.NormalBlending : THREE.AdditiveBlending; wordMat.needsUpdate = true;
    portMeshes.forEach(({ m }) => { m.material.color.set(pal.port); });
    stemMat.color.set(pal.portEdge);
  }
  recolor();

  // ── The 12 s cycle ──
  const CYCLE = 12;
  let cycleStart = 0, cycleNo = 0, routed = false;
  const packets = [];
  const tmp = new THREE.Vector3();
  function fire(start, t0) {
    const q = [[start, t0]];
    while (q.length) {
      const [i, ti] = q.shift();
      if (nodes[i].t <= ti || ti - cycleStart > 5.2) continue;
      nodes[i].t = ti;
      nodes[i].nb.forEach((j) => q.push([j, ti + 0.17 + r() * 0.1]));
    }
  }
  function startCycle(t) {
    cycleStart = t; cycleNo++; routed = false;
    nodes.forEach((n) => { n.t = Infinity; });
    entries.forEach((ei, k) => {
      const to = nodes[ei].p;
      packets.push({ from: new THREE.Vector3(-3.0, to.y + (k - 1) * 0.45, 0.4), to, t0: t + k * 0.25, dur: 1.3, color: 'input', then: () => fire(ei, t + 1.3 + k * 0.25) });
    });
  }
  function routeAndDeliver(t) {
    exits.forEach((ei, k) => packets.push({ from: nodes[ei].p, to: new THREE.Vector3(PORTS[k][0], PORTS[k][1] + 0.05, PORTS[k][2]), t0: t + k * 0.3, dur: 0.9, color: 'think', then: () => { portActiveUntil[k] = clock.t + 3.2; } }));
    packets.push({ from: new THREE.Vector3(PORTS[1][0], PORTS[1][1], PORTS[1][2]), to: new THREE.Vector3(3.0, -1.0, 0.4), t0: t + 2.6, dur: 1.5, color: 'out' });
  }
  // Word timing: first reveal early (3.2–8 s), then every second cycle (5.8–10.4 s).
  function wordAt(ct) {
    const first = cycleNo === 1, show = first || cycleNo % 2 === 1;
    if (!show) return { reveal: 0, fade: 0 };
    const s = first ? 3.2 : 5.8;
    return { reveal: THREE.MathUtils.clamp((ct - s) / 1.3, 0, 1), fade: smooth(ct, s, s + 0.2) * (1 - smooth(ct, s + 3.5, s + 4.4)) };
  }

  const pointer = { x: 9, y: 9, last: -9, pending: -1 };
  canvas.parentElement.addEventListener('pointermove', (e) => {
    const b = canvas.getBoundingClientRect();
    pointer.x = ((e.clientX - b.left) / b.width) * 2 - 1; pointer.y = -((e.clientY - b.top) / b.height) * 2 + 1;
    let best = -1, bd = 0.09;
    nodes.forEach((n, i) => { tmp.copy(n.p).applyMatrix4(group.matrixWorld).project(camera); const d = Math.hypot(tmp.x - pointer.x, tmp.y - pointer.y); if (d < bd) { bd = d; best = i; } });
    pointer.pending = best;
  });
  canvas.parentElement.addEventListener('pointerleave', () => { pointer.x = pointer.y = 9; });
  function ignite(t) {
    if (pointer.pending < 0 || t - pointer.last < 0.8) return;
    pointer.last = t;
    let i = pointer.pending; pointer.pending = -1;
    for (let h = 0; h < 5; h++) { nodes[i].t = t + h * 0.14; i = nodes[i].nb[(r() * nodes[i].nb.length) | 0] ?? i; }
  }

  const clock = { t: 0, last: performance.now() };
  let visible = true, raf = 0;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf) raf = requestAnimationFrame(loop); }, { threshold: 0.01 }).observe(canvas);

  function resize() {
    const b = canvas.getBoundingClientRect();
    renderer.setSize(b.width, b.height, false);
    camera.aspect = b.width / Math.max(1, b.height);
    camera.position.z = camera.aspect < 1 ? 7.6 : 6.4;
    camera.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(canvas);
  resize();

  function loop(now) {
    raf = 0;
    if (!visible || document.hidden) return;
    const dt = Math.min(0.05, (now - clock.last) / 1000); clock.last = now;
    clock.t += reducedMotion ? 0 : dt;
    const t = clock.t;
    if (cycleNo === 0 || t - cycleStart >= CYCLE) startCycle(t);
    const ct = t - cycleStart;
    if (!routed && ct > 5) { routeAndDeliver(t); routed = true; }
    ignite(t);

    bodyMat.uniforms.uTime.value = rimMat.uniforms.uTime.value = t;
    group.rotation.y = Math.sin(t * 0.05) * 0.16 + (Math.abs(pointer.x) < 2 ? pointer.x * 0.05 : 0);

    const w = reducedMotion ? { reveal: 1, fade: 1 } : wordAt(ct);
    wordMat.uniforms.uReveal.value = w.reveal; wordMat.uniforms.uFade.value = w.fade;
    const quiet = 1 - 0.6 * w.fade;                 // the graph steps back while the name is written

    const cTh = C(pal.think), cNode = C(pal.node);
    nodes.forEach((n, i) => {
      const since = t - n.t;
      n.act = (since >= 0 ? Math.exp(-since * 1.6) : 0) * quiet;
      const col = cNode.clone().lerp(cTh, Math.min(1, n.act * 1.4));
      gCol.set([col.r, col.g, col.b], i * 3);
      gGlow[i] = reducedMotion ? 0.3 : n.act;
    });
    edges.forEach((e, k) => { eAct[k * 2] = eAct[k * 2 + 1] = Math.min(nodes[e.a].act, nodes[e.b].act) * 1.2; });
    eGeo.attributes.aAct.needsUpdate = true;

    const cOut = C(pal.out), cEdge = C(pal.portEdge);
    portMeshes.forEach(({ m, top }, k) => {
      const on = t < portActiveUntil[k] ? smooth(portActiveUntil[k] - t, 0, 0.6) : 0;
      m.material.emissive.copy(cOut).multiplyScalar(on * 0.55);
      top.material.color.copy(cEdge).lerp(cOut, on);
      top.material.opacity = 0.55 + on * 0.45;
      m.position.y = PORTS[k][1] + on * 0.03;
    });

    for (let k = 0; k < PACKETS; k++) { gGlow[N + k] = 0; gPos.set([0, -9, 0], (N + k) * 3); }
    let slot = 0;
    for (let k = packets.length - 1; k >= 0; k--) {
      const p = packets[k];
      const u = (t - p.t0) / p.dur;
      if (u > 1) { p.then?.(); packets.splice(k, 1); continue; }
      if (u < 0 || slot >= PACKETS) continue;
      tmp.lerpVectors(p.from, p.to, u * u * (3 - 2 * u));
      gPos.set(tmp.toArray(), (N + slot) * 3);
      const c = C(pal[p.color]); gCol.set([c.r, c.g, c.b], (N + slot) * 3);
      gGlow[N + slot] = 1; slot++;
    }
    gGeo.attributes.position.needsUpdate = true;
    gGeo.attributes.aColor.needsUpdate = true;
    gGeo.attributes.aGlow.needsUpdate = true;

    renderer.render(scene, camera);
    if (!reducedMotion) raf = requestAnimationFrame(loop);
  }
  raf = requestAnimationFrame(loop);
  return { recolor: () => { recolor(); if (!raf) raf = requestAnimationFrame(loop); } };
}

// ضياء in Aref Ruqaa (calligraphic), as a crisp ink texture + a blurred glow texture.
function makeWordTextures(text) {
  const W = 1024, H = 490;
  const draw = (blur) => {
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d');
    g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '700 300px "Aref Ruqaa", "IBM Plex Sans Arabic", serif';
    if (blur) { g.filter = `blur(${blur}px)`; }
    g.fillText(text, W / 2, H / 2 + 30);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  };
  return { ink: draw(0), glow: draw(18) };
}

// Small service icons for the platform tops: model (neural), API (</>), data (cylinder).
function iconTexture(kind) {
  const c = document.createElement('canvas'); c.width = 200; c.height = 130;
  const g = c.getContext('2d');
  g.strokeStyle = '#fff'; g.fillStyle = '#fff'; g.lineWidth = 9; g.lineCap = 'round'; g.lineJoin = 'round';
  const cx = 100, cy = 65;
  if (kind === 'model') {
    const P = [[60, 40], [60, 90], [100, 30], [100, 65], [100, 100], [140, 65]];
    [[0, 2], [0, 3], [1, 3], [1, 4], [2, 5], [3, 5], [4, 5]].forEach(([a, b]) => { g.beginPath(); g.moveTo(...P[a]); g.lineTo(...P[b]); g.stroke(); });
    P.forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 11, 0, Math.PI * 2); g.fill(); });
  } else if (kind === 'api') {
    g.beginPath(); g.moveTo(70, 35); g.lineTo(45, cy); g.lineTo(70, 95); g.stroke();
    g.beginPath(); g.moveTo(130, 35); g.lineTo(155, cy); g.lineTo(130, 95); g.stroke();
    g.beginPath(); g.moveTo(110, 30); g.lineTo(90, 100); g.stroke();
  } else {
    g.beginPath(); g.ellipse(cx, 38, 40, 13, 0, 0, Math.PI * 2); g.stroke();
    g.beginPath(); g.moveTo(60, 38); g.lineTo(60, 92); g.ellipse(cx, 92, 40, 13, 0, Math.PI, 0, true); g.lineTo(140, 38); g.stroke();
    g.beginPath(); g.ellipse(cx, 65, 40, 13, 0, 0, Math.PI); g.stroke();
  }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// One persistent WebGL particle system behind the whole page.
// Each section has a [data-stage] element; the shape morphs and flies to that element's
// on-screen box (so it follows layout, scroll, RTL and mobile automatically).
import * as THREE from 'three';
import { gsap, reducedMotion } from '../lib/motion.js';
import { buildShapes, SHAPES, SHAPE_META, EMBED_CENTERS } from './shapes.js';
import { vertex, fragment } from './shaders.js';

const W = 128;               // texture width (particles per row)
const FOV = 38, CAM_Z = 8.2;
const BAKE = 7;              // spare texture slot holding the "current" mid-morph positions
const MORPH_S = 1.4;

let renderer, scene, camera, points, mat, outer, spinner, tex, shapes, rand, rows, count;
let current = 'chaos', sizeName = 'chaos', fromSlot = SHAPES.chaos, toSlot = SHAPES.chaos;
let stageEl = null, morphTween, needsRender = true, scrubbing = false, scrubFrom = null;
const st = {
  pos: new THREE.Vector3(), scale: 1, fade: 0,
  tPos: new THREE.Vector3(), tScale: 1, tFade: 1,
  fromPos: new THREE.Vector3(), fromScale: 1, flight: 1,   // flight: 0..1 while travelling between stages
  tRot: new THREE.Euler(),
  mx: 0, my: 0, tx: 0, ty: 0, vel: 0, dpr: 1,
};

const palette = {
  dark: { a: '#22d3ee', b: '#3b82f6', c: '#d9f7ff', opacity: 1, back: 0.7, blending: THREE.AdditiveBlending },
  light: { a: '#0f2a4a', b: '#1d4ed8', c: '#06b6d4', opacity: 0.78, back: 0.1, blending: THREE.NormalBlending },
};

export function initGL() {
  const canvas = document.getElementById('gl');
  if (!canvas) return false;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: 'high-performance' });
  } catch {
    canvas.remove();
    return false;
  }
  const mobile = window.matchMedia('(max-width: 760px)').matches;
  rows = mobile ? 32 : 128;            // 4,096 or 16,384 particles
  count = W * rows;
  st.dpr = Math.min(window.devicePixelRatio, mobile ? 1.25 : 1.5);
  renderer.setPixelRatio(st.dpr);

  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 100);
  camera.position.set(0, 0, CAM_Z);

  // All shapes in one float texture (rows × slots). Slot BAKE is rewritten on interrupted morphs.
  shapes = buildShapes(count);
  const data = new Float32Array(W * rows * (shapes.length + 1) * 4);
  shapes.forEach((arr, s) => data.set(arr, s * count * 4));
  tex = new THREE.DataTexture(data, W, rows * (shapes.length + 1), THREE.RGBAFormat, THREE.FloatType);
  tex.needsUpdate = true;

  const geo = new THREE.BufferGeometry();
  const idx = new Float32Array(count);
  rand = new Float32Array(count * 4);
  for (let i = 0; i < count; i++) {
    idx[i] = i;
    rand[i * 4] = Math.random(); rand[i * 4 + 1] = Math.random(); rand[i * 4 + 2] = Math.random();
    const r = Math.random();                     // role: 75% structure, 20% support, 5% pulse carriers
    rand[i * 4 + 3] = r < 0.75 ? 0 : r < 0.95 ? 1 : 2;
  }
  geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(count * 3), 3));
  geo.setAttribute('aIndex', new THREE.BufferAttribute(idx, 1));
  geo.setAttribute('aRand', new THREE.BufferAttribute(rand, 4));
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 30);

  mat = new THREE.ShaderMaterial({
    vertexShader: vertex,
    fragmentShader: fragment,
    transparent: true,
    depthWrite: false,
    uniforms: {
      uShapes: { value: tex }, uRows: { value: rows }, uBakeSlot: { value: BAKE },
      uFrom: { value: SHAPES.chaos }, uTo: { value: SHAPES.chaos }, uMix: { value: 1 },
      uTime: { value: 0 }, uNoise: { value: 0.035 }, uScatter: { value: 0.75 },
      uSize: { value: mobile ? 1.8 : 1.5 }, uPixelRatio: { value: st.dpr },
      uAspect: { value: 1 }, uMouse: { value: new THREE.Vector2(9, 9) }, uMouseForce: { value: 0 },
      uColA: { value: new THREE.Color() }, uColB: { value: new THREE.Color() }, uColC: { value: new THREE.Color() },
      uOpacity: { value: 1 }, uFade: { value: 0 }, uPulse: { value: 1 }, uPulseSpeed: { value: 0.25 },
      uDepth: { value: new THREE.Vector2(6.5, 10) }, uBack: { value: 0.7 }, uLight: { value: 0 },
    },
  });
  recolor();

  points = new THREE.Points(geo, mat);
  spinner = new THREE.Group();
  outer = new THREE.Group();
  spinner.add(points);
  outer.add(spinner);
  scene.add(outer);

  resize();
  window.addEventListener('resize', () => { resize(); needsRender = true; });
  if (!reducedMotion) {
    window.addEventListener('pointermove', (e) => {
      st.tx = (e.clientX / innerWidth) * 2 - 1;
      st.ty = -(e.clientY / innerHeight) * 2 + 1;
      mat.uniforms.uMouse.value.set(st.tx, st.ty);
      gsap.to(mat.uniforms.uMouseForce, { value: 1, duration: 0.5, overwrite: true });
    }, { passive: true });
    document.addEventListener('pointerleave', () => gsap.to(mat.uniforms.uMouseForce, { value: 0, duration: 0.6 }));
  }
  gsap.ticker.add(tick);
  return true;
}

function resize() {
  renderer.setSize(innerWidth, innerHeight, false);
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  mat.uniforms.uAspect.value = innerWidth / innerHeight;
}

const unitsPerPx = () => (2 * CAM_Z * Math.tan((FOV * Math.PI) / 360)) / innerHeight;

// Where (and how big) a shape should be, from a stage element's box.
function boxTarget(el, name, outPos) {
  const r = el.getBoundingClientRect();
  const u = unitsPerPx();
  const meta = SHAPE_META[name] || SHAPE_META.core;
  outPos.set((r.left + r.width / 2 - innerWidth / 2) * u, -(r.top + r.height / 2 - innerHeight / 2) * u, 0);
  return Math.max(0.2, Math.min((r.width * u) / meta.w, (r.height * u) / meta.h));
}

const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
let last = performance.now(), slowFrames = 0, sig = '', cleared = false;
function tick() {
  const now = performance.now(), dtRaw = (now - last) / 1000, dt = Math.min(dtRaw, 0.05);
  last = now;
  if (document.hidden || !stageEl) return;

  // Adaptive resolution: drop DPR after sustained slow frames.
  if (dtRaw > 0.02) slowFrames++; else slowFrames = Math.max(0, slowFrames - 1);
  if (slowFrames > 90 && st.dpr > 1) {
    st.dpr = Math.max(1, st.dpr - 0.25); slowFrames = 0;
    renderer.setPixelRatio(st.dpr); mat.uniforms.uPixelRatio.value = st.dpr; resize();
  }

  const u = mat.uniforms;
  st.tScale = boxTarget(stageEl, sizeName, st.tPos);
  if (scrubFrom) st.fromScale = boxTarget(scrubFrom.el, scrubFrom.name, st.fromPos);   // live start box while scrubbing
  if (st.flight < 1 && !reducedMotion) {
    // Travel and morph on one shared progress curve.
    const f = scrubFrom ? st.flight : ease(st.flight);
    st.pos.lerpVectors(st.fromPos, st.tPos, f);
    st.scale = st.fromScale + (st.tScale - st.fromScale) * f;
  } else {
    const k = reducedMotion ? 1 : 1 - Math.exp(-10 * dt);   // stay glued to the stage while scrolling
    st.pos.lerp(st.tPos, k);
    st.scale += (st.tScale - st.scale) * k;
  }
  st.fade += (st.tFade - st.fade) * (reducedMotion ? 1 : 1 - Math.exp(-(st.tFade < st.fade ? 8 : 3) * dt));
  outer.position.copy(st.pos);
  outer.scale.setScalar(st.scale);
  u.uFade.value = st.fade;

  if (!reducedMotion) {
    const k = 1 - Math.exp(-4 * dt);
    u.uTime.value += dt;
    st.mx += (st.tx - st.mx) * k;
    st.my += (st.ty - st.my) * k;
    st.vel *= Math.exp(-6 * dt);
    const meta = SHAPE_META[current] || SHAPE_META.core;
    for (const ax of ['x', 'y', 'z']) {   // spin only around the shape's own axis
      if (meta.spin && ax === meta.spinAxis && !scrubbing) spinner.rotation[ax] += dt * meta.spin + st.vel * 0.0004;
      else spinner.rotation[ax] -= Math.atan2(Math.sin(spinner.rotation[ax]), Math.cos(spinner.rotation[ax])) * k * 1.5;
    }
    const sway = Math.sin(u.uTime.value * 0.25) * 0.035;
    outer.rotation.x += (st.tRot.x - st.my * 0.12 - outer.rotation.x) * k;
    outer.rotation.y += (st.tRot.y + sway + st.mx * 0.18 - outer.rotation.y) * k;
    outer.rotation.z += (st.tRot.z - outer.rotation.z) * k;
    placeLabels();
    // Invisible: clear once, then skip GPU work until the shape is needed again.
    if (st.tFade === 0 && st.fade < 0.005) { if (!cleared) { renderer.clear(); cleared = true; } return; }
    cleared = false;
    renderer.render(scene, camera);
  } else {
    outer.rotation.copy(st.tRot);
    // Reduced motion: render only when something visible changed.
    const s = [st.pos.x, st.pos.y, st.scale, st.fade, u.uMix.value, u.uTo.value].map((v) => v.toFixed(4)).join();
    if (s !== sig || needsRender) { sig = s; needsRender = false; renderer.render(scene, camera); }
  }
}

// HTML labels pinned to the embedding clusters ([data-embed-label] inside the active stage).
const _v = new THREE.Vector3();
function placeLabels() {
  const labels = stageEl?.querySelectorAll('[data-embed-label]');
  if (!labels?.length) return;
  const show = current === 'embedding' && st.flight >= 1 && !scrubbing;
  const r = stageEl.getBoundingClientRect();
  points.updateMatrixWorld();
  labels.forEach((el, i) => {
    const c = EMBED_CENTERS[i];
    if (!c) return;
    _v.set(c[0], c[1], c[2]).applyMatrix4(points.matrixWorld).project(camera);
    const x = (_v.x * 0.5 + 0.5) * innerWidth - r.left, y = (-_v.y * 0.5 + 0.5) * innerHeight - r.top;
    el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -160%)`;
    el.style.opacity = show ? (0.55 + 0.45 * (1 - (_v.z - 0.97) * 20)).toFixed(2) : 0;
  });
}

export function onScrollVelocity(v) { st.vel = Math.max(-40, Math.min(40, v)); }

export function recolor() {
  if (!mat) return;
  const p = palette[document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'];
  mat.uniforms.uColA.value.set(p.a);
  mat.uniforms.uColB.value.set(p.b);
  mat.uniforms.uColC.value.set(p.c);
  mat.uniforms.uOpacity.value = p.opacity;
  mat.uniforms.uBack.value = p.back;
  mat.uniforms.uLight.value = p === palette.light ? 1 : 0;
  mat.blending = p.blending;
  mat.needsUpdate = true;
  needsRender = true;
}

// Texture w channel packs flow progress (0..1) and the burst still in flight ("carry").
const decodeCarry = (w) => Math.floor(w * 0.5) / 100;
const decodeProg = (w) => w - 2 * Math.floor(w * 0.5);

// CPU copy of the shader's staggered mix, so an interrupted morph continues from where particles are.
let baked = null;
const slotArray = (s) => (s === BAKE ? baked : shapes[s]);
function bakeCurrent() {
  const m = mat.uniforms.uMix.value;
  const A = slotArray(fromSlot), B = slotArray(toSlot);
  const out = new Float32Array(count * 4);
  for (let i = 0; i < count; i++) {
    const d = rand[i * 4] * 0.45;
    let t = Math.min(1, Math.max(0, (m - d) / 0.55)); t = t * t * (3 - 2 * t); t = t * t * (3 - 2 * t);
    const o = i * 4;
    for (let c = 0; c < 3; c++) out[o + c] = A[o + c] + (B[o + c] - A[o + c]) * t;
    const prog = decodeProg(A[o + 3]) + (decodeProg(B[o + 3]) - decodeProg(A[o + 3])) * t;
    const carry = Math.max(Math.sin(t * Math.PI), decodeCarry(A[o + 3]) * (1 - t));
    out[o + 3] = Math.min(prog, 1) * 0.999 + 2 * Math.round(carry * 100);
  }
  tex.image.data.set(out, BAKE * count * 4);
  baked = out;
  tex.needsUpdate = true;
}

function setPulse(name) {
  // Forward pass crosses the network in ~4s; the ring circulates slowly.
  mat.uniforms.uPulseSpeed.value = name === 'network' ? 0.25 : name === 'ring' ? 0.12 : 0.32;
}

// Morph to a named shape on a given stage element.
export function morphTo(name, el, { fade = 1 } = {}) {
  if (!mat || scrubbing) return;
  const first = !stageEl;
  stageEl = el;
  st.tFade = fade;
  st.tRot.set(...(SHAPE_META[name] || SHAPE_META.core).rot);
  setPulse(name);
  if (name === current && sizeName === name) return;
  st.fromPos.copy(st.pos); st.fromScale = st.scale;
  if (first) { st.fromScale = boxTarget(el, name, st.fromPos); st.pos.copy(st.fromPos); st.scale = st.fromScale; }

  const u = mat.uniforms;
  if (name !== current || u.uTo.value !== SHAPES[name]) {
    if (u.uMix.value < 1) { bakeCurrent(); fromSlot = BAKE; } else { fromSlot = toSlot; }
    toSlot = SHAPES[name] ?? SHAPES.core;
    u.uFrom.value = fromSlot; u.uTo.value = toSlot; u.uMix.value = 0;
  }
  current = sizeName = name;
  morphTween?.kill();
  if (reducedMotion) { u.uMix.value = 1; st.flight = 1; return; }
  st.flight = 0;
  morphTween = gsap.to(u.uMix, {
    value: 1, duration: MORPH_S, ease: 'none',
    onUpdate: () => { st.flight = u.uMix.value; },
    onComplete: () => { st.flight = 1; },
  });
}

// Fade the shape out (sections that need a clean reading background).
export function hideShape() { if (!scrubbing) st.tFade = 0; }

// Scroll-scrubbed transition (signature moment): progress p (0..1) drives morph, flight and orientation.
export function scrubMorph(fromName, toName, fromEl, toEl, p) {
  if (!mat) return;
  const u = mat.uniforms;
  morphTween?.kill();
  scrubbing = p > 0 && p < 1;
  fromSlot = SHAPES[fromName]; toSlot = SHAPES[toName];
  u.uFrom.value = fromSlot; u.uTo.value = toSlot;
  const mixP = Math.min(1, p / 0.7);                     // layers resolve by ~70% of the scroll
  u.uMix.value = reducedMotion ? Math.round(p) : mixP;
  u.uScatter.value = scrubbing ? 0.12 : 0.75;
  current = p < 0.5 ? fromName : toName;
  st.tFade = 1;
  setPulse(current);
  if (p <= 0 || p >= 1 || reducedMotion) {
    // Hand control back to the normal section logic.
    if (reducedMotion) p = p < 0.5 ? 0 : 1;
    u.uScatter.value = 0.75;
    scrubFrom = null; st.flight = 1;
    current = p <= 0 ? fromName : toName;
    u.uMix.value = p <= 0 ? 0 : 1;
    stageEl = p <= 0 ? fromEl : toEl;
    sizeName = current;
    st.tRot.set(...SHAPE_META[current].rot);
    return;
  }
  scrubFrom = { el: fromEl, name: fromName };
  stageEl = toEl; sizeName = toName;
  st.flight = p;
  const ra = SHAPE_META[fromName].rot, rb = SHAPE_META[toName].rot;
  st.tRot.set(ra[0] + (rb[0] - ra[0]) * p, ra[1] + (rb[1] - ra[1]) * p, ra[2] + (rb[2] - ra[2]) * p);
}

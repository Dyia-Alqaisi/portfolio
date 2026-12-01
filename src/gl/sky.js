// Page background: refracted light through a soft atmosphere (ضياء = light).
// Three broad oblique light ribbons drift slowly; a low-frequency haze and static grain keep it
// from feeling like a flat gradient. Rendered at reduced resolution, ~30 fps, paused when hidden.
import * as THREE from 'three';
import { reducedMotion } from '../lib/motion.js';

const FS = /* glsl */`
precision highp float;
uniform vec2 uRes; uniform float uTime, uScroll, uLight;
uniform vec3 uTop, uBottom, uRay, uShade;
varying vec2 vUv;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
float fbm(vec2 p){ float v = 0., a = .5; for (int i = 0; i < 4; i++){ v += a*noise(p); p *= 2.03; a *= .5; } return v; }
float ribbon(vec2 uv, float ang, float off, float w, float t){
  vec2 n = vec2(cos(ang), sin(ang));
  float d = dot(uv, n) - off + .06 * sin(uv.y * 2.3 + t) + .08 * (fbm(uv * 1.6 + t * .05) - .5);
  return exp(-d * d / (w * w));
}
void main(){
  vec2 uv = vUv; vec2 p = (gl_FragCoord.xy / uRes) * vec2(uRes.x / uRes.y, 1.);
  float t = uTime * .06 + uScroll * .35;
  vec3 col = mix(uBottom, uTop, smoothstep(0., 1., uv.y));
  float haze = fbm(p * 1.3 + vec2(t * .3, -t * .2));
  col = mix(col, uShade, (haze - .5) * .35);
  float rays = ribbon(p, 2.25, .55 + .05 * sin(t), .11, t * 2.)
             + .7 * ribbon(p, 2.15, 1.05 + .06 * cos(t * .8), .16, t * 1.6)
             + .5 * ribbon(p, 2.35, 1.55 + .04 * sin(t * 1.3), .09, t * 2.4);
  rays *= .55 + .45 * fbm(p * 3. + t);
  col += uRay * rays * mix(.11, .12, uLight);
  col += (hash(gl_FragCoord.xy) - .5) * mix(.025, .006, uLight);   // static grain
  gl_FragColor = vec4(col, 1.);
}`;

const THEMES = {
  dark: { top: '#141a33', bottom: '#0a0e1d', ray: '#8fb4ff', shade: '#1d1640', light: 0 },
  light: { top: '#f6f7fb', bottom: '#e8edf5', ray: '#ffffff', shade: '#dfe4ee', light: 1 },
};

export function createSky(canvas) {
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'low-power' }); }
  catch { return null; }
  renderer.setPixelRatio(0.5);
  const scene = new THREE.Scene();
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const mat = new THREE.ShaderMaterial({
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }',
    fragmentShader: FS,
    uniforms: { uRes: { value: new THREE.Vector2() }, uTime: { value: 0 }, uScroll: { value: 0 }, uLight: { value: 0 },
      uTop: { value: new THREE.Color() }, uBottom: { value: new THREE.Color() }, uRay: { value: new THREE.Color() }, uShade: { value: new THREE.Color() } },
  });
  scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat));

  function resize() {
    renderer.setSize(innerWidth, innerHeight, false);
    mat.uniforms.uRes.value.set(innerWidth * 0.5, innerHeight * 0.5);
    draw();
  }
  function recolor() {
    const th = THEMES[document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'];
    mat.uniforms.uTop.value.set(th.top); mat.uniforms.uBottom.value.set(th.bottom);
    mat.uniforms.uRay.value.set(th.ray); mat.uniforms.uShade.value.set(th.shade);
    mat.uniforms.uLight.value = th.light;
    draw();
  }
  function draw() { renderer.render(scene, cam); }

  let last = 0;
  function loop(now) {
    requestAnimationFrame(loop);
    if (document.hidden || reducedMotion || now - last < 33) return;   // ~30 fps is plenty for slow light
    last = now;
    mat.uniforms.uTime.value = now / 1000;
    mat.uniforms.uScroll.value = scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight);
    draw();
  }
  addEventListener('resize', resize);
  recolor(); resize();
  requestAnimationFrame(loop);
  return { recolor };
}

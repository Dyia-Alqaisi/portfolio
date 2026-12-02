// Ashima simplex noise (MIT) — used for the living, flowing motion.
const noise = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;}
vec4 mod289(vec4 x){return x-floor(x*(1./289.))*289.;}
vec4 permute(vec4 x){return mod289(((x*34.)+1.)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1./6.,1./3.);const vec4 D=vec4(0.,.5,1.,2.);
  vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));
  float n_=.142857142857;vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.*x_);
  vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.+1.;vec4 s1=floor(b1)*2.+1.;vec4 sh=-step(h,vec4(0.));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);m=m*m;
  return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`;

export const vertex = /* glsl */ `
${noise}
uniform sampler2D uShapes;
uniform float uRows, uFrom, uTo, uMix, uTime, uNoise, uScatter, uSize, uPixelRatio, uAspect, uMouseForce, uPulse, uPulseSpeed, uBack, uBakeSlot, uLight;
uniform vec2 uMouse, uDepth;
uniform vec3 uColA, uColB, uColC;
attribute float aIndex;
attribute vec4 aRand;          // x: stagger, y: size, z: hue, w: role (0 structure, 1 support, 2 pulse)
varying vec3 vColor;
varying float vAlpha;
varying float vCore;

vec4 shapeTex(float s) {
  int i = int(aIndex);
  return texelFetch(uShapes, ivec2(i - (i / 128) * 128, i / 128 + int(s * uRows)), 0);
}
// w packs flow progress (0..1) + 2 * round(carry * 100)
float progOf(float w) { return w - 2.0 * floor(w * 0.5); }
float carryOf(float w) { return floor(w * 0.5) / 100.0; }

void main() {
  // Light theme = "ink on paper": keep only structural particles (≈40%) + pulse carriers; glow does not work on white.
  float isPulse = step(1.5, aRand.w);
  float keep = mix(1.0, max(step(aRand.y, 0.40) * step(aRand.w, 0.5), isPulse), uLight);
  if (keep < 0.5) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); gl_PointSize = 0.0; vAlpha = 0.0; vColor = vec3(0.0); vCore = 0.0; return; }

  vec4 A = shapeTex(uFrom), B = shapeTex(uTo);

  // Staggered morph: each particle departs at its own time.
  float d = aRand.x * 0.45;
  float m = smoothstep(d, d + 0.55, uMix);
  m = m * m * (3.0 - 2.0 * m);
  vec3 base = mix(A.xyz, B.xyz, m);
  float prog = mix(progOf(A.w), progOf(B.w), m);

  // Burst mid-transition (plus any burst carried over from an interrupted morph), then re-form.
  float burst = max(sin(m * 3.14159), carryOf(A.w) * (1.0 - m));
  float drift = (aRand.w > 0.5 ? 2.2 : 1.0) * (1.0 - uLight * 0.6);
  vec3 q = base * 0.55 + vec3(uTime * 0.06);
  vec3 flow = vec3(snoise(q), snoise(q + 31.7), snoise(q + 57.3));
  vec3 p = base + flow * (uNoise * drift + burst * uScatter * (0.5 + aRand.y));

  vec4 mv = modelViewMatrix * vec4(p, 1.0);

  // Cursor gently parts the field (screen space).
  vec4 clip = projectionMatrix * mv;
  vec2 ndc = clip.xy / clip.w;
  vec2 dir = (ndc - uMouse) * vec2(uAspect, 1.0);
  float push = (1.0 - smoothstep(0.0, 0.28, length(dir))) * uMouseForce;
  mv.xy += normalize(dir + 1e-5) * push * 0.14;
  gl_Position = projectionMatrix * mv;

  // Data pulse: one front travels along each shape's flow (layer to layer, rack to cloud...).
  float band = fract(prog - uTime * uPulseSpeed);
  float pulse = (1.0 - smoothstep(0.0, 0.07, band)) * (1.0 - burst);
  float lit = pulse * mix(0.35, 1.0, isPulse) * uPulse;

  // Depth: rear of each shape recedes.
  float depth = 1.0 - smoothstep(uDepth.x, uDepth.y, -mv.z);
  float role = aRand.w < 0.5 ? 1.15 : aRand.w < 1.5 ? 0.5 : 0.9;
  float size = uSize * (0.6 + aRand.y * 0.7) * (0.75 + depth * 0.5) * (1.0 + lit * (0.7 + uLight * 0.6) + push * 0.6) * (1.0 + uLight * 0.15);
  gl_PointSize = size * uPixelRatio * (15.0 / -mv.z);

  vColor = mix(mix(uColA, uColB, aRand.z), uColC, clamp(lit + push * 0.4, 0.0, 1.0));
  vAlpha = role * mix(uBack, 1.0, mix(depth, depth * depth, uLight)) * (1.0 - burst * 0.25) + lit * 0.45;
  vCore = lit;
}`;

export const fragment = /* glsl */ `
uniform float uOpacity, uFade, uLight;
varying vec3 vColor;
varying float vAlpha;
varying float vCore;
void main() {
  float d = length(gl_PointCoord - 0.5);
  // Tight core + faint halo.
  float core = mix(1.0 - smoothstep(0.0, 0.22, d), 1.0 - smoothstep(0.3, 0.5, d), uLight);   // light: crisp solid dot
  float halo = (1.0 - smoothstep(0.1, 0.5, d)) * (0.2 + vCore * 0.15) * (1.0 - uLight);
  float a = core + halo;
  if (a < 0.01) discard;
  gl_FragColor = vec4(vColor, a * vAlpha * uOpacity * uFade);
}`;

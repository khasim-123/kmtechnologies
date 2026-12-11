/**
 * KM Technologies hero scene — a morphing brand-gradient core wrapped in a
 * wireframe lattice, orbit rings with satellites and a soft particle field.
 * Vanilla three.js, loaded lazily by <Hero3D/>. Designed for a light page:
 * every material uses normal blending (additive vanishes on white).
 */
import * as THREE from "three";

export type HeroSceneHandle = { dispose: () => void };

const NOISE = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.0-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0;vec4 s1=floor(b1)*2.0+1.0;vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`;

const CORE_VERT = /* glsl */ `
uniform float uTime; uniform float uEnergy; uniform float uAmp;
varying vec3 vNormal; varying vec3 vView; varying float vNoise; varying vec3 vPos;
${NOISE}
vec3 displace(vec3 p){
  float n = snoise(p*1.15 + uTime*0.22);
  float n2 = snoise(p*2.6 - uTime*0.31)*0.35;
  return p + normal*(n + n2)*(uAmp + uEnergy*0.14);
}
void main(){
  vec3 p = displace(position);
  // Recompute the normal from two displaced neighbours along the tangent plane.
  vec3 t = normalize(cross(normal, abs(normal.y) < 0.99 ? vec3(0.,1.,0.) : vec3(1.,0.,0.)));
  vec3 b = normalize(cross(normal, t));
  float e = 0.012;
  vec3 pt = position + t*e; vec3 pb = position + b*e;
  float nt = snoise(pt*1.15 + uTime*0.22) + snoise(pt*2.6 - uTime*0.31)*0.35;
  float nb = snoise(pb*1.15 + uTime*0.22) + snoise(pb*2.6 - uTime*0.31)*0.35;
  vec3 dt = pt + normal*nt*(uAmp + uEnergy*0.14);
  vec3 db = pb + normal*nb*(uAmp + uEnergy*0.14);
  vec3 n = normalize(cross(dt - p, db - p));
  if (dot(n, normal) < 0.0) n = -n;
  vNoise = snoise(position*1.15 + uTime*0.22);
  vPos = p;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vView = -mv.xyz;
  vNormal = normalMatrix * n;
  gl_Position = projectionMatrix * mv;
}`;

const CORE_FRAG = /* glsl */ `
uniform float uTime;
uniform vec3 uDeep; uniform vec3 uBrand; uniform vec3 uCyan; uniform vec3 uViolet;
varying vec3 vNormal; varying vec3 vView; varying float vNoise; varying vec3 vPos;
void main(){
  vec3 N = normalize(vNormal); vec3 V = normalize(vView);
  vec3 deep = uDeep; vec3 brand = uBrand; vec3 cyan = uCyan; vec3 violet = uViolet;
  float t = clamp(vNoise*0.5 + 0.5 + vPos.y*0.22, 0.0, 1.0);
  vec3 col = mix(deep, brand, smoothstep(0.0, 0.45, t));
  col = mix(col, cyan, smoothstep(0.45, 1.0, t));
  float band = sin(vPos.x*1.6 + vPos.z*0.8 + uTime*0.45)*0.5 + 0.5;
  col = mix(col, violet, smoothstep(0.6, 1.0, band)*0.5);
  vec3 L = normalize(vec3(0.55, 0.85, 0.75));
  float diff = max(dot(N, L), 0.0)*0.55 + 0.55;
  float spec = pow(max(dot(reflect(-L, N), V), 0.0), 40.0);
  float fres = pow(1.0 - max(dot(N, V), 0.0), 2.6);
  col = col*diff + spec*0.55 + fres*vec3(0.80, 0.93, 1.0)*0.85;
  gl_FragColor = vec4(col, 1.0);
}`;

const POINTS_VERT = /* glsl */ `
attribute float aScale; attribute float aSeed;
uniform float uTime; uniform float uPixelRatio;
varying float vAlpha;
void main(){
  vec3 p = position;
  p.y += sin(uTime*0.35 + aSeed*6.283)*0.08;
  p.x += cos(uTime*0.25 + aSeed*4.0)*0.05;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = aScale * 26.0 * uPixelRatio / -mv.z;
  vAlpha = 0.35 + 0.45*(0.5 + 0.5*sin(uTime*1.3 + aSeed*20.0));
}`;

const POINTS_FRAG = /* glsl */ `
uniform vec3 uColor; varying float vAlpha;
void main(){
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.0, d);
  gl_FragColor = vec4(uColor, a*vAlpha);
}`;

export type HeroVariant = "core" | "knot" | "ring" | "pill";

/** Colour worlds for each audience: [deep, brand, accent, accent-2]. */
export type HeroPalette = "brand" | "apps" | "students" | "mentor";
const PALETTES: Record<HeroPalette, [number, number, number, number]> = {
  brand:    [0x133c7a, 0x1a4f91, 0x2eb0f5, 0x6b61ff],
  apps:     [0x0b2a5b, 0x1a5fc1, 0x38bdf8, 0x6366f1],
  students: [0x2e1065, 0x6d28d9, 0xc084fc, 0xec4899],
  mentor:   [0x064e3b, 0x0f8a6c, 0x34d399, 0x5eead4],
};

/** Per-variant centrepiece geometry, displacement strength and wireframe cage. */
function variantParts(variant: HeroVariant, small: boolean) {
  switch (variant) {
    case "knot": return {
      geo: new THREE.TorusKnotGeometry(0.95, 0.3, small ? 160 : 260, small ? 24 : 36, 2, 3),
      amp: 0.05, lattice: new THREE.OctahedronGeometry(2.15, 1), tilt: 0.35 };
    case "ring": return {
      geo: new THREE.TorusGeometry(1.08, 0.44, small ? 40 : 64, small ? 110 : 180),
      amp: 0.07, lattice: new THREE.DodecahedronGeometry(2.15, 0), tilt: 0.9 };
    case "pill": return {
      geo: new THREE.CapsuleGeometry(0.72, 1.05, small ? 16 : 28, small ? 40 : 72),
      amp: 0.055, lattice: new THREE.IcosahedronGeometry(2.05, 0), tilt: 0.55 };
    default: return {
      geo: new THREE.IcosahedronGeometry(1.3, small ? 28 : 48),
      amp: 0.16, lattice: new THREE.IcosahedronGeometry(1.95, 1), tilt: 0 };
  }
}

export function createHeroScene(canvas: HTMLCanvasElement, host: HTMLElement, variant: HeroVariant = "core", palette: HeroPalette = "brand"): HeroSceneHandle {
  const [cDeep, cBrand, cAccent, cAccent2] = PALETTES[palette];
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const small = window.innerWidth < 760;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  const pixelRatio = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 1.75);
  renderer.setPixelRatio(pixelRatio);
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
  camera.position.set(0, 0, 8.4);

  const root = new THREE.Group();
  scene.add(root);

  // Core
  const parts = variantParts(variant, small);
  const coreUniforms = { uTime: { value: 0 }, uEnergy: { value: 0 }, uAmp: { value: parts.amp },
    uDeep: { value: new THREE.Color(cDeep) }, uBrand: { value: new THREE.Color(cBrand) },
    uCyan: { value: new THREE.Color(cAccent) }, uViolet: { value: new THREE.Color(cAccent2) } };
  const coreGeo = parts.geo;
  const coreMat = new THREE.ShaderMaterial({ vertexShader: CORE_VERT, fragmentShader: CORE_FRAG, uniforms: coreUniforms });
  const core = new THREE.Mesh(coreGeo, coreMat);
  core.rotation.x = parts.tilt;
  root.add(core);

  // Wireframe lattice
  const latticeGeo = parts.lattice;
  const latticeEdges = new THREE.EdgesGeometry(latticeGeo);
  const latticeMat = new THREE.LineBasicMaterial({ color: cBrand, transparent: true, opacity: 0.22 });
  const lattice = new THREE.LineSegments(latticeEdges, latticeMat);
  root.add(lattice);

  // Lattice vertices as nodes
  const nodeGeo = new THREE.SphereGeometry(0.035, 12, 12);
  const nodeMat = new THREE.MeshBasicMaterial({ color: cAccent });
  const verts = latticeGeo.getAttribute("position");
  const seen = new Set<string>();
  const nodes = new THREE.Group();
  for (let i = 0; i < verts.count; i++) {
    const key = `${verts.getX(i).toFixed(3)},${verts.getY(i).toFixed(3)},${verts.getZ(i).toFixed(3)}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const m = new THREE.Mesh(nodeGeo, nodeMat);
    m.position.set(verts.getX(i), verts.getY(i), verts.getZ(i));
    nodes.add(m);
  }
  lattice.add(nodes);

  // Orbit rings with satellites
  const ringMats: THREE.Material[] = [];
  const ringGeos: THREE.BufferGeometry[] = [];
  const satGeo = new THREE.SphereGeometry(0.075, 16, 16);
  const rings = [
    { r: 2.55, tilt: [1.15, 0.2, 0], color: cBrand, speed: 0.42, satColor: cAccent2 },
    { r: 2.95, tilt: [1.9, -0.55, 0.3], color: cAccent, speed: -0.3, satColor: cBrand },
    { r: 3.35, tilt: [0.5, 0.9, -0.2], color: cAccent2, speed: 0.22, satColor: cAccent },
  ].map(cfg => {
    const pivot = new THREE.Group();
    pivot.rotation.set(cfg.tilt[0], cfg.tilt[1], cfg.tilt[2]);
    const geo = new THREE.TorusGeometry(cfg.r, 0.006, 6, 220);
    const mat = new THREE.MeshBasicMaterial({ color: cfg.color, transparent: true, opacity: 0.32 });
    ringGeos.push(geo); ringMats.push(mat);
    pivot.add(new THREE.Mesh(geo, mat));
    const satMat = new THREE.MeshBasicMaterial({ color: cfg.satColor });
    ringMats.push(satMat);
    const sat = new THREE.Mesh(satGeo, satMat);
    pivot.add(sat);
    root.add(pivot);
    return { ...cfg, pivot, sat };
  });

  // Particle field
  const count = small ? 520 : 1100;
  const pos = new Float32Array(count * 3);
  const scale = new Float32Array(count);
  const seed = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const r = 2.4 + Math.pow(Math.random(), 0.7) * 3.6;
    const th = Math.random() * Math.PI * 2;
    const ph = Math.acos(2 * Math.random() - 1);
    pos[i * 3] = r * Math.sin(ph) * Math.cos(th) * 1.35;
    pos[i * 3 + 1] = r * Math.cos(ph) * 0.85;
    pos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th);
    scale[i] = 0.4 + Math.random() * 1.1;
    seed[i] = Math.random();
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  pGeo.setAttribute("aScale", new THREE.BufferAttribute(scale, 1));
  pGeo.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
  const pUniforms = { uTime: { value: 0 }, uPixelRatio: { value: pixelRatio }, uColor: { value: new THREE.Color(cBrand) } };
  const pMat = new THREE.ShaderMaterial({ vertexShader: POINTS_VERT, fragmentShader: POINTS_FRAG, uniforms: pUniforms, transparent: true, depthWrite: false });
  const points = new THREE.Points(pGeo, pMat);
  scene.add(points);

  // Sizing
  const resize = () => {
    const w = host.clientWidth, h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Keep the whole composition in frame on narrow stages.
    camera.position.z = camera.aspect < 1 ? 8.4 / Math.max(camera.aspect, 0.62) : 8.4;
    camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(host);
  resize();

  // Pointer & scroll input
  const target = { x: 0, y: 0 }, current = { x: 0, y: 0 };
  let energyTarget = 0, scrollT = 0;
  const onPointer = (e: PointerEvent) => {
    target.x = (e.clientX / window.innerWidth) * 2 - 1;
    target.y = (e.clientY / window.innerHeight) * 2 - 1;
    const rect = host.getBoundingClientRect();
    const cx = rect.left + rect.width / 2, cy = rect.top + rect.height / 2;
    const d = Math.hypot(e.clientX - cx, e.clientY - cy) / (Math.min(rect.width, rect.height) * 0.5);
    energyTarget = Math.max(0, 1 - d);
  };
  const onScroll = () => {
    const rect = host.getBoundingClientRect();
    scrollT = Math.min(Math.max(-rect.top / Math.max(rect.height, 1), 0), 1);
  };
  window.addEventListener("pointermove", onPointer, { passive: true });
  window.addEventListener("scroll", onScroll, { passive: true });

  // Loop
  const clock = new THREE.Clock();
  let raf = 0, visible = true, time = 0;
  const frame = () => {
    raf = 0;
    const dt = Math.min(clock.getDelta(), 0.05);
    time += dt;
    current.x += (target.x - current.x) * 0.045;
    current.y += (target.y - current.y) * 0.045;
    coreUniforms.uEnergy.value += (energyTarget - coreUniforms.uEnergy.value) * 0.05;
    coreUniforms.uTime.value = time;
    pUniforms.uTime.value = time;

    root.rotation.y = time * 0.12 + current.x * 0.45;
    root.rotation.x = current.y * 0.3 + scrollT * 0.6;
    root.position.y = scrollT * 0.9;
    lattice.rotation.y = -time * 0.18;
    lattice.rotation.z = time * 0.06;
    if (variant !== "core") { core.rotation.z = time * 0.22; core.rotation.x = parts.tilt + Math.sin(time * 0.4) * 0.15; }
    points.rotation.y = time * 0.025 + current.x * 0.15;
    points.rotation.x = current.y * 0.08;
    for (const ring of rings) {
      const a = time * ring.speed;
      ring.sat.position.set(Math.cos(a) * ring.r, Math.sin(a) * ring.r, 0);
    }
    renderer.render(scene, camera);
    if (visible && !reduce) raf = requestAnimationFrame(frame);
  };
  const start = () => { if (!raf && !reduce) { clock.getDelta(); raf = requestAnimationFrame(frame); } };
  const stop = () => { if (raf) cancelAnimationFrame(raf); raf = 0; };

  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting && !document.hidden;
    if (visible) start(); else stop();
  });
  io.observe(host);
  const onVis = () => { visible = !document.hidden; if (visible) start(); else stop(); };
  document.addEventListener("visibilitychange", onVis);

  if (reduce) { time = 2.4; frame(); } else start();

  return {
    dispose() {
      stop();
      io.disconnect(); ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", onScroll);
      [coreGeo, latticeGeo, latticeEdges, nodeGeo, satGeo, pGeo, ...ringGeos].forEach(g => g.dispose());
      [coreMat, latticeMat, nodeMat, pMat, ...ringMats].forEach(m => m.dispose());
      renderer.dispose();
    },
  };
}

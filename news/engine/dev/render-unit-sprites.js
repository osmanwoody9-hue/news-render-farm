'use strict';
// Renders CC0 3D unit models to transparent PNG sprites for news/engine/units.
// Uses puppeteer-core + headless Chrome (same setup as make-unit-sprites.js).
// RUN ON GITHUB ACTIONS / a machine with Chrome. Do NOT run on the owner's slow PC.
// Usage: node news/engine/dev/render-unit-sprites.js
// Output: news/library/units/<name>.png (512x512) + contact-sheet.png
//
// Sources (all CC0 1.0, see news/library/units/LICENSES.md):
//   tevy.dev  - main-battle-tank, stealth-fighter, utility-helicopter,
//               quad-rotor-recon-drone, armoured-scrap-truck, semi-truck
//   Quaternius (poly.pizza) - Soldier (CC0)  [optional fallback: procedural]

const fs = require('fs');
const path = require('path');
const { createRequire } = require('module');
const ROOT = path.resolve(__dirname, '..', '..', '..');
const OUT = path.join(ROOT, 'news', 'library', 'units');

let puppeteer;
try { puppeteer = require('puppeteer-core'); }
catch (e0) { try { puppeteer = createRequire(path.join(ROOT, '2D', 'package.json'))('puppeteer-core'); }
catch (e) { puppeteer = createRequire(path.join(ROOT, '2D', 'package.json'))('puppeteer'); } }
const CHROME = process.env.CHROME || path.join(ROOT, '2D', 'tools', 'portable', 'chrome', 'chrome-win64', 'chrome.exe');

const SIZE = 512;

// Each job: name, model url (CC0 glTF/glb), camera/pose options, optional part filter.
const JOBS = [
  { name: 'tank',      model: 'https://tevy.dev/models/main-battle-tank/v1/lod0.glb',             cam: { az: 35, el: 52, dist: 1.25, target: [0, 1.2, 0] }, hide: ['turret','gun','weapon_station','hatch_commander','hatch_loader','hatch_driver'] },
  { name: 'turret',    model: 'https://tevy.dev/models/main-battle-tank/v1/lod0.glb',             cam: { az: 35, el: 52, dist: 1.25, target: [0, 1.2, 0] }, only: ['turret','gun','weapon_station','hatch_commander','hatch_loader'] },
  { name: 'jet',       model: 'https://tevy.dev/models/stealth-fighter/v1/lod0.glb',              cam: { az: 30, el: 50, dist: 1.18, target: [0, 0.5, 0] }, hide: ['canopy'] },
  { name: 'heli',      tint: 0x5b6440, model: 'https://tevy.dev/models/utility-helicopter/v1/lod0.glb',           cam: { az: 35, el: 50, dist: 1.22, target: [0, 1.0, 0] }, hide: ['main_rotor','main_rotor_hub','main_rotor_blades','tail_rotor','tail_rotor_hub','tail_rotor_blades'] },
  { name: 'heli-rotor',model: 'https://tevy.dev/models/utility-helicopter/v1/lod0.glb',           cam: { az: 35, el: 68, dist: 1.15, target: [0, 2.2, 0] }, only: ['main_rotor_hub','main_rotor_blades'], rotors: 'main' },
  { name: 'quad',      model: 'https://tevy.dev/models/quad-rotor-recon-drone/v1/lod0.glb',      cam: { az: 35, el: 55, dist: 1.35, target: [0, 0.1, 0] }, hide: [] },
  { name: 'truck',     model: 'https://tevy.dev/models/armoured-scrap-truck/v1/lod0.glb',         cam: { az: 35, el: 52, dist: 1.25, target: [0, 0.9, 0] }, hide: [] },
  // soldier: procedural low-poly in three.js (no good free realistic soldier glTF with clear license)
  { name: 'soldier',   model: null, proc: 'soldier', cam: { az: 35, el: 52, dist: 2.2, target: [0, 0.9, 0] } },
  // shahed-like delta drone: procedural 3D (tevy has no shahed; quad model used for 'quad')
  { name: 'drone',     model: null, proc: 'shahed',  cam: { az: 35, el: 54, dist: 1.8, target: [0, 0.1, 0] } },
];

const PAGE = `<!doctype html><html><head><meta charset="utf-8">
<style>html,body{margin:0;background:transparent;overflow:hidden}canvas{display:block}</style>
</head><body>
<script type="importmap">{"imports":{"three":"https://unpkg.com/three@0.160.0/build/three.module.js","three/addons/":"https://unpkg.com/three@0.160.0/examples/jsm/"}}</script>
<script type="module">
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { KTX2Loader } from 'three/addons/loaders/KTX2Loader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';

const SIZE = ${SIZE};
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
renderer.setSize(SIZE, SIZE);
renderer.setPixelRatio(1);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
renderer.setClearColor(0x000000, 0);
document.body.appendChild(renderer.domElement);
const ktx2 = new KTX2Loader().setTranscoderPath('https://unpkg.com/three@0.160.0/examples/jsm/libs/basis/').detectSupport(renderer);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(32, 1, 0.05, 200);

function setupLights() {
  scene.clear();
  const amb = new THREE.AmbientLight(0xfff3d6, 0.55);
  scene.add(amb);
  const sun = new THREE.DirectionalLight(0xfff0d0, 2.2);
  sun.position.set(6, 10, 5);
  scene.add(sun);
  const fill = new THREE.DirectionalLight(0x9ec8ff, 0.65);
  fill.position.set(-6, 4, -4);
  scene.add(fill);
  const rim = new THREE.DirectionalLight(0xffffff, 0.55);
  rim.position.set(-3, 6, -8);
  scene.add(rim);
  // warm ground bounce
  const ground = new THREE.DirectionalLight(0xd8b06a, 0.25);
  ground.position.set(0, -4, 2);
  scene.add(ground);
}

function frameObject(obj, camOpts) {
  const box = new THREE.Box3().setFromObject(obj);
  const size = new THREE.Vector3(); box.getSize(size);
  const center = new THREE.Vector3(); box.getCenter(center);
  const maxDim = Math.max(size.x, size.y, size.z) || 1;
  const target = camOpts.target ? new THREE.Vector3(...camOpts.target) : center;
  // normalize scale to fit
  const scale = 1.6 / maxDim;
  obj.scale.setScalar(scale);
  // re-center
  box.setFromObject(obj); box.getCenter(center); box.getSize(size);
  obj.position.sub(center);
  obj.position.y += (size.y * 0.02);

  const az = 0; // keep nose pointing screen-right (+X); slight tilt only toward the viewer
  // sprites get rotated by heading on the map, so the camera must look (almost) straight down
  const el = Math.max(camOpts.el || 52, 84) * Math.PI / 180;
  const dist = (camOpts.dist || 1.25) * 2.2;
  camera.position.set(Math.cos(el)*Math.sin(az)*dist, Math.sin(el)*dist, Math.cos(el)*Math.cos(az)*dist);
  camera.up.set(0, 0, -1);
  camera.lookAt(0, 0, 0);
  camera.updateProjectionMatrix();
}

function setShadows(obj) {
  obj.traverse(n => {
    if (n.isMesh) {
      n.castShadow = false; n.receiveShadow = false;
      if (n.material) {
        n.material = n.material.clone();
        n.material.needsUpdate = true;
        // boost realism a bit
        if ('metalness' in n.material) { n.material.metalness = Math.min(0.85, (n.material.metalness || 0) * 1.1 + 0.05); }
        if ('roughness' in n.material) { n.material.roughness = Math.max(0.28, (n.material.roughness || 0.7) * 0.9); }
        n.material.side = THREE.FrontSide;
      }
    }
  });
}

function filterParts(root, only, hide) {
  if (!only && !hide) return;
  root.traverse(n => {
    if (!n.isMesh) return;
    const name = (n.name || '').toLowerCase();
    const parents = [];
    let p = n.parent; while (p) { parents.push((p.name||'').toLowerCase()); p = p.parent; }
    const all = [name, ...parents];
    const match = (arr) => arr.some(k => all.some(a => a === k.toLowerCase() || a.includes(k.toLowerCase())));
    if (only && only.length) { n.visible = match(only); }
    if (hide && hide.length && match(hide)) { n.visible = false; }
  });
}

function makeSoldier() {
  const g = new THREE.Group();
  const matBody = new THREE.MeshStandardMaterial({ color: 0x6f7f58, roughness: 0.85, metalness: 0.08 });
  const matDark = new THREE.MeshStandardMaterial({ color: 0x3f4a35, roughness: 0.9, metalness: 0.05 });
  const matSkin = new THREE.MeshStandardMaterial({ color: 0xc9a57a, roughness: 0.75, metalness: 0.02 });
  const matGun  = new THREE.MeshStandardMaterial({ color: 0x2a2f28, roughness: 0.55, metalness: 0.35 });
  const box = (w,h,d,m) => new THREE.Mesh(new THREE.BoxGeometry(w,h,d), m);
  for (const s of [-1,1]) { const leg = box(0.18,0.55,0.2,matDark); leg.position.set(s*0.11,0.28,0); g.add(leg);
    const boot = box(0.2,0.12,0.28, new THREE.MeshStandardMaterial({color:0x2a2a24,roughness:0.9})); boot.position.set(s*0.11,0.06,0.04); g.add(boot); }
  const torso = box(0.42,0.48,0.24,matBody); torso.position.set(0,0.78,0); g.add(torso);
  const vest = box(0.44,0.28,0.26,matDark); vest.position.set(0,0.82,0); g.add(vest);
  for (const s of [-1,1]) { const arm = box(0.12,0.42,0.14,matBody); arm.position.set(s*0.3,0.72,0.06); arm.rotation.x = -0.45; arm.rotation.z = s*0.12; g.add(arm);
    const hand = box(0.1,0.1,0.1,matSkin); hand.position.set(s*0.3,0.5,0.22); g.add(hand); }
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.15, 12, 10), matSkin); head.position.set(0,1.14,0); g.add(head);
  const helm = new THREE.Mesh(new THREE.SphereGeometry(0.17, 12, 10, 0, Math.PI*2, 0, Math.PI*0.58), new THREE.MeshStandardMaterial({color:0x5f6b4a,roughness:0.8,metalness:0.12}));
  helm.position.set(0,1.16,0); g.add(helm);
  const brim = box(0.34,0.04,0.24, new THREE.MeshStandardMaterial({color:0x566044,roughness:0.85})); brim.position.set(0,1.14,0.02); g.add(brim);
  const pack = box(0.28,0.34,0.16, new THREE.MeshStandardMaterial({color:0x7a6a4a,roughness:0.9})); pack.position.set(0,0.82,-0.2); g.add(pack);
  const gun = box(0.07,0.07,0.72,matGun); gun.position.set(0.18,0.62,0.25); gun.rotation.y = -0.12; g.add(gun);
  const barrel = box(0.04,0.04,0.35,matGun); barrel.position.set(0.2,0.64,0.7); barrel.rotation.y = -0.12; g.add(barrel);
  const mag = box(0.06,0.18,0.1,matGun); mag.position.set(0.16,0.5,0.28); mag.rotation.x = 0.3; g.add(mag);
  return g;
}

function makeShahed() {
  const g = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({ color: 0xd8dbe0, roughness: 0.55, metalness: 0.25 });
  const matDark = new THREE.MeshStandardMaterial({ color: 0x6b7075, roughness: 0.7, metalness: 0.2 });
  const matNose = new THREE.MeshStandardMaterial({ color: 0x3e4348, roughness: 0.6, metalness: 0.3 });
  // delta wing
  const shape = new THREE.Shape();
  shape.moveTo(1.1, 0); shape.lineTo(-0.55, 0.85); shape.lineTo(-0.85, 0.55); shape.lineTo(-0.35, 0);
  shape.lineTo(-0.85, -0.55); shape.lineTo(-0.55, -0.85); shape.closePath();
  const wingGeo = new THREE.ExtrudeGeometry(shape, { depth: 0.06, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.015, bevelSegments: 1 });
  wingGeo.rotateX(-Math.PI/2);
  const wing = new THREE.Mesh(wingGeo, mat);
  wing.position.y = 0;
  g.add(wing);
  // fuselage
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.12, 1.5, 10), matDark);
  body.rotation.z = Math.PI/2; body.position.set(0.05, 0.06, 0); g.add(body);
  // nose cone
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.28, 10), matNose);
  nose.rotation.z = -Math.PI/2; nose.position.set(0.95, 0.06, 0); g.add(nose);
  // tail fin
  const finShape = new THREE.Shape();
  finShape.moveTo(-0.45,0); finShape.lineTo(-0.85,0.32); finShape.lineTo(-0.95,0.28); finShape.lineTo(-0.65,0); finShape.closePath();
  const finGeo = new THREE.ExtrudeGeometry(finShape, { depth: 0.03, bevelEnabled: false });
  finGeo.rotateX(-Math.PI/2);
  const fin = new THREE.Mesh(finGeo, matDark); fin.position.y = 0.08; g.add(fin);
  // engine/pusher prop hub
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.05,0.08,8), new THREE.MeshStandardMaterial({color:0x2a2d30,roughness:0.6,metalness:0.4}));
  hub.rotation.z = Math.PI/2; hub.position.set(-0.82, 0.06, 0); g.add(hub);
  // prop blades (static hint)
  for (let i=0;i<2;i++){
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.02,0.32,0.06), new THREE.MeshStandardMaterial({color:0x3a3f42,roughness:0.7}));
    blade.position.set(-0.86, 0.06, 0); blade.rotation.x = i*Math.PI/2; g.add(blade);
  }
  return g;
}

function loadGLB(url) {
  return new Promise((resolve, reject) => {
    const loader = new GLTFLoader();
    loader.setKTX2Loader(ktx2);
    loader.setMeshoptDecoder(MeshoptDecoder);
    loader.load(url, gltf => resolve(gltf.scene), undefined, err => reject(err));
  });
}

window.renderJob = async function(job) {
  setupLights();
  let root;
  if (job.proc === 'soldier') {
    root = makeSoldier();
  } else if (job.proc === 'drone' || job.proc === 'shahed' || !job.model) {
    root = makeShahed();
  } else {
    root = await loadGLB(job.model);
    // orient: tevy models are Y-up, forward +Z. We want top-down-ish 45deg with nose pointing +X on screen.
    root.rotation.y = Math.PI / 2; // face +X
  }
  filterParts(root, job.only, job.hide);
  setShadows(root);
  if (job.tint) root.traverse(n => { if (n.isMesh && n.material && n.material.color) {
    const c = n.material.color; const l = (c.r + c.g + c.b) / 3; // keep shading, swap the paint to military olive
    n.material.color = new THREE.Color(job.tint).multiplyScalar(0.55 + l * 0.9);
    if (n.material.map) n.material.map = null; n.material.needsUpdate = true; } });
  scene.add(root);
  frameObject(root, job.cam || {});
  // render
  renderer.render(scene, camera);

  // trim to content bounds and return png data url
  const canvas = document.createElement('canvas'); canvas.width = SIZE; canvas.height = SIZE;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(renderer.domElement, 0, 0);
  const img = ctx.getImageData(0,0,SIZE,SIZE).data;
  let minX=SIZE,minY=SIZE,maxX=-1,maxY=-1;
  for (let y=0;y<SIZE;y++) for (let x=0;x<SIZE;x++) { const a = img[(y*SIZE+x)*4+3]; if (a>8) { if(x<minX)minX=x; if(x>maxX)maxX=x; if(y<minY)minY=y; if(y>maxY)maxY=y; } }
  if (maxX < 0) return { png: canvas.toDataURL('image/png'), box: null };
  // pad to square
  const pad = 18;
  minX=Math.max(0,minX-pad); minY=Math.max(0,minY-pad); maxX=Math.min(SIZE-1,maxX+pad); maxY=Math.min(SIZE-1,maxY+pad);
  const w=maxX-minX+1, h=maxY-minY+1, side=Math.max(w,h);
  const out = document.createElement('canvas'); out.width=SIZE; out.height=SIZE;
  const o=out.getContext('2d');
  const dx=((SIZE-side)/2 + (side-w)/2)|0;
  const dy=((SIZE-side)/2 + (side-h)/2)|0;
  o.drawImage(canvas, minX,minY,w,h, dx,dy,w,h);
  return { png: out.toDataURL('image/png'), box: [minX,minY,maxX,maxY], size: [w,h] };
};

window.ready = true;
</script></body></html>`;

(async () => {
  if (!fs.existsSync(CHROME)) { console.error('Chrome not found:', CHROME); console.error('Set CHROME env or install portable chrome.'); process.exit(1); }
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await puppeteer.launch({
    headless: 'new', executablePath: CHROME,
    args: ['--no-sandbox', '--disable-gpu-sandbox', '--enable-webgl', '--ignore-gpu-blocklist', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--allow-file-access-from-files']
  });
  const page = await browser.newPage();
  page.on('console', m => console.log('[page]', m.text()));
  page.on('pageerror', e => console.log('[pageerr]', e.message));
  await page.setViewport({ width: SIZE, height: SIZE });
  await page.setContent(PAGE, { waitUntil: 'networkidle0', timeout: 120000 });
  await page.waitForFunction(() => window.ready === true, { timeout: 30000 });

  const results = [];
  for (const job of JOBS) {
    console.log('rendering', job.name, job.model ? '(' + job.model.split('/').slice(-3).join('/') + ')' : '(procedural)');
    try {
      const r = await page.evaluate(async (j) => await window.renderJob(j), job);
      const buf = Buffer.from(r.png.slice(r.png.indexOf(',') + 1), 'base64');
      const outPath = path.join(OUT, job.name + '.png');
      fs.writeFileSync(outPath, buf);
      console.log('  saved', job.name + '.png', buf.length, 'bytes', r.box ? 'box='+JSON.stringify(r.box) : '');
      results.push({ name: job.name, ok: true, bytes: buf.length });
    } catch (e) {
      console.error('  FAILED', job.name, e.message);
      results.push({ name: job.name, ok: false, error: e.message });
    }
  }

  await browser.close();
  const ok = results.filter(r => r.ok).length;
  console.log(`done: ${ok}/${results.length} sprites -> ${OUT}`);
  if (ok === 0) process.exit(1);
})().catch(e => { console.error(e); process.exit(1); });

// محرك الكرة الأرضية للحلقات الإخبارية: خريطة ستالايت + طبقات جرافيك، كل كادر بيترسم من الزمن t بالظبط (حتمي).
'use strict';
const W = 1920, H = 1080;
const S2_ATTR = 'Sentinel-2 cloudless - https://s2maps.eu by EOX IT Services GmbH (Contains modified Copernicus Sentinel data 2016 & 2017)';

// ---------- أدوات رياضية ----------
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, k) => a + (b - a) * k;
const seg = (t, a, b) => clamp((t - a) / (b - a));
const E = {
  lin: k => k,
  inOut: k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2,
  out: k => 1 - Math.pow(1 - k, 3),
  outExpo: k => k >= 1 ? 1 : 1 - Math.pow(2, -10 * k),
  in: k => k * k * k,
  outBack: k => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2); },
  sine: k => -(Math.cos(Math.PI * k) - 1) / 2,
};
function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
// نويز ناعم حتمي لاهتزاز الشاشة
function noise1(x, seed) { const i = Math.floor(x), f = x - i; const h = n => { const r = rng(seed * 7919 + n * 104729); return r() * 2 - 1; }; const u = f * f * (3 - 2 * f); return lerp(h(i), h(i + 1), u); }
const toAr = s => String(s).replace(/[0-9]/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);

// ---------- الخريطة ----------
let map, ctx, COUNTRIES = null, PLACES = {};
const BASE = location.origin + '/';

async function initMap() {
  try { maplibregl.setMaxParallelImageRequests(48); } catch (e) {}
  COUNTRIES = await (await fetch(BASE + 'vendor/countries-50m.json')).json();
  try { PLACES = await (await fetch('/news/library/places.json')).json(); } catch (e) { PLACES = {}; }
  const geo = topojson.feature(COUNTRIES, COUNTRIES.objects.countries);
  const borders = topojson.mesh(COUNTRIES, COUNTRIES.objects.countries, (a, b) => a !== b);
  map = new maplibregl.Map({
    container: 'map', interactive: false, attributionControl: false, fadeDuration: 0, pixelRatio: 1,
    canvasContextAttributes: { preserveDrawingBuffer: true, antialias: true },
    maxTileCacheSize: 4000,
    center: [18, 33], zoom: 3,
    style: {
      version: 8,
      projection: { type: 'globe' },
      sky: { 'atmosphere-blend': ['interpolate', ['linear'], ['zoom'], 0, 1, 5, 1, 7, 0] },
      sources: {
        s2: { type: 'raster', tiles: [location.origin + '/tiles/{z}/{y}/{x}.jpg'], tileSize: 256, maxzoom: 15 },
        countries: { type: 'geojson', data: geo },
        borders: { type: 'geojson', data: borders },
      },
      layers: [
        { id: 's2', type: 'raster', source: 's2', paint: { 'raster-fade-duration': 0, 'raster-saturation': -0.22, 'raster-contrast': 0.10, 'raster-brightness-max': 0.80 } },
        { id: 'hl-fill', type: 'fill', source: 'countries', filter: ['in', ['get', 'name'], ['literal', []]], paint: { 'fill-color': '#e8c35a', 'fill-opacity': 0 } },
        { id: 'borders', type: 'line', source: 'borders', paint: { 'line-color': '#ffffff', 'line-opacity': 0.38, 'line-width': 1.1 } },
        { id: 'hl-line', type: 'line', source: 'countries', filter: ['in', ['get', 'name'], ['literal', []]], paint: { 'line-color': '#e8c35a', 'line-opacity': 0, 'line-width': 3, 'line-blur': 0.5 } },
      ],
    },
  });
  await map.once('load');
  ctx = document.getElementById('fx').getContext('2d');
  uctx = document.getElementById('ui').getContext('2d');
  hctx = document.getElementById('hud').getContext('2d');
  drawSpace();
  window.ATTR = S2_ATTR;
}

function drawSpace() {
  const c = document.getElementById('space').getContext('2d');
  const g = c.createRadialGradient(W * .5, H * .55, 100, W * .5, H * .5, W * .75);
  g.addColorStop(0, '#0a1630'); g.addColorStop(.6, '#040812'); g.addColorStop(1, '#010205');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  const r = rng(42);
  for (let i = 0; i < 900; i++) {
    const x = r() * W, y = r() * H, s = r() < .97 ? r() * 1.1 + .3 : r() * 2 + 1.2, a = r() * .7 + .2;
    c.fillStyle = `rgba(${200 + r() * 55},${210 + r() * 45},255,${a})`; c.beginPath(); c.arc(x, y, s, 0, 7); c.fill();
  }
}

// تمييز دول (بالاسم الإنجليزي من Natural Earth)
let hlKey = '';
function highlight(names, fillOp, lineOp, color = '#e8c35a') {
  const key = names.join('|') + color;
  if (key !== hlKey) {
    hlKey = key;
    const f = ['in', ['get', 'name'], ['literal', names]];
    map.setFilter('hl-fill', f); map.setFilter('hl-line', f);
    map.setPaintProperty('hl-fill', 'fill-color', color); map.setPaintProperty('hl-line', 'line-color', color);
  }
  map.setPaintProperty('hl-fill', 'fill-opacity', fillOp);
  map.setPaintProperty('hl-line', 'line-opacity', lineOp);
}

// الحدود المشتركة بين دولتين (قائمة خطوط lng/lat)
const _bcache = {};
function borderBetween(n1, n2) {
  const k = n1 + '|' + n2; if (_bcache[k]) return _bcache[k];
  const m = topojson.mesh(COUNTRIES, COUNTRIES.objects.countries, (a, b) => (a.properties.name === n1 && b.properties.name === n2) || (a.properties.name === n2 && b.properties.name === n1));
  return (_bcache[k] = m.coordinates);
}
// رسم خط حدود متوهج بيترسم تدريجياً
function drawBorder(lines, k, { color = '#ffd34d', width = 5, alpha = 1, glow = 22, dash = null, offset = 0 } = {}) {
  if (k <= 0) return;
  for (const ln of lines) {
    const pts = ln.map(P), n = Math.max(2, Math.round(k * (pts.length - 1)) + 1);
    ctx.save(); glowStroke(() => { ctx.moveTo(...pts[0]); for (let i = 1; i < n; i++) ctx.lineTo(...pts[i]); }, 'rgba(0,0,0,.75)', width + 6, 4, alpha);
    if (dash) { ctx.setLineDash(dash); ctx.lineDashOffset = offset; }
    glowStroke(() => { ctx.moveTo(...pts[0]); for (let i = 1; i < n; i++) ctx.lineTo(...pts[i]); }, color, width, glow, alpha);
    ctx.restore();
  }
}

// ---------- الكاميرا ----------
// keys: [{t, c:[lng,lat], z, p, b}] ؛ بين كل نقطتين: حركة ناعمة، ولو المسافة كبيرة الزوم بيطلع لفوق في النص (طيران)
function camPath(keys) {
  return t => {
    if (t <= keys[0].t) return keys[0];
    for (let i = 0; i < keys.length - 1; i++) {
      const a = keys[i], b = keys[i + 1];
      if (t <= b.t) {
        if (b.hold) return a;
        const k = (b.ease || E.inOut)(seg(t, a.t, b.t));
        const dip = b.dip || 0;
        return {
          c: [lerp(a.c[0], b.c[0], k), lerp(a.c[1], b.c[1], k)],
          z: lerp(a.z, b.z, k) - dip * Math.sin(Math.PI * k),
          p: lerp(a.p || 0, b.p || 0, k), b: lerp(a.b || 0, b.b || 0, k),
        };
      }
    }
    return keys[keys.length - 1];
  };
}

// ---------- إسقاط ----------
const P = ll => { const p = map.project(ll); return [p.x, p.y]; };
const screenOf = P; // اسم بديل (الموديلات بتستخدمه من مثال بنغازي)
// هل النقطة على الوش اللي قدامنا من الكرة؟
function visible(ll) { const c = map.getCenter(); const d = gcDist(ll, [c.lng, c.lat]); return d < Math.PI / 2 - 0.05; }
function gcDist(a, b) { const r = Math.PI / 180; const [x1, y1] = [a[0] * r, a[1] * r], [x2, y2] = [b[0] * r, b[1] * r]; return Math.acos(clamp(Math.sin(y1) * Math.sin(y2) + Math.cos(y1) * Math.cos(y2) * Math.cos(x2 - x1), -1, 1)); }
function gcPoints(a, b, n = 64) {
  const r = Math.PI / 180, out = [];
  const [l1, p1, l2, p2] = [a[0] * r, a[1] * r, b[0] * r, b[1] * r];
  const d = gcDist(a, b) || 1e-9;
  for (let i = 0; i <= n; i++) {
    const f = i / n, A = Math.sin((1 - f) * d) / Math.sin(d), B = Math.sin(f * d) / Math.sin(d);
    const x = A * Math.cos(p1) * Math.cos(l1) + B * Math.cos(p2) * Math.cos(l2);
    const y = A * Math.cos(p1) * Math.sin(l1) + B * Math.cos(p2) * Math.sin(l2);
    const z = A * Math.sin(p1) + B * Math.sin(p2);
    out.push([Math.atan2(y, x) / r, Math.atan2(z, Math.hypot(x, y)) / r]);
  }
  return out;
}
// بكسل لكل متر عند نقطة
function pxPerMeter(ll) { const z = map.getZoom(); return (512 * Math.pow(2, z)) / (40075016 * Math.cos(ll[1] * Math.PI / 180)); }

// ---------- طبقات الكانفس ----------
// fx: مؤثرات مربوطة بالخريطة، ui: كروت وعناوين جوه المشهد (بتتهز مع الضربة)، hud: ثابت فوق كل حاجة
let uctx, hctx; const OUT = document.createElement('canvas'); OUT.width = W; OUT.height = H;
function rrect(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
function font(c, wt, px) { c.font = `${wt} ${px}px Cairo`; }
function tw(c, wt, px, text) { font(c, wt, px); return c.measureText(text).width; }
// نص عربي يمين لشمال: x = الطرف اليمين
function rtext(c, text, xr, y, wt, px, color) { font(c, wt, px); c.direction = 'rtl'; c.textAlign = 'right'; c.textBaseline = 'alphabetic'; c.fillStyle = color; c.fillText(text, xr, y); c.direction = 'ltr'; c.textAlign = 'left'; }
// يرسم fn(c) حوالين نقطة ارتكاز مع تحجيم/شفافية/دوران
function withXf(c, x, y, { s = 1, o = 1, r = 0 } = {}, fn) { if (o <= 0.001) return; c.save(); c.globalAlpha = o; c.translate(x, y); c.rotate(r * Math.PI / 180); c.scale(s, s); fn(c); c.restore(); }
// شارة نصية
function chip(c, text, x, y, { ax = .5, ay = .5, s = 1, o = 1, color = '#fff', border = 'rgba(255,255,255,.22)', px = 30, bg = 'rgba(8,14,24,.78)' } = {}) {
  const w = tw(c, 700, px, text) + 36, h = px * 1.55;
  x = clamp(x, 60 + w * ax * s, W - 60 - w * (1 - ax) * s);
  withXf(c, x, y, { s, o }, c => {
    const x0 = -w * ax, y0 = -h * ay;
    c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 18; c.shadowOffsetY = 5;
    rrect(c, x0, y0, w, h, 10); c.fillStyle = bg; c.fill(); c.shadowColor = 'transparent';
    c.lineWidth = 1.5; c.strokeStyle = border; c.stroke();
    rtext(c, text, x0 + w - 18, y0 + h * .68, 700, px, color);
  });
  return { w, h };
}
// ---------- رسم على الكانفس ----------
function glowStroke(fn, color, width, glow = 14, alpha = 1) {
  ctx.save(); ctx.globalAlpha = alpha; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.shadowColor = color; ctx.shadowBlur = glow; ctx.strokeStyle = color; ctx.lineWidth = width;
  ctx.beginPath(); fn(); ctx.stroke(); ctx.restore();
}
// دايرة نابضة على مكان
// طلب صاحب المشروع (١٨ ديسمبر): أماكن الضرب دواير بلون فسفوري واضح طول الحلقة، مش باهتة.
// عشان كده اللون ثابت فسفوري، والشفافية ماتقلش عن 0.95، ونص القطر مايقلش عن 18 بكسل، أيا كان اللي المشهد باعته.
const PULSE_NEON = '#ccff00';
function pulse(ll, t, o = {}, ...rest) {
  if (typeof ll === 'string') { ll = t; t = o; o = (typeof rest[2] === 'object' && rest[2]) || {}; }   // شكل قديم: pulse(id, ll, t, tin, tout, opts)
  if (!Array.isArray(ll) || typeof t !== 'number') return;
  let { r = 26, period = 1.6, rings = 2 } = o || {};
  const color = PULSE_NEON, alpha = 1; r = Math.max(18, r); rings = Math.max(2, rings);
  const [x, y] = P(ll);
  ctx.save(); ctx.globalAlpha = alpha;
  for (let i = 0; i < rings; i++) {
    const k = ((t / period) + i / rings) % 1;
    ctx.strokeStyle = color; ctx.lineWidth = 4.5 * (1 - k) + 1.5; ctx.globalAlpha = Math.max(0.35, (1 - k)) * 0.95; ctx.shadowColor = color; ctx.shadowBlur = 14;
    ctx.beginPath(); ctx.arc(x, y, r + k * r * 2.2, 0, 7); ctx.stroke();
  }
  ctx.globalAlpha = alpha;
  ctx.shadowColor = 'rgba(0,0,0,.85)'; ctx.shadowBlur = 6; ctx.strokeStyle = 'rgba(0,0,0,.7)'; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke();   // حدود غامقة عشان الدايرة تبان على أي خلفية
  ctx.shadowColor = color; ctx.shadowBlur = 24; ctx.strokeStyle = color; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke();
  ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, 7, 0, 7); ctx.fill();
  ctx.restore();
}
// سهم بيترسم لوحده على مسار دائرة عظمى مع ارتفاع
function arc(a, b, k, { color = '#3ddc84', width = 5, dash = null, lift = 0.18, head = true, alpha = 1, glow = 16 } = {}) {
  if (k <= 0) return null;
  const pts = gcPoints(a, b, 80).map(P);
  const [x0, y0] = pts[0], [x1, y1] = pts[pts.length - 1];
  const L = Math.hypot(x1 - x0, y1 - y0), nx = -(y1 - y0) / L, ny = (x1 - x0) / L;
  const sgn = ny > 0 ? -1 : 1; // دايماً يتقوّس لفوق
  const sp = pts.map(([x, y], i) => { const f = i / (pts.length - 1), h = Math.sin(Math.PI * f) * L * lift * sgn; return [x + nx * h, y + ny * h]; });
  const n = Math.max(2, Math.round(k * (sp.length - 1)) + 1), part = sp.slice(0, n);
  ctx.save(); if (dash) ctx.setLineDash(dash);
  glowStroke(() => { ctx.moveTo(...part[0]); for (const p of part) ctx.lineTo(...p); }, color, width, glow, alpha);
  ctx.restore();
  const tip = part[part.length - 1], prev = part[Math.max(0, part.length - 3)];
  if (head && k > .02) {
    const ang = Math.atan2(tip[1] - prev[1], tip[0] - prev[0]);
    ctx.save(); ctx.globalAlpha = alpha; ctx.translate(...tip); ctx.rotate(ang); ctx.fillStyle = color; ctx.shadowColor = color; ctx.shadowBlur = glow;
    ctx.beginPath(); ctx.moveTo(10, 0); ctx.lineTo(-16, -11); ctx.lineTo(-10, 0); ctx.lineTo(-16, 11); ctx.closePath(); ctx.fill(); ctx.restore();
  }
  return { mid: sp[Math.floor(sp.length / 2)], tip };
}
// خط متقطع بين نقطتين على الشاشة
function lineScreen(a, b, color, w = 2, dash = [6, 8], alpha = 1) {
  ctx.save(); ctx.setLineDash(dash); ctx.globalAlpha = alpha; ctx.strokeStyle = color; ctx.lineWidth = w;
  ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b); ctx.stroke(); ctx.restore();
}

// أيقونة سفينة من فوق (طول L بكسل، اتجاه ang)
function ship(x, y, L, ang, { fill = '#d8dee9', stroke = '#0b1220', dmg = 0, alpha = 1, glow = null } = {}) {
  ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); ctx.rotate(ang + dmg * 0.12);
  const w = L * 0.2;
  if (glow) { ctx.shadowColor = glow; ctx.shadowBlur = 20; }
  ctx.fillStyle = dmg > 0 ? mix(fill, '#2a2a2a', dmg * .75) : fill; ctx.strokeStyle = stroke; ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(L / 2, 0); ctx.quadraticCurveTo(L * .3, -w / 2, L * .1, -w / 2); ctx.lineTo(-L / 2, -w / 2 * .9);
  ctx.lineTo(-L / 2, w / 2 * .9); ctx.lineTo(L * .1, w / 2); ctx.quadraticCurveTo(L * .3, w / 2, L / 2, 0); ctx.closePath();
  ctx.fill(); ctx.stroke(); ctx.shadowBlur = 0;
  ctx.fillStyle = dmg > 0 ? mix('#8792a2', '#1a1a1a', dmg) : '#8792a2';
  ctx.fillRect(-L * .28, -w * .28, L * .32, w * .56);
  ctx.fillStyle = '#5b6575'; ctx.fillRect(L * .1, -w * .15, L * .12, w * .3); ctx.fillRect(-L * .42, -w * .18, L * .1, w * .36);
  ctx.restore();
}
// مسيّرة بحرية (زورق صغير مسنّن)
function usv(x, y, L, ang, alpha = 1) {
  ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); ctx.rotate(ang);
  ctx.shadowColor = '#ff3030'; ctx.shadowBlur = 16;
  ctx.fillStyle = '#1b1f27'; ctx.strokeStyle = '#ff4848'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(L / 2, 0); ctx.lineTo(-L / 2, -L * .17); ctx.lineTo(-L * .42, 0); ctx.lineTo(-L / 2, L * .17); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#ff4848'; ctx.beginPath(); ctx.arc(L * .1, 0, L * .06, 0, 7); ctx.fill();
  ctx.restore();
}
// أثر أبيض ورا جسم ماشي (نقاط بالشاشة)
function wake(pts, alpha = 1, w = 10) {
  if (pts.length < 2) return;
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 1; i < pts.length; i++) {
    const f = i / pts.length;
    ctx.strokeStyle = `rgba(255,255,255,${alpha * f * .75})`; ctx.lineWidth = w * (0.3 + f * .9);
    ctx.beginPath(); ctx.moveTo(...pts[i - 1]); ctx.lineTo(...pts[i]); ctx.stroke();
  }
  ctx.restore();
}
// علامة استهداف (أقواس بتلف وبتقفل)
function reticle(x, y, r, t, lock, color = '#ff3b3b') {
  ctx.save(); ctx.translate(x, y); ctx.rotate(t * 1.2 * (1 - lock));
  const rr = r * (1.6 - .6 * lock);
  ctx.strokeStyle = color; ctx.lineWidth = 3; ctx.shadowColor = color; ctx.shadowBlur = 10;
  for (let i = 0; i < 4; i++) { ctx.rotate(Math.PI / 2); ctx.beginPath(); ctx.moveTo(rr, -rr * .45); ctx.lineTo(rr, -rr); ctx.lineTo(rr * .45, -rr); ctx.stroke(); }
  ctx.restore();
}
// انفجار كامل: كرة نار + حلقة صدمة + شظايا + دخان (dt = الوقت من لحظة الضربة)
function explosion(x, y, dt, scale = 1, seed = 7) {
  if (dt < 0) return;
  const r = rng(seed);
  // دخان (بيكمل لحد آخر المشهد)
  ctx.save();
  for (let i = 0; i < 46; i++) {
    const birth = r() * 1.6, life = 5 + r() * 6, a0 = r() * Math.PI * 2, drift = 18 + r() * 40, sz = 26 + r() * 46;
    const k = (dt - birth) / life; if (k <= 0) { r(); r(); continue; }
    const kk = Math.min(k, 1);
    const px = x + Math.cos(a0) * drift * E.out(kk) * scale + kk * 55 * scale * (r() * .6 + .7);
    const py = y + Math.sin(a0) * drift * .6 * E.out(kk) * scale - kk * 120 * scale * (r() * .5 + .6);
    const rad = (sz + kk * 90) * scale, op = (k < 1 ? (1 - kk) : 0.0) * .55 + (k >= 1 ? 0 : 0);
    const g = ctx.createRadialGradient(px, py, 0, px, py, rad);
    const shade = dt - birth < 1.2 ? 40 : 70 + i % 3 * 12;
    g.addColorStop(0, `rgba(${shade},${shade},${shade + 4},${op})`); g.addColorStop(1, `rgba(${shade},${shade},${shade},0)`);
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(px, py, rad, 0, 7); ctx.fill();
  }
  ctx.restore();
  // كرة النار
  if (dt < 1.4) {
    const k = dt / 1.4, R = (40 + 140 * E.outExpo(Math.min(1, dt / .35))) * scale;
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const g = ctx.createRadialGradient(x, y, 0, x, y, R);
    g.addColorStop(0, `rgba(255,250,220,${1 - k})`); g.addColorStop(.25, `rgba(255,190,70,${(1 - k) * .95})`);
    g.addColorStop(.6, `rgba(255,80,20,${(1 - k) * .7})`); g.addColorStop(1, 'rgba(120,20,0,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.fill(); ctx.restore();
  }
  // حلقة الصدمة الحمرا
  if (dt < 1.6) {
    const k = E.out(dt / 1.6);
    ctx.save(); ctx.strokeStyle = `rgba(255,50,40,${1 - dt / 1.6})`; ctx.lineWidth = 10 * (1 - k) + 2; ctx.shadowColor = '#ff2020'; ctx.shadowBlur = 25;
    ctx.beginPath(); ctx.arc(x, y, (30 + 420 * k) * scale, 0, 7); ctx.stroke();
    ctx.strokeStyle = `rgba(255,255,255,${(1 - dt / 1.6) * .6})`; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(x, y, (20 + 300 * k) * scale, 0, 7); ctx.stroke(); ctx.restore();
  }
  // شظايا وشرار
  if (dt < 2.6) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const r2 = rng(seed + 99);
    for (let i = 0; i < 70; i++) {
      const ang = r2() * Math.PI * 2, sp = (180 + r2() * 520) * scale, life = .6 + r2() * 1.8, g = 260 * scale;
      const k = dt / life; if (k >= 1) continue;
      const tt = dt;
      const px = x + Math.cos(ang) * sp * tt, py = y + Math.sin(ang) * sp * tt * .75 + .5 * g * tt * tt * .4;
      const vx = Math.cos(ang) * sp, vy = Math.sin(ang) * sp * .75 + g * tt * .4;
      const len = .035;
      ctx.strokeStyle = i % 4 === 0 ? `rgba(200,200,200,${1 - k})` : `rgba(255,${150 + (i % 5) * 20},60,${1 - k})`;
      ctx.lineWidth = i % 4 === 0 ? 3 : 2;
      ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px - vx * len, py - vy * len); ctx.stroke();
    }
    ctx.restore();
  }
  // رذاذ مايه أبيض بعد الضربة (رشّات حوالين المكان)
  if (dt > .2 && dt < 3) {
    const r3 = rng(seed + 5);
    ctx.save();
    for (let i = 0; i < 14; i++) {
      const a = r3() * Math.PI * 2, d = (40 + r3() * 120) * scale, t0 = .3 + r3() * 1.6, k = (dt - t0) / .7;
      if (k <= 0 || k >= 1) continue;
      ctx.strokeStyle = `rgba(255,255,255,${(1 - k) * .8})`; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(x + Math.cos(a) * d, y + Math.sin(a) * d * .6, 4 + k * 22 * scale, 0, 7); ctx.stroke();
    }
    ctx.restore();
  }
}
// نار صغيرة مستمرة فوق السفينة بعد الضربة
function fire(x, y, t, scale = 1, alpha = 1) {
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = alpha;
  for (let i = 0; i < 6; i++) {
    const f = .6 + .4 * Math.abs(noise1(t * 6 + i * 3.1, 11 + i));
    const R = (14 + i * 3) * scale * f;
    const g = ctx.createRadialGradient(x + (i - 3) * 5 * scale, y - i * 2 * scale, 0, x + (i - 3) * 5 * scale, y - i * 2 * scale, R);
    g.addColorStop(0, 'rgba(255,230,150,.9)'); g.addColorStop(.5, 'rgba(255,120,30,.5)'); g.addColorStop(1, 'rgba(255,40,0,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x + (i - 3) * 5 * scale, y - i * 2 * scale, R, 0, 7); ctx.fill();
  }
  ctx.restore();
}
function mix(a, b, k) {
  const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
  const c = s => [(s >> 16) & 255, (s >> 8) & 255, s & 255];
  const [r1, g1, b1] = c(pa), [r2, g2, b2] = c(pb);
  return `rgb(${lerp(r1, r2, k) | 0},${lerp(g1, g2, k) | 0},${lerp(b1, b2, k) | 0})`;
}

// ---------- كروت وعناوين جاهزة ----------
const SAFE = { x0: 100, x1: 1820, y0: 200, y1: 860 };
const IMGS = {};
// صورة شخصية من library/portraits بالاسم (jpg/png/webp) — لو مش موجودة بيرجع null والكارت بيحط صورة رمادية
// الرخص من library/portraits/credits.txt — أي صورة مش ملكية عامة بيظهر اسم مصوّرها تحت لوحده وقت ظهور الكارت
let CREDITS = null;
async function loadCredits() {
  if (CREDITS) return CREDITS; CREDITS = {};
  try {
    const txt = await (await fetch('/news/library/portraits/credits.txt')).text();
    for (const b of txt.split(/\n\s*\n/)) {
      const f = b.match(/^\s*\d+\)\s*(.+?)\.(jpg|png|webp|jpeg)/m); if (!f) continue;
      const lic = (b.match(/الرخصة:\s*([^\[\n]+)/) || [])[1], by = (b.match(/المصوّر\/المصدر:\s*(.+)/) || [])[1];
      CREDITS[f[1].trim()] = { lic: (lic || '').trim(), by: (by || '').trim() };
    }
  } catch (e) {}
  return CREDITS;
}
async function loadPortrait(name) {
  const cr = (await loadCredits())[name];
  for (const ext of ['jpg', 'png', 'webp', 'jpeg']) {
    const u = `/news/library/portraits/${name}.${ext}`;
    const r = await fetch(u, { method: 'HEAD' }).catch(() => null);
    if (r && r.ok) { const im = await loadImg(u); if (im && cr && !/public domain/i.test(cr.lic)) im._credit = `Photo: ${cr.by}, ${cr.lic}`; return im; }
  }
  return null;
}
function loadImg(url) { return new Promise(res => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = url; }); }
function silhouette(c, cx, cy, r) {
  const g = c.createRadialGradient(cx, cy - r * .3, 0, cx, cy, r); g.addColorStop(0, '#4a5568'); g.addColorStop(1, '#1a202c');
  c.fillStyle = g; c.beginPath(); c.arc(cx, cy, r, 0, 7); c.fill();
  c.save(); c.beginPath(); c.arc(cx, cy, r, 0, 7); c.clip(); c.fillStyle = 'rgba(203,213,225,.75)';
  c.beginPath(); c.arc(cx, cy - r * .22, r * .34, 0, 7); c.fill();
  c.beginPath(); c.ellipse(cx, cy + r * .72, r * .62, r * .5, 0, 0, 7); c.fill(); c.restore();
}
// كارت شخصية بصورة دايرية واسم ودور وشارة
function card(c, { name, role = '', tag = '', img = null, acc = '#e8c35a' }, x, y, { ax = .5, ay = .5, s = 1, o = 1 } = {}) {
  const R = 64, pad = 16;
  const tWn = tw(c, 900, 40, name), tWr = role ? tw(c, 600, 24, role) : 0, tWt = tag ? tw(c, 800, 26, tag) + 28 : 0;
  const textW = Math.max(tWn, tWr, tWt), w = pad + R * 2 + 20 + textW + 26, h = R * 2 + pad * 2;
  // المحرك بيمنع الكارت يطلع برّه المساحة الآمنة مهما كان المكان المطلوب
  x = clamp(x, SAFE.x0 + w * ax * s, SAFE.x1 - w * (1 - ax) * s); y = clamp(y, SAFE.y0 + h * ay * s, SAFE.y1 - h * (1 - ay) * s);
  withXf(c, x, y, { s, o }, c => {
    const x0 = -w * ax, y0 = -h * ay;
    c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 40; c.shadowOffsetY = 12;
    const g = c.createLinearGradient(x0, y0, x0 + w, y0 + h); g.addColorStop(0, 'rgba(14,22,36,.94)'); g.addColorStop(1, 'rgba(6,10,18,.9)');
    rrect(c, x0, y0, w, h, 18); c.fillStyle = g; c.fill(); c.shadowColor = 'transparent';
    c.lineWidth = 1.5; c.strokeStyle = 'rgba(255,255,255,.18)'; c.stroke();
    // الصورة على اليمين (RTL)
    const cx = x0 + w - pad - R, cy = y0 + h / 2;
    c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.arc(cx, cy, R + 6, 0, 7); c.fill();
    if (img) { c.save(); c.beginPath(); c.arc(cx, cy, R, 0, 7); c.clip(); const sc = Math.max(2 * R / img.width, 2 * R / img.height); const dh = img.height * sc, dw = img.width * sc, oy = dh > dw ? (dh * 0.5 - R) * 0.55 : 0; c.drawImage(img, cx - dw / 2, cy - dh / 2 + oy, dw, dh); c.restore(); }
    else silhouette(c, cx, cy, R);
    c.lineWidth = 4; c.strokeStyle = acc; c.beginPath(); c.arc(cx, cy, R, 0, 7); c.stroke();
    const xr = cx - R - 20;
    let ty = y0 + (tag ? 54 : (role ? 66 : 84));
    rtext(c, name, xr, ty, 900, 40, '#fff');
    if (role) { ty += 34; rtext(c, role, xr, ty, 600, 24, '#b9c3d3'); }
    if (tag) { ty += 14; rrect(c, xr - tWt, ty, tWt, 38, 8); c.fillStyle = acc; c.fill(); rtext(c, tag, xr - 14, ty + 28, 800, 26, '#111'); }
  });
  return { w, h };
}
// كارت شخصية بيدخل (زووم + نزول) وبيخرج، ومعاه خط لمكانه على الخريطة
function portrait(id, { x, y, t, tin, tout = 1e9, name, role = '', tag = '', img = null, acc = '#e8c35a', ax = .5, ay = .5, anchor = null }) {
  if (t < tin || t > tout + .5) return null;
  const kin = E.outBack(seg(t, tin, tin + .55)), kout = E.in(seg(t, tout, tout + .45));
  const s = lerp(.6, 1, kin) * lerp(1, .85, kout), o = seg(t, tin, tin + .3) * (1 - kout);
  if (anchor) {
    const [ax2, ay2] = anchor;
    ctx.save(); ctx.globalAlpha = o; ctx.strokeStyle = acc; ctx.lineWidth = 2.5; ctx.setLineDash([2, 7]); ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(ax2, ay2); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = acc; ctx.beginPath(); ctx.arc(ax2, ay2, 6, 0, 7); ctx.fill(); ctx.restore();
  }
  if (img && img._credit && o > 0.05) CREDS_NOW.add(img._credit);
  return card(uctx, { name, role, tag, img, acc }, x, y + (1 - kin) * 30, { ax, ay, s, o });
}
// اسم مكان بشارة فوق نقطة
function label(id, ll, text, t, tin, tout = 1e9, { dy = -46, color = '#fff', dot = true, px = 30 } = {}) {
  if (t < tin || t > tout + .4) return;
  const [x, y] = P(ll); const o = seg(t, tin, tin + .35) * (1 - seg(t, tout, tout + .4));
  if (dot) { ctx.save(); ctx.globalAlpha = o; ctx.fillStyle = '#fff'; ctx.shadowColor = '#000'; ctx.shadowBlur = 8; ctx.beginPath(); ctx.arc(x, y, 5, 0, 7); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x, y - 6); ctx.lineTo(x, y + dy + 4); ctx.stroke(); ctx.restore(); }
  chip(uctx, text, x, y + dy, { ax: .5, ay: dy < 0 ? 1 : 0, o, color, px, s: lerp(.8, 1, E.out(seg(t, tin, tin + .35))) });
}
// ختم بيتخبط
function stamp(id, x, y, text, t, tin, tout = 1e9, rot = -8) {
  if (t < tin || t > tout + .4) return;
  const k = seg(t, tin, tin + .22), o = Math.min(1, k * 3) * (1 - seg(t, tout, tout + .4));
  const s = lerp(2.4, 1, E.in(k)) + (k >= 1 ? Math.max(0, .06 - (t - tin - .22) * .3) : 0);
  const c = uctx, w = tw(c, 900, 64, text) + 60, h = 100;
  withXf(c, x, y, { s, o, r: rot }, c => {
    rrect(c, -w / 2, -h / 2, w, h, 14); c.fillStyle = 'rgba(20,0,0,.4)'; c.fill();
    c.shadowColor = 'rgba(255,40,40,.6)'; c.shadowBlur = 24; c.lineWidth = 7; c.strokeStyle = '#ff3b3b'; c.stroke();
    rtext(c, text, w / 2 - 30, 22, 900, 64, '#ff3b3b');
  });
}
// شريط الخبر السفلي (خبر/تحليل)
let LOWERS = [], CREDS_NOW = new Set();
function lower(id, kind, text, t, tin, tout) { if (t >= tin && t <= tout + .5) LOWERS.push([id, kind, text, t, tin, tout]); }
// شريط واحد بس: لو اتنين متداخلين، الأحدث يكسب واللي قبله يختفي فوراً
function flushLowers() {
  if (LOWERS.length) { LOWERS.sort((a, b) => b[4] - a[4]); drawLower(...LOWERS[0]); }
  LOWERS = [];
}
function drawLower(id, kind, text, t, tin, tout) {
  const kin = E.out(seg(t, tin, tin + .5)), kout = E.in(seg(t, tout, tout + .4));
  const c = hctx, h = 96, wTag = tw(c, 900, 34, kind) + 52;
  let fpx = 42; while (fpx > 28 && tw(c, 800, fpx, text) > 1450) fpx -= 2;
  const wTxt = tw(c, 800, fpx, text) + 68, w = wTag + wTxt;
  const xr = W - 90, yb = H - 80, x0 = xr - w;
  c.save(); c.globalAlpha = 1 - kout;
  c.beginPath(); c.rect(xr - w * kin, yb - h - 20, w * kin + 2, h + 40); c.clip();
  c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 30; c.shadowOffsetY = 10;
  c.fillStyle = '#f4f6fa'; c.fillRect(x0, yb - h, wTxt, h);
  c.fillStyle = kind === 'تحليل' ? '#1f6feb' : '#c8102e'; c.fillRect(xr - wTag, yb - h, wTag, h); c.shadowColor = 'transparent';
  rtext(c, kind, xr - 26, yb - 34, 900, 34, '#fff');
  rtext(c, text, xr - wTag - 34, yb - 30, 800, fpx, '#0b1220');
  c.restore();
}
function section(t, title, sub) {
  const o = seg(t, .2, .7), c = hctx; c.save(); c.globalAlpha = o;
  c.shadowColor = 'rgba(0,0,0,.85)'; c.shadowBlur = 18; c.shadowOffsetY = 4;
  c.fillStyle = '#c8102e'; c.fillRect(W - 90, 78, 10, 58);
  rtext(c, title, W - 104, 122, 900, 46, '#fff'); if (sub) rtext(c, sub, W - 104, 162, 600, 26, '#cfd6e4'); c.restore();
}
function bug(t, text) {
  const o = seg(t, .2, .7), c = hctx, w = tw(c, 700, 24, text) + 32;
  c.save(); c.globalAlpha = o; rrect(c, 80, 64, w, 44, 8); c.fillStyle = 'rgba(5,9,16,.62)'; c.fill(); c.strokeStyle = 'rgba(255,255,255,.15)'; c.lineWidth = 1; c.stroke();
  rtext(c, text, 80 + w - 16, 94, 700, 24, '#e6ebf3'); c.restore();
}
function credit(t, text, tin, tout) { if (t < tin || t > tout) return; if (seg(t, tin, tin + .3) * (1 - seg(t, tout - .3, tout)) > 0.01) CREDS_NOW.add(text); } // FIX 2026-12-09 (D4): route manual credits through the CREDS_NOW stack (frame() draws them at H-32-16*i) instead of a fixed y - manual + portrait credits no longer overlap when two cards are on screen
function attribution() { const c = hctx; font(c, 400, 13); c.fillStyle = 'rgba(255,255,255,.55)'; c.textAlign = 'left'; c.fillText(S2_ATTR, 24, H - 14); }
let VIGN = null;
function vignette() {
  if (!VIGN) { VIGN = document.createElement('canvas'); VIGN.width = W; VIGN.height = H; const c = VIGN.getContext('2d');
    const g = c.createRadialGradient(W / 2, H / 2, H * .45, W / 2, H / 2, W * .62); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.55)'); c.fillStyle = g; c.fillRect(0, 0, W, H); }
  return VIGN;
}

const tileList = sc => sc._inViewTiles ? sc._inViewTiles.getAllTiles() : Object.values(sc._tiles || {});
// كل البلاطات اللي محتاجينها خلصت (اتحمّلت أو فشلت)
function tilesSettled() {
  const sc = map.style && (map.style.tileManagers || map.style.sourceCaches || {}).s2; if (!sc) return true;
  for (const tl of tileList(sc)) { const st = tl.state; if (st === 'loading' || st === 'reloading') return false; }
  return true;
}
// ---------- كادر واحد ----------
window.frame = async function (t) {
  const S = window.SCENE;
  const cam = S.camera(t);
  map.jumpTo({ center: cam.c, zoom: cam.z, pitch: cam.p || 0, bearing: cam.b || 0 });
  for (const c of [ctx, uctx, hctx]) c.clearRect(0, 0, W, H);
  LOWERS = []; CREDS_NOW = new Set();
  window.POST = S.draw(t) || {};
  flushLowers();
  { let i = 0; const c = hctx; font(c, 400, 13); c.fillStyle = 'rgba(255,255,255,.6)'; c.textAlign = 'left';
    for (const cr of CREDS_NOW) { c.fillText(cr, 24, H - 32 - 16 * i); i++; } }
  const t0 = performance.now();
  let renders = 0;
  const sc = (map.style.tileManagers || map.style.sourceCaches || {}).s2;
  const loadedKeys = () => new Set(tileList(sc).filter(x => x.state === 'loaded' || x.state === 'errored').map(x => x.tileID.key));
  while (true) {
    const pre = loadedKeys();
    map.triggerRepaint();
    await Promise.race([map.once('render'), new Promise(r => setTimeout(r, 1500))]);
    renders++;
    const tl = tileList(sc);
    const done = tl.every(x => (x.state === 'loaded' || x.state === 'errored') && pre.has(x.tileID.key)) && !map.isMoving();
    if (done) break;
    if (performance.now() - t0 > 15000) { window.SLOW = (window.SLOW || 0) + 1; break; }
    await new Promise(r => setTimeout(r, 10));
  }
  window.TIMING = { ms: Math.round(performance.now() - t0), renders };
  return true;
};
// لستة البلاطات اللي الكادر ده محتاجها (للتحميل المسبق)
window.collect = async function (t) {
  const cam = window.SCENE.camera(t);
  map.jumpTo({ center: cam.c, zoom: cam.z, pitch: cam.p || 0, bearing: cam.b || 0 });
  map.triggerRepaint(); await Promise.race([map.once('render'), new Promise(r => setTimeout(r, 1500))]);
  const sc = (map.style.tileManagers || map.style.sourceCaches).s2, out = [];
  for (const tl of tileList(sc)) { const c = tl.tileID.canonical; out.push(`${c.z}/${c.y}/${c.x}`); }
  return out;
};
// تجميع الطبقات في صورة واحدة (بدل سكرين شوت المتصفح)
window.grab = function (q = 0.93) {
  const post = window.POST || {}, o = OUT.getContext('2d');
  o.save(); o.fillStyle = '#000'; o.fillRect(0, 0, W, H);
  if (post.shake) { o.translate(W / 2 + post.shake[0], H / 2 + post.shake[1]); o.scale(1.02, 1.02); o.translate(-W / 2, -H / 2); }
  const g = post.gray || 0;
  o.filter = (g > 0.001 || (post.bright && post.bright !== 1)) ? `grayscale(${g}) contrast(${1 + g * .15}) brightness(${post.bright || 1})` : 'none';
  o.drawImage(document.getElementById('space'), 0, 0);
  o.drawImage(map.getCanvas(), 0, 0, W, H);
  o.drawImage(document.getElementById('fx'), 0, 0);
  o.drawImage(document.getElementById('ui'), 0, 0);
  o.restore();
  o.drawImage(vignette(), 0, 0);
  o.drawImage(document.getElementById('hud'), 0, 0);
  if (post.flash) { o.fillStyle = `rgba(255,255,255,${post.flash})`; o.fillRect(0, 0, W, H); }
  return OUT.toDataURL('image/jpeg', q).slice(23);
};
// صورة مصغرة 32×18 (رمادي) من آخر كادر متجمع — لكشف الكادرات المخطوفة في render.cjs
window.thumb = function () {
  const c = window._th || (window._th = Object.assign(document.createElement('canvas'), { width: 32, height: 18 })), x = c.getContext('2d', { willReadFrequently: true });
  window.grab(0.5); x.drawImage(OUT, 0, 0, 32, 18); const d = x.getImageData(0, 0, 32, 18).data, o = [];
  for (let i = 0; i < d.length; i += 4) o.push((d[i] + d[i + 1] + d[i + 2]) / 3 | 0); return o;
};
window.ready = (async () => { await document.fonts.load('900 40px Cairo', 'عربي'); await document.fonts.load('700 30px Cairo', 'عربي'); await document.fonts.load('400 20px Cairo', 'abc'); await initMap(); return true; })();

// ---------- واجهة موديول الوحدات العسكرية (news/engine/units/units.js) ----------
// الموديول بياخد نفس الأدوات دي بدل ما يكررها. كلها دوال أو getters؛ مفيش أي حالة بتتراكم بين الكادرات.
if (!window.ENGINE) {
  window.ENGINE = {
    W, H, P, screenOf, visible, pxPerMeter, gcPoints, gcDist, camPath,
    clamp, lerp, seg, E, rng, noise1, mix, toAr,
    loadImg, chip, rtext, withXf, glowStroke, explosion, fire,
    get ctx() { return ctx; },
    get uctx() { return uctx; },
    get hctx() { return hctx; },
    get map() { return map; },
  };
}

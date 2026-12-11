// وحدات عسكرية رمزية على خريطة الأخبار — طابع Command & Conquer: Generals (من فوق).
// كل كادر بيتحسب من الوقت t بس: مفيش Math.random، مفيش حالة بتتراكم بين الكادرات،
// والصور بتتحمّل مرة واحدة وبتبقى ثابتة (زي ملفات الخط). الطبقة الافتراضية fx (بتتهز مع الضربة).
// الاستخدام من مشهد:
//   await UNITS.load();
//   UNITS.path('jet', [[32,28],[44,15]], 0.4, 5.2, { t });
//   UNITS.goldBars([34.5,25.2], 1.0, { t });
//   UNITS.note(t, 0, 6);
(function () {
  'use strict';

  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, k) => a + (b - a) * k;
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const easeInOut = k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
  const easeOut = k => 1 - Math.pow(1 - k, 3);
  const easeOutBack = k => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2); };
  const wrapPi = a => { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; };

  const BASE = '/news/library/units/';
  const FILES = ['jet', 'heli', 'heli-rotor', 'drone', 'quad', 'tank', 'turret', 'truck', 'soldier', 'gold', 'gold-gd', 'gold-stack'];
  const IMG = Object.create(null);
  let loading = null;

  // مقياس واقعي مشترك لكل وحدات الأرض (نفس بكسل/متر)، زي Generals:
  // دبابة 10م، شاحنة 7م، جندي ~1م. البكسل/متر عند zoomScale=1.
  const GROUND_PXM = 8.2; // كبرت (طلب صاحب المشروع): الدبابة والمدرعات أكبر
  // الهوا ليه مقياسه المستقل، بس نسبة الطيارة للهلي واقعية (19:17).
  const AIR_PXM = 4.36;
  // المجند مكبّر 2.4× زي لعبة جنرالز (المشاة في اللعبة نفسها مكبّرين عشان يبانوا)،
  // بس فاضل أصغر بكتير من الدبابة: جسم المجند حوالي ربع طول الدبابة.
  const GROUND_M = { tank: 10, turret: 10, truck: 7, soldier: 2.4, soldiers: 2.4, squad: 2.4 };
  const AIR_M = { jet: 19, fighter: 19, heli: 17, helicopter: 17 };

  function G() { return window.ENGINE || {}; }

  // تحميل أصول الوحدات (مرة واحدة، من غير أي كريديت إضافي)
  function load() {
    if (loading) return loading;
    loading = Promise.all(FILES.map(name => new Promise(res => {
      const im = new Image();
      im.onload = () => { IMG[name] = im; res(true); };
      im.onerror = () => { res(false); };
      im.src = BASE + name + '.png';
    }))).then(() => Object.keys(IMG).length > 0);
    return loading;
  }

  function ctxOf(opts) {
    const g = G();
    if (opts.layer === 'ui') return g.uctx;
    if (opts.layer === 'hud') return g.hctx;
    return g.ctx;
  }

  // ------ هندسة المسار: عينات دائرية عظمى، أطوال بالبكسل، اتجاه ناعم ------
  function fallbackGc(a, b, n) {
    const out = [];
    for (let i = 0; i <= n; i++) { const f = i / n; out.push([lerp(a[0], b[0], f), lerp(a[1], b[1], f)]); }
    return out;
  }
  function buildPath(pts, n = 20) {
    const g = G(), P = g.P, gc = g.gcPoints || fallbackGc, out = [], geo = [];
    if (!pts || !pts.length) return { pts: out, geo, cum: [0], len: 1 };
    if (pts.length === 1) { geo.push(pts[0]); out.push(P(pts[0])); return { pts: out, geo, cum: [0], len: 1 }; }
    for (let s = 0; s < pts.length - 1; s++) {
      const part = gc(pts[s], pts[s + 1], n);
      const last = s < pts.length - 2 ? part.length - 1 : part.length;
      for (let i = 0; i < last; i++) { geo.push(part[i]); out.push(P(part[i])); }
    }
    const cum = [0];
    for (let i = 1; i < out.length; i++) cum.push(cum[i - 1] + Math.hypot(out[i][0] - out[i - 1][0], out[i][1] - out[i - 1][1]));
    return { pts: out, geo, cum, len: cum[cum.length - 1] || 1 };
  }
  function atLine(L, d, arr) {
    const cum = L.cum, pts = arr || L.pts; if (!pts.length) return [0, 0];
    d = clamp(d, 0, L.len);
    let lo = 0, hi = cum.length - 1;
    while (lo < hi - 1) { const mid = (lo + hi) >> 1; if (cum[mid] <= d) lo = mid; else hi = mid; }
    const d0 = cum[lo], d1 = cum[hi], k = d1 > d0 ? (d - d0) / (d1 - d0) : 0;
    const a = pts[lo], b = pts[hi];
    return [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
  }
  function atGeo(L, d) { return atLine(L, d, L.geo); }
  // متوسط اتجاهات على أكتر من نافذة: الدوران بيبقى ناعم ومحسوب من t فقط
  function headingAt(L, f) {
    const d = clamp(f, 0, 1) * L.len;
    let sx = 0, sy = 0;
    for (const w of [9, 20, 42]) {
      const a = atLine(L, d - w), b = atLine(L, d + w);
      const dx = b[0] - a[0], dy = b[1] - a[1], m = Math.hypot(dx, dy) || 1;
      sx += dx / m * (w === 20 ? 2 : 1); sy += dy / m * (w === 20 ? 2 : 1);
    }
    return Math.atan2(sy, sx);
  }
  // التقدم مع وقفة/تحويم اختيارية (hover: {t, dur})
  function progress(t, t0, t1, opts) {
    const ease = opts.ease || easeInOut;
    const h = opts.hover;
    if (!h || h.t == null) return ease(seg(t, t0, t1));
    const hs = h.t, he = h.t + (h.dur == null ? 1.8 : h.dur);
    if (t < hs) return ease(seg(t, t0, t1));
    const fh = ease(seg(hs, t0, t1));
    if (t <= he) return fh;
    return fh + (1 - fh) * ease(seg(t, he, t1));
  }


  // ------ land/water check (ground units must not cross water) ------
  let _landGeo = null, _landLoading = null;
  function loadLand() {
    if (_landGeo) return Promise.resolve(_landGeo);
    if (_landLoading) return _landLoading;
    const url = (location && location.origin ? location.origin : '') + '/news/engine/vendor/countries-50m.json';
    _landLoading = fetch(url).then(r => r.json()).then(topo => {
      const polys = [];
      const obj = topo.objects && (topo.objects.countries || topo.objects.land);
      if (!obj) { _landGeo = polys; return polys; }
      const geoms = obj.type === 'GeometryCollection' ? obj.geometries : [obj];
      const arcs = (topo.arcs || []).map(arc => {
        let x = 0, y = 0; const out = [];
        const sx = topo.transform ? topo.transform.scale[0] : 1;
        const sy = topo.transform ? topo.transform.scale[1] : 1;
        const tx = topo.transform ? topo.transform.translate[0] : 0;
        const ty = topo.transform ? topo.transform.translate[1] : 0;
        for (const p of arc) { x += p[0]; y += p[1]; out.push([x * sx + tx, y * sy + ty]); }
        return out;
      });
      function ringFromArcIdx(indices) {
        let ring = [];
        for (const ai of (Array.isArray(indices) ? indices : [indices])) {
          const a = ai >= 0 ? arcs[ai] : arcs[~ai].slice().reverse();
          const seg = ring.length ? a.slice(1) : a;
          for (const pt of seg) ring.push(pt);
        }
        return ring;
      }
      function collectGeom(g) {
        if (!g) return;
        if (g.type === 'Polygon') polys.push(g.arcs.map(ringFromArcIdx));
        else if (g.type === 'MultiPolygon') g.arcs.forEach(poly => polys.push(poly.map(ringFromArcIdx)));
        else if (g.type === 'GeometryCollection') (g.geometries||[]).forEach(collectGeom);
      }
      geoms.forEach(collectGeom);
      _landGeo = polys;
      return polys;
    }).catch(() => { _landGeo = []; return _landGeo; });
    return _landLoading;
  }
  function pointInRing(lon, lat, ring) {
    let inside = false;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const xi = ring[i][0], yi = ring[i][1], xj = ring[j][0], yj = ring[j][1];
      const intersect = ((yi > lat) !== (yj > lat)) && (lon < (xj - xi) * (lat - yi) / ((yj - yi) || 1e-12) + xi);
      if (intersect) inside = !inside;
    }
    return inside;
  }
  function pointOnLand(lon, lat) {
    if (!_landGeo || !_landGeo.length) return null;
    for (const poly of _landGeo) {
      if (!poly.length) continue;
      if (!pointInRing(lon, lat, poly[0])) continue;
      let inHole = false;
      for (let h = 1; h < poly.length; h++) { if (pointInRing(lon, lat, poly[h])) { inHole = true; break; } }
      if (!inHole) return true;
    }
    return false;
  }
  function warnIfWater(pts, label) {
    if (!_landGeo) { loadLand().then(() => warnIfWater(pts, label)); return; }
    if (!_landGeo.length) return;
    for (const p of (pts||[])) {
      const on = pointOnLand(p[0], p[1]);
      if (on === false) console.warn('[UNITS] ground path over water:', label || '', 'at', p[0].toFixed(3)+','+p[1].toFixed(3));
    }
  }
  // ------ رسم ------
  // مقياس الوحدات مربوط بالزووم: عند z 5.5 (منظر إقليمي) = 1.0،
  // وبيكبر ~1.6× عند z 7.5 (تقريب المدينة/المنطقة اللي بتحصل فيها المواجهات).
  function zoomScale() {
    const g = G(), z = (g.map && g.map.getZoom) ? g.map.getZoom() : 5;
    return clamp(Math.pow(1.265, z - 5.5), 0.5, 2.2);
  }
  function shadow(c, x, y, ang, size, alt, s, alpha) {
    const rx = size * 0.30, ry = size * 0.13;
    c.save(); c.globalAlpha = alpha * 0.42;
    c.translate(x + 6 * s, y + alt * s); c.rotate(ang); c.scale(1, ry / rx);
    const g = c.createRadialGradient(0, 0, 0, 0, 0, rx * 1.25);
    g.addColorStop(0, 'rgba(0,0,0,.62)'); g.addColorStop(.55, 'rgba(0,0,0,.30)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = g; c.beginPath(); c.arc(0, 0, rx * 1.25, 0, Math.PI * 2); c.fill(); c.restore();
  }
  // نسخة مصبوغة من الصورة (لون عسكري رمادي فاتح): بتحافظ على بعض الظل الأصلي
  const TINT_CACHE = Object.create(null);
  function tintedImage(name, color) {
    const key = name + '|' + color;
    if (TINT_CACHE[key]) return TINT_CACHE[key];
    const im = IMG[name]; if (!im || !im.width) return null;
    const cv = document.createElement('canvas');
    cv.width = im.width; cv.height = im.height;
    const x = cv.getContext('2d');
    x.drawImage(im, 0, 0);
    x.globalCompositeOperation = 'source-atop';
    x.fillStyle = color; x.globalAlpha = 0.55;
    x.fillRect(0, 0, cv.width, cv.height);
    TINT_CACHE[key] = cv;
    return cv;
  }
  // fx: { tint, outline, outlineColor, outlineBlur, outlineAlpha }
  function sprite(c, name, x, y, ang, size, alpha, fx) {
    fx = fx || {};
    const im = IMG[name];
    c.save(); c.globalAlpha = alpha;
    c.translate(x, y); c.rotate(ang);
    if (im) {
      const src = fx.tint ? (tintedImage(name, fx.tint) || im) : im;
      if (fx.outline) {
        // هالة/حد خارجي فاتح (1–2 px) علشان الوحدة تبان على أي خلفية
        c.save();
        c.globalAlpha = alpha * (fx.outlineAlpha == null ? 0.9 : fx.outlineAlpha);
        c.shadowColor = fx.outlineColor || 'rgba(228,236,244,.95)';
        c.shadowBlur = fx.outlineBlur == null ? 2.2 : fx.outlineBlur;
        c.drawImage(src, -size / 2, -size / 2, size, size);
        c.drawImage(src, -size / 2, -size / 2, size, size);
        c.restore();
      }
      c.drawImage(src, -size / 2, -size / 2, size, size);
    } else { c.fillStyle = 'rgba(96,128,96,.85)'; c.beginPath(); c.arc(0, 0, size * .2, 0, 7); c.fill(); }
    c.restore();
  }
  function goldSprite(c, name, x, y, size, rot) {
    const im = IMG[name]; if (!im) return false;
    c.save(); c.translate(x, y); c.rotate(rot * Math.PI / 180);
    c.shadowColor = 'rgba(255,214,110,.45)'; c.shadowBlur = size * .05;
    c.drawImage(im, -size / 2, -size / 2, size, size);
    c.restore(); return true;
  }
  function orbitCircle(c, center, rKm, opts, alpha) {
    const lat = center[1], kx = rKm / (111.32 * Math.max(.15, Math.cos(lat * Math.PI / 180))), ky = rKm / 111.32;
    c.save(); c.globalAlpha = alpha * .30; c.strokeStyle = opts.circleColor || '#8fd6ff';
    c.setLineDash([7, 10]); c.lineWidth = 2;
    c.beginPath();
    for (let i = 0; i <= 64; i++) {
      const a = i / 64 * Math.PI * 2, p = G().P([center[0] + kx * Math.cos(a), center[1] + ky * Math.sin(a)]);
      if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]);
    }
    c.stroke(); c.restore();
  }
  function dust(c, L, f, x, y, ang, s, alpha, t, n) {
    if (!L || f <= 0.012 || f >= 0.995) return;
    c.save();
    for (let i = 0; i < n; i++) {
      const back = 0.012 + i * 0.011;
      const ff = clamp(f - back, 0, 1);
      const p = atLine(L, ff * L.len);
      const [px, py] = [p[0], p[1]];
      const wig = Math.sin(t * 5.5 + i * 2.1) * 3 * s;
      const rr = (7 + i * 5 + (1 - seg(f, 0, 1)) * 4) * s;
      const g = c.createRadialGradient(px + wig, py + 3 * s, 0, px + wig, py + 3 * s, rr);
      g.addColorStop(0, `rgba(199,180,137,${0.22 * alpha})`); g.addColorStop(1, 'rgba(199,180,137,0)');
      c.fillStyle = g; c.beginPath(); c.arc(px + wig, py + 3 * s, rr, 0, 7); c.fill();
    }
    c.restore();
  }

  function drawJet(c, x, y, ang, s, opts, o) {
    const t = opts.t, phase = opts.phase || 0, size = AIR_M.jet * AIR_PXM * s;
    const alt = 26, by = y - alt * .42 * s;
    // ذيل الدخان (كونترايل) — من نفس المسار، مش من حالة سابقة
    if (o.L && o.f > 0.015) {
      let prev = null;
      for (let i = 0; i <= 12; i++) {
        const ff = clamp(o.f - 0.095 + 0.095 * (i / 12), 0, 1);
        const p = atLine(o.L, ff * o.L.len);
        if (prev) {
          c.save(); c.globalAlpha = o.alpha * 0.62 * (i / 12) * (i / 12);
          c.strokeStyle = 'rgba(240,246,255,1)'; c.lineWidth = (1 + 3 * (i / 12)) * s;
          c.shadowColor = 'rgba(210,232,255,.9)'; c.shadowBlur = 9 * s;
          c.beginPath(); c.moveTo(prev[0], prev[1]); c.lineTo(p[0], p[1]); c.stroke(); c.restore();
        }
        prev = p;
      }
    }
    shadow(c, x, y, ang, size, alt, s, o.alpha);
    // ميل خفيف في اللفات
    const bank = clamp(wrapPi(headingAt(o.L, clamp(o.f + 0.035, 0, 1)) - ang) * 3.4, -.24, .24);
    // لهب المحرك
    c.save(); c.translate(x, by); c.rotate(ang); c.globalCompositeOperation = 'lighter';
    c.globalAlpha = o.alpha * (0.5 + 0.22 * Math.sin(t * 27 + phase));
    for (const yy of [-size * .055, size * .055]) {
      const fl = size * (0.10 + 0.035 * Math.sin(t * 23 + phase + yy));
      const g = c.createRadialGradient(-size * .45, yy, 0, -size * .45, yy, fl);
      g.addColorStop(0, 'rgba(255,244,200,.95)'); g.addColorStop(.35, 'rgba(255,150,55,.72)'); g.addColorStop(1, 'rgba(255,60,0,0)');
      c.fillStyle = g; c.beginPath(); c.arc(-size * .45, yy, fl, 0, 7); c.fill();
    }
    c.restore();
    sprite(c, 'jet', x, by, ang + bank, size, o.alpha, o.fx);
  }

  function drawHeli(c, x, y, ang, s, opts, o) {
    const t = opts.t, phase = opts.phase || 0, size = AIR_M.heli * AIR_PXM * s;
    const h = opts.hover;
    const hovering = h && h.t != null && t >= h.t && t <= h.t + (h.dur == null ? 1.8 : h.dur);
    const bob = Math.sin(t * 2.4 + phase) * 2.2 * s + (hovering ? Math.sin(t * 3.4 + phase) * 3.2 * s : 0);
    const by = y - bob;
    shadow(c, x, y, ang, size, 19, s, o.alpha);
    sprite(c, 'heli', x, by, ang, size, o.alpha, o.fx);
    // المروحة الرئيسية: صورة منفصلة بتلف باستمرار
    const rot = ang + (t * Math.PI * 2 * (opts.rotorRev || 5.2)) + phase;
    c.save(); c.globalAlpha = o.alpha * .52;
    const disc = c.createRadialGradient(x, by, 0, x, by, size * .73);
    disc.addColorStop(0, 'rgba(210,215,220,.04)'); disc.addColorStop(.72, 'rgba(210,215,220,.13)'); disc.addColorStop(1, 'rgba(210,215,220,0)');
    c.fillStyle = disc; c.beginPath(); c.arc(x, by, size * .73, 0, 7); c.fill();
    c.restore();
    sprite(c, 'heli-rotor', x, by, rot, size * 1.48, o.alpha * .62, o.fx);
    // مروحة الذيل الصغيرة
    c.save(); c.translate(x, by); c.rotate(ang); c.globalAlpha = o.alpha * .45; c.fillStyle = '#20261f';
    c.beginPath(); c.ellipse(-size * .46, 0, size * .015, size * .075, t * 30, 0, 7); c.fill(); c.restore();
  }

  function prop(c, x, y, ang, size, t, phase, alpha) {
    c.save(); c.translate(x, y); c.rotate(ang + t * 28 + phase); c.globalAlpha = alpha;
    c.fillStyle = 'rgba(40,44,40,.85)'; c.strokeStyle = 'rgba(210,220,210,.5)'; c.lineWidth = 2;
    for (let i = 0; i < 3; i++) { c.rotate(Math.PI * 2 / 3); c.beginPath(); c.ellipse(size * .09, 0, size * .09, size * .013, 0, 0, 7); c.fill(); c.stroke(); }
    c.restore();
  }

  function drawDrone(c, x, y, ang, s, opts, o) {
    const t = opts.t, phase = opts.phase || 0, size = 50 * s, by = y - 10 * .4 * s;
    shadow(c, x, y, ang, size, 18, s, o.alpha);
    prop(c, x + Math.cos(ang) * (-size * .34), by + Math.sin(ang) * (-size * .34), ang, size, t, phase, o.alpha * .55);
    sprite(c, 'drone', x, by, ang, size, o.alpha, o.fx);
  }

  function drawQuad(c, x, y, ang, s, opts, o) {
    const t = opts.t, phase = opts.phase || 0, size = 46 * s, by = y - 8 * .35 * s;
    shadow(c, x, y, ang, size, 14, s, o.alpha);
    sprite(c, 'quad', x, by, ang, size, o.alpha, o.fx);
    for (const [dx, dy] of [[.242, .242], [.242, -.242], [-.242, .242], [-.242, -.242]]) {
      const lx = dx * size, ly = dy * size;
      const wx = x + Math.cos(ang) * lx - Math.sin(ang) * ly;
      const wy = by + Math.sin(ang) * lx + Math.cos(ang) * ly;
      c.save(); c.translate(wx, wy); c.rotate(t * 52 + phase + (dx + dy) * 5); c.globalAlpha = o.alpha * .40;
      c.fillStyle = 'rgba(230,238,245,.32)'; c.beginPath(); c.arc(0, 0, size * .075, 0, 7); c.fill();
      c.strokeStyle = 'rgba(30,34,30,.7)'; c.lineWidth = 2.2;
      for (let b = 0; b < 2; b++) { c.rotate(Math.PI); c.beginPath(); c.moveTo(-size * .075, 0); c.lineTo(size * .075, 0); c.stroke(); }
      c.restore();
    }
  }

  function drawTank(c, x, y, ang, s, opts, o) {
    const t = opts.t, size = GROUND_M.tank * GROUND_PXM * s;
    dust(c, o.L, o.f, x, y, ang, s, o.alpha, t, 3);
    shadow(c, x, y, ang, size, 4, s, o.alpha);
    sprite(c, 'tank', x, y, ang, size, o.alpha, o.fx);
    let ta = ang;
    if (opts.aimAt) { const a = G().P(opts.aimAt); ta = Math.atan2(a[1] - y, a[0] - x); }
    else if (typeof opts.turret === 'number') ta = ang + opts.turret * Math.PI / 180;
    sprite(c, 'turret', x, y, ta, size, o.alpha, o.fx);
    if (opts.fireAt != null) {
      const dt = t - opts.fireAt;
      if (dt >= 0 && dt < .10) {
        c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = o.alpha * (1 - dt / .10);
        const tip = [x + Math.cos(ta) * size * .5, y + Math.sin(ta) * size * .5];
        const g = c.createRadialGradient(tip[0], tip[1], 0, tip[0], tip[1], 14 * s);
        g.addColorStop(0, 'rgba(255,250,210,.95)'); g.addColorStop(.4, 'rgba(255,180,60,.7)'); g.addColorStop(1, 'rgba(255,80,0,0)');
        c.fillStyle = g; c.beginPath(); c.arc(tip[0], tip[1], 14 * s, 0, 7); c.fill(); c.restore();
      }
    }
  }

  function drawTruck(c, x, y, ang, s, opts, o) {
    const t = opts.t, size = GROUND_M.truck * GROUND_PXM * s;
    dust(c, o.L, o.f, x, y, ang, s, o.alpha, t, 2);
    shadow(c, x, y, ang, size, 4, s, o.alpha);
    sprite(c, 'truck', x, y, ang, size, o.alpha, o.fx);
  }

  // علامة الفصيل: حلقة خفيفة حوالين المجموعة + شيفرون صغير فوقها
  function squadMarker(c, cx, cy, r, alpha, t, phase) {
    c.save();
    c.globalAlpha = alpha * 0.45;
    c.strokeStyle = 'rgba(255,224,130,.7)';
    c.lineWidth = 1.5; c.setLineDash([4, 6]);
    c.lineDashOffset = -((t * 12 + (phase || 0) * 6) % 10);
    c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.stroke();
    c.setLineDash([]);
    const cyv = cy - r - 7, bobY = Math.sin(t * 3.2 + (phase || 0)) * 1.5;
    c.globalAlpha = alpha * 0.9;
    c.strokeStyle = 'rgba(255,214,90,.95)';
    c.lineWidth = 2; c.lineJoin = 'round'; c.lineCap = 'round';
    c.shadowColor = 'rgba(255,200,70,.8)'; c.shadowBlur = 5;
    c.beginPath();
    c.moveTo(cx - 5, cyv - 4 + bobY);
    c.lineTo(cx, cyv + 2 + bobY);
    c.lineTo(cx + 5, cyv - 4 + bobY);
    c.stroke();
    c.restore();
  }

  function drawSquad(c, x, y, ang, s, opts, o) {
    const t = opts.t, phase = opts.phase || 0;
    const pxm = GROUND_PXM * s;               // بكسل لكل متر
    const size = GROUND_M.soldier * pxm;      // حجم الجندي الواحد (صغير حسب النسب الحقيقية)
    // تشكيل وتد (wedge) بالمتر: زعيم قدام والفصيل وراه
    const form = opts.formation || [
      [0, 0], [-1.6, 1.1], [-1.6, -1.1], [-3.1, 2.0], [-3.1, 0], [-3.1, -2.0], [-4.7, 1.1], [-4.7, -1.1],
    ];
    const count = clamp(opts.count || form.length, 1, form.length) | 0;
    const pts = [];
    let sx = 0, sy = 0;
    for (let i = 0; i < count; i++) {
      const [fx, fy] = form[i];
      const lx = fx * pxm, ly = fy * pxm;
      const wx = x + Math.cos(ang) * lx - Math.sin(ang) * ly;
      const wy = y + Math.sin(ang) * lx + Math.cos(ang) * ly;
      pts.push([wx, wy, i]);
      sx += wx; sy += wy;
    }
    if (!pts.length) return;
    sx /= pts.length; sy /= pts.length;
    let maxR = size * 0.5;
    for (const [wx, wy] of pts) maxR = Math.max(maxR, Math.hypot(wx - sx, wy - sy) + size * 0.6);
    squadMarker(c, sx, sy, maxR, o.alpha, t, phase);
    for (const [wx, wy, i] of pts) {
      const bob = Math.sin(t * 6.5 + phase + i * 1.7) * (size * 0.12);
      shadow(c, wx, wy + size * 0.12, ang, size * 2.0, 0.5, s * 0.5, o.alpha * .55);
      sprite(c, 'soldier', wx, wy + bob, ang + (i % 2 ? .05 : -.05), size, o.alpha, o.fx);
    }
  }

  // ------ الواجهة الأساسية: unit يسير على مسار ------
  function path(unit, pts, t0, t1, opts) {
    opts = opts || {};
    const t = opts.t;
    if (typeof t !== 'number' || !G().P || !pts || !pts.length) return null;
    if (t < t0) return null;
    const fade = opts.fade == null ? .55 : opts.fade;
    if (t > t1 + fade) return null;
    let alpha = t > t1 ? 1 - seg(t, t1, t1 + fade) : 1;
    alpha *= Math.min(1, seg(t, t0, t0 + .22));
    const key = String(unit || 'jet').toLowerCase();
    const isAir = /jet|fighter|heli|helicopter|drone|shahed|quad|quadcopter/.test(key);
    const s = zoomScale() * (opts.scale == null ? 1 : opts.scale);
    // هوا: صبغة رمادية عسكرية فاتحة افتراضية + حد فاتح رفيع. أرض: الحد متاح بـ opts.outline
    const isSoldier = /soldier|squad/.test(key);
    const fx = {
      tint: opts.tint || ((key === 'jet' || key === 'fighter') ? '#aab2a2' : null),
      outline: opts.outline !== false,
      outlineColor: opts.outlineColor || (isSoldier ? 'rgba(26,32,18,.92)' : 'rgba(228,236,244,.95)'),
      outlineBlur: opts.outlineBlur != null ? opts.outlineBlur : (isAir ? 2.4 : (isSoldier ? 1.1 : 1.6)),
      outlineAlpha: isAir ? 0.95 : (isSoldier ? 0.8 : 0.7),
    };
    if (!isAir && opts.checkLand !== false) warnIfWater(pts, key);
    const c = ctxOf(opts);
    const L = buildPath(pts);
    let f = 0, pos = null, ang = 0;

    if ((key === 'drone' || key === 'quad') && opts.loiter) {
      const lo = opts.loiter, loDur = lo.dur == null ? Math.min(1.7, (t1 - t0) * .45) : lo.dur;
      const loEnd = t0 + loDur;
      if (t <= loEnd) {
        const k = seg(t, t0, loEnd), center = lo.center || pts[0];
        const rKm = lo.rKm == null ? 20 : lo.rKm, turns = lo.turns == null ? 1 : lo.turns, dir = lo.dir || 1;
        const a = (lo.startAngle || 0) + k * Math.PI * 2 * turns * dir;
        const ky = rKm / 111.32, kx = rKm / (111.32 * Math.max(.15, Math.cos(center[1] * Math.PI / 180)));
        pos = [center[0] + kx * Math.cos(a), center[1] + ky * Math.sin(a)];
        const a2 = a + .03 * dir;
        const p2 = [center[0] + kx * Math.cos(a2), center[1] + ky * Math.sin(a2)];
        const q1 = G().P(pos), q2 = G().P(p2);
        ang = Math.atan2(q2[1] - q1[1], q2[0] - q1[0]);
        if (lo.showCircle !== false) orbitCircle(c, center, rKm, opts, alpha);
      } else {
        f = easeOut(seg(t, loEnd, t1));
        pos = atGeo(L, f * L.len); ang = headingAt(L, f);
      }
      if (!pos) return null;
    } else {
      f = progress(t, t0, t1, opts);
      pos = atGeo(L, f * L.len);
      ang = headingAt(L, f);
    }

    const q = G().P(pos), x = q[0], y = q[1];
    const o = { f, L, alpha, pos, fx };
    c.save(); c.globalAlpha = alpha;
    if (key === 'jet' || key === 'fighter') drawJet(c, x, y, ang, s, opts, o);
    else if (key === 'heli' || key === 'helicopter') drawHeli(c, x, y, ang, s, opts, o);
    else if (key === 'drone' || key === 'shahed') drawDrone(c, x, y, ang, s, opts, o);
    else if (key === 'quad' || key === 'quadcopter') drawQuad(c, x, y, ang, s, opts, o);
    else if (key === 'tank') drawTank(c, x, y, ang, s, opts, o);
    else if (key === 'truck') drawTruck(c, x, y, ang, s, opts, o);
    else if (key === 'soldier' || key === 'soldiers' || key === 'squad') drawSquad(c, x, y, ang, s, opts, o);
    c.restore();
    return { x, y, ang, s, alpha, pos, f };
  }

  // ------ الذهب: كارت مقرّب (inset) فيه سبيكة 3D بالنسب الحقيقية + دبوس على الخريطة ------
  // ملاحظة: السبيكة الحقيقية مستحيل تبان على مقياس الخريطة، فبنعرضها في كارت مقرّب.
  // ingot/nugget بقوا احتياطي كانفس بس (لو سبايت الـ 3D لسه ما اتولدش).
  function ingot(c, cx, cy, w, rot, dark) {
    const h = w * .36, top = h * .64;
    const inset = w * .085;
    c.save(); c.translate(cx, cy); c.rotate(rot * Math.PI / 180);

    // contact shadow
    c.save(); c.globalAlpha = .28;
    const sh = c.createRadialGradient(0, h * .72, 0, 0, h * .72, w * .72);
    sh.addColorStop(0, 'rgba(0,0,0,.55)'); sh.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = sh; c.beginPath(); c.ellipse(0, h * .72, w * .62, h * .28, 0, 0, Math.PI * 2); c.fill();
    c.restore();

    // front face
    c.beginPath();
    c.moveTo(-w / 2, w * .06); c.lineTo(w / 2, w * .06); c.lineTo(w / 2 - w * .05, w * .06 + h);
    c.lineTo(-w / 2 + w * .05, w * .06 + h); c.closePath();
    const gf = c.createLinearGradient(0, w * .06, 0, w * .06 + h);
    gf.addColorStop(0, dark ? '#c98a1c' : '#e3ad2e');
    gf.addColorStop(.35, dark ? '#a66c10' : '#c48714');
    gf.addColorStop(.7, dark ? '#7a4d08' : '#9a620c');
    gf.addColorStop(1, dark ? '#5a3604' : '#724706');
    c.fillStyle = gf; c.fill();
    c.strokeStyle = 'rgba(55,34,2,.8)'; c.lineWidth = Math.max(1, w * .016); c.stroke();

    // side bevel (right)
    c.beginPath();
    c.moveTo(w / 2, w * .06); c.lineTo(w / 2 - inset, w * .06 - top);
    c.lineTo(w / 2 - inset - w * .03, w * .06 - top + h * .08);
    c.lineTo(w / 2 - w * .05, w * .06 + h); c.closePath();
    const gs = c.createLinearGradient(w/2, 0, w/2 - w*.12, 0);
    gs.addColorStop(0, dark ? '#8a5a0d' : '#b27612'); gs.addColorStop(1, dark ? '#6a4208' : '#8c580a');
    c.fillStyle = gs; c.fill();

    // top face
    c.beginPath();
    c.moveTo(-w / 2, w * .06); c.lineTo(-w / 2 + inset, w * .06 - top);
    c.lineTo(w / 2 - inset, w * .06 - top); c.lineTo(w / 2, w * .06); c.closePath();
    const gt = c.createLinearGradient(-w * .55, -top, w * .55, w * .08);
    gt.addColorStop(0, dark ? '#f5d56a' : '#fff3a8');
    gt.addColorStop(.18, dark ? '#f0c84a' : '#ffe06a');
    gt.addColorStop(.42, dark ? '#d89f1f' : '#f0bf30');
    gt.addColorStop(.58, dark ? '#f2cf56' : '#ffe27a');
    gt.addColorStop(.78, dark ? '#c88912' : '#d99a18');
    gt.addColorStop(1, dark ? '#a86d0d' : '#c48510');
    c.fillStyle = gt; c.fill();
    c.strokeStyle = 'rgba(92,58,4,.7)'; c.lineWidth = Math.max(1, w * .014); c.stroke();

    // inner top bevel line
    c.strokeStyle = 'rgba(255,248,200,.55)'; c.lineWidth = Math.max(.8, w * .01);
    c.beginPath();
    c.moveTo(-w / 2 + inset * 1.35, w * .06 - top * .82);
    c.lineTo(w / 2 - inset * 1.35, w * .06 - top * .82);
    c.stroke();

    // specular highlight band
    c.save();
    c.beginPath();
    c.moveTo(-w / 2, w * .06); c.lineTo(-w / 2 + inset, w * .06 - top);
    c.lineTo(w / 2 - inset, w * .06 - top); c.lineTo(w / 2, w * .06); c.closePath();
    c.clip();
    const hl = c.createLinearGradient(-w * .2, -top, w * .1, 0);
    hl.addColorStop(0, 'rgba(255,255,240,0)');
    hl.addColorStop(.35, 'rgba(255,255,235,0)');
    hl.addColorStop(.48, 'rgba(255,255,245,.55)');
    hl.addColorStop(.55, 'rgba(255,255,245,.18)');
    hl.addColorStop(1, 'rgba(255,255,240,0)');
    c.fillStyle = hl; c.fillRect(-w, -top - 20, w * 2, top + 40);
    c.restore();

    // front face reflection stripe
    const fr = c.createLinearGradient(-w*.3, w*.06, w*.2, w*.06+h);
    fr.addColorStop(0,'rgba(255,245,190,0)'); fr.addColorStop(.45,'rgba(255,245,190,.16)'); fr.addColorStop(.55,'rgba(255,245,190,.04)'); fr.addColorStop(1,'rgba(255,245,190,0)');
    c.fillStyle = fr;
    c.beginPath();
    c.moveTo(-w * .1, w * .08); c.lineTo(w * .18, w * .08); c.lineTo(w * .14, w * .06 + h * .92); c.lineTo(-w * .14, w * .06 + h * .92); c.closePath();
    c.fill();

    // stamp 999.9
    if (w > 40) {
      c.save();
      c.fillStyle = 'rgba(92,58,8,.52)';
      c.font = '700 ' + Math.round(w * .13) + 'px Arial';
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText('999.9', 0, w * .06 - top * .38);
      c.strokeStyle = 'rgba(92,58,8,.28)'; c.lineWidth = Math.max(.7, w * .008);
      const tw = w * .42, th = w * .16;
      c.strokeRect(-tw/2, w * .06 - top * .38 - th/2, tw, th);
      c.restore();
    }
    c.restore();
  }
  function nugget(c, x, y, r, rot) {
    c.save(); c.translate(x, y); c.rotate(rot);
    c.beginPath();
    c.moveTo(-r, -r * .2); c.lineTo(-r * .45, -r * .8); c.lineTo(r * .35, -r * .95);
    c.lineTo(r, -r * .15); c.lineTo(r * .5, r * .75); c.lineTo(-r * .5, r * .8); c.closePath();
    const g = c.createLinearGradient(-r, -r, r, r);
    g.addColorStop(0, '#fff7c8'); g.addColorStop(.25, '#ffd95a'); g.addColorStop(.55, '#e6a818'); g.addColorStop(1, '#8a5a08');
    c.fillStyle = g; c.fill();
    c.strokeStyle = 'rgba(80,48,2,.6)'; c.lineWidth = Math.max(.8, r * .16); c.stroke();
    const hl = c.createRadialGradient(-r*.25, -r*.35, 0, -r*.25, -r*.35, r*.7);
    hl.addColorStop(0,'rgba(255,255,235,.85)'); hl.addColorStop(1,'rgba(255,255,235,0)');
    c.fillStyle = hl; c.beginPath(); c.ellipse(-r * .2, -r * .3, r * .42, r * .22, -.5, 0, Math.PI*2); c.fill();
    c.restore();
  }
  function roundRect(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }
  // دبوس الموقع على الخريطة (نقطة ذهب + حلقة نابضة)
  function goldPin(c, x, y, alpha, t) {
    c.save();
    c.globalAlpha = alpha;
    const g = c.createRadialGradient(x, y, 0, x, y, 16);
    g.addColorStop(0, 'rgba(255,214,90,.5)'); g.addColorStop(1, 'rgba(255,190,40,0)');
    c.fillStyle = g; c.beginPath(); c.arc(x, y, 16, 0, 7); c.fill();
    const ph = (t * 0.8) % 1;
    c.globalAlpha = alpha * (1 - ph) * 0.6;
    c.strokeStyle = 'rgba(255,214,90,.95)'; c.lineWidth = 1.4;
    c.beginPath(); c.arc(x, y, 5 + ph * 14, 0, 7); c.stroke();
    c.globalAlpha = alpha;
    c.fillStyle = '#ffd35a'; c.strokeStyle = 'rgba(70,46,4,.9)'; c.lineWidth = 1.2;
    c.beginPath(); c.arc(x, y, 3.4, 0, 7); c.fill(); c.stroke();
    c.restore();
  }
  // كارت مقرّب ~300x200 فيه السبيكة بالنسب الحقيقية + خلفية استوديو + لمعة + خط بيوصل للدبوس
  function drawGoldCard(c, px, py, alpha, intro, t, t0, opts) {
    const W = opts.cardW || 300, H = opts.cardH || 200;
    const cvsW = G().W || (c.canvas && c.canvas.width) || 1920;
    const cvsH = G().H || (c.canvas && c.canvas.height) || 1080;
    let x = px + 46, y = py - H - 44;
    if (x + W > cvsW - 16) x = px - W - 46;
    x = clamp(x, 16, cvsW - W - 16);
    y = clamp(y, 16, cvsH - H - 16);
    const k = 0.86 + 0.14 * intro, ccx = x + W / 2, ccy = y + H / 2;

    // خط رفيع من الدبوس لحد أقرب نقطة في الكارت
    const lx = clamp(px, x + 10, x + W - 10), ly = clamp(py, y + 10, y + H - 10);
    c.save();
    c.globalAlpha = alpha * Math.min(1, intro);
    c.strokeStyle = 'rgba(255,214,110,.55)'; c.lineWidth = 1.2; c.setLineDash([3, 4]);
    c.beginPath(); c.moveTo(px, py); c.lineTo(lx, ly); c.stroke();
    c.setLineDash([]);
    c.restore();

    c.save();
    c.globalAlpha = alpha * Math.min(1, intro);
    c.translate(ccx, ccy); c.scale(k, k); c.translate(-ccx, -ccy);

    // ظل الكارت
    c.save();
    c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 26; c.shadowOffsetY = 10;
    roundRect(c, x, y, W, H, 14); c.fillStyle = '#12151b'; c.fill();
    c.restore();

    roundRect(c, x, y, W, H, 14); c.save(); c.clip();
    const bg = c.createLinearGradient(x, y, x, y + H);
    bg.addColorStop(0, '#2c313b'); bg.addColorStop(.55, '#1d2129'); bg.addColorStop(1, '#12151b');
    c.fillStyle = bg; c.fillRect(x, y, W, H);
    const spot = c.createRadialGradient(ccx, y + H * .42, 0, ccx, y + H * .42, W * .6);
    spot.addColorStop(0, 'rgba(255,226,150,.20)'); spot.addColorStop(1, 'rgba(255,226,150,0)');
    c.fillStyle = spot; c.fillRect(x, y, W, H);

    // السبيكة: صورة الـ 3D مرة واحدة بحجم موحّد (مفيش أي شد/تمطيط)
    const name = opts.stack ? 'gold-stack' : (opts.goodDelivery ? 'gold-gd' : 'gold');
    const barSize = Math.min(W, H) - 34;
    let drew = false;
    if (IMG[name]) { goldSprite(c, name, ccx, ccy + 2, barSize, opts.rot || 0); drew = true; }
    else if (name !== 'gold' && IMG['gold']) { goldSprite(c, 'gold', ccx, ccy + 2, barSize, opts.rot || 0); drew = true; }
    if (!drew) {
      ingot(c, ccx, ccy + 6, barSize * 0.62, opts.rot || 0, false);
      if (opts.stack) { ingot(c, ccx - barSize * .15, ccy + 6 + barSize * .13, barSize * 0.46, -3, true); ingot(c, ccx + barSize * .15, ccy + 6 + barSize * .13, barSize * 0.46, 3, true); }
    }

    // لمعة بتعدّي على الكارت (محسوبة من t)
    if (opts.shine !== false) {
      const cyc = opts.shineEvery || 2.7, ph = ((t - t0) / cyc) % 1;
      if (ph >= 0 && ph < .42) {
        const kk = ph / .42, xx = lerp(x - W * .3, x + W * 1.3, kk), op = Math.sin(Math.PI * kk) * .5;
        c.save();
        c.globalCompositeOperation = 'lighter';
        c.translate(xx, 0); c.rotate(-.4);
        const g = c.createLinearGradient(-22, 0, 22, 0);
        g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.5, `rgba(255,252,224,${op})`); g.addColorStop(1, 'rgba(255,255,255,0)');
        c.fillStyle = g; c.fillRect(-22, y - 40, 44, H + 80);
        c.restore();
      }
    }
    c.restore(); // نهاية القص

    // برواز ذهبي رفيع
    roundRect(c, x + .5, y + .5, W - 1, H - 1, 14);
    c.strokeStyle = 'rgba(255,211,90,.9)'; c.lineWidth = 2; c.stroke();
    roundRect(c, x + 4.5, y + 4.5, W - 9, H - 9, 11);
    c.strokeStyle = 'rgba(255,211,90,.22)'; c.lineWidth = 1; c.stroke();
    c.restore();
  }
  // API: goldBars([lng,lat], t0, { t, stack, card }) — الافتراضي كارت مقرّب.
  // opts.loose === true بيضيف سبائك على الأرض جنب الدبوس (مش افتراضي).
  function goldBars(at, t0, opts) {
    opts = opts || {};
    const t = opts.t;
    if (typeof t !== 'number' || !G().P || !at) return null;
    if (t < t0) return null;
    const fade = opts.fade == null ? .6 : opts.fade;
    let alpha = 1;
    if (opts.tout != null && t > opts.tout) alpha = 1 - seg(t, opts.tout, opts.tout + fade);
    if (alpha <= 0.01) return null;
    const c = ctxOf(opts), p = G().P(at);
    const px = p[0], py = p[1];
    const appear = Math.min(1, seg(t, t0, t0 + .18));
    const intro = easeOutBack(seg(t, t0, t0 + .7));

    goldPin(c, px, py, alpha * appear, t);

    if (opts.loose === true) {
      const s = zoomScale() * (opts.scale || 1);
      c.save(); c.globalAlpha = alpha * appear; c.translate(px, py);
      for (const [dx, dy, sz, rt] of [[-26, 14, 34, 10], [24, 18, 32, -14], [-4, -12, 30, 4]]) {
        goldSprite(c, 'gold', dx * s, dy * s, sz * s, rt);
      }
      c.restore();
    }

    if (opts.card !== false) drawGoldCard(c, px, py, alpha, intro, t, t0, opts);
    return { x: px, y: py, s: zoomScale() };
  }

  // ----- انفجار عند الهدف (بيعيد استخدام explosion بتاع المحرك) -----
  function impact(at, t, hitAt, opts) {
    opts = opts || {};
    const dt = t - hitAt;
    if (dt < 0 || dt > (opts.life || 7)) return null;
    const g = G(); if (!g.explosion) return null;
    const p = g.P(at);
    g.explosion(p[0], p[1], dt, opts.scale || 1, opts.seed || 7);
    return { x: p[0], y: p[1], dt };
  }

  // ----- شارة ثابتة صغيرة: الوحدات رسم توضيحي -----
  function note(t, tin, tout, text) {
    tin = tin == null ? 0 : tin; tout = tout == null ? 1e9 : tout;
    if (t < tin - .01 || t > tout + .01) return;
    const g = G(); if (!g.chip) return;
    const o = seg(t, tin, tin + .35) * (1 - seg(t, tout, tout + .35));
    if (o <= .01) return;
    g.chip(g.uctx, text || 'رسم توضيحي', 150, 152, {
      ax: 0, ay: .5, o, px: 22, color: '#ffd76a',
      bg: 'rgba(24,18,6,.74)', border: 'rgba(255,215,106,.35)',
    });
  }

  window.UNITS = {
    load, path, gold: goldBars, goldBars, impact, note,
    scale: zoomScale, files: FILES.slice(), loadLand, pointOnLand,
  };
})();

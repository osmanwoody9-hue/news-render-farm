// قواعد صاحب المشروع، مبنية جوه أدوات المحرك نفسها (١٧ ديسمبر ٢٠٢٦). الملف ده بيتحمّل بعد lib.js وقبل المشهد.
// الفكرة إن الطريقة الصح تبقى هي الطريقة الوحيدة المتاحة:
//   الكاميرا  → CAM(holds):  ثابتة تمامًا وقت الكلام، والانتقال أوت ← حركة ← إن من ١٫٥ لـ ٣ثواني
//   الضربات   → SCENE.strikes + drawStrikes(t, post): الوحدة والانفجار والوميض والاهتزاز والصوت في نفس الفريم
//   الكروت    → SCENE.cards + drawCards(t): في جنب الكادر بعيد عن المكان، كارت واحد في كل جنب، والقديم يخرج قبل الجديد
// ملحوظة: الأدوات بتستخدم دوال lib.js بأسماءها المباشرة (camPath, P, explosion, chip...) لأنها const/function عامة في نفس الصفحة.
// ممنوع على المشاهد تنادي camPath / explosion / chip / stamp مباشرة (الفاحص الآلي بيرفض). المسموح label() لأسماء الأماكن.
'use strict';
(function (G) {
  const W_ = 1920, H_ = 1080;
  const cl = (v, a, b) => Math.max(a, Math.min(b, v));
  const sg = (t, a, b) => cl((t - a) / (b - a), 0, 1);

  // ---------- ألوان الأطراف (ثابتة لكل الحلقات) ----------
  const SIDES = {
    israel: '#3b82f6', resistance: '#22c55e', hamas: '#22c55e', hezbollah: '#22c55e',
    houthi: '#8b1a1a', saudi: '#86efac', coalition: '#86efac', iran: '#f97316',
    saf: '#1e3a8a', sudan_army: '#1e3a8a', rsf: '#8b5a2b',
    us: '#cbd5e1', neutral: '#cbd5e1', un: '#7dd3fc', russia: '#a78bfa', ukraine: '#facc15',
  };
  const tint = side => { if (!side) throw new Error('لازم تحدد side للوحدة (اسم الطرف من SIDES)'); const c = SIDES[side] || (/^#/.test(side) ? side : null); if (!c) throw new Error('طرف مش معروف: ' + side); return c; };

  // ---------- الكاميرا ----------
  const merc = ll => [(ll[0] + 180) / 360, (1 - Math.log(Math.tan(Math.PI / 4 + ll[1] * Math.PI / 360)) / Math.PI) / 2];
  function fitZoom(a, b) {   // زوم بيخلّي المكانين جوه الكادر
    const m1 = merc(a), m2 = merc(b);
    const dx = Math.abs(m1[0] - m2[0]) * 512, dy = Math.abs(m1[1] - m2[1]) * 512;
    const z = Math.log2(Math.min(W_ * 0.6 / Math.max(dx, 1e-9), H_ * 0.6 / Math.max(dy, 1e-9)));
    return cl(z, 2.6, 13);
  }
  // holds: [{ at:[lng,lat], z, from, to, p?, b?, cut? }]. كل hold هو مكان الكاميرا فيه ثابتة من from لـ to.
  // الانتقال للـ hold اللي بعده بيخلص عند from بتاعه بالظبط، وبيبدأ قبلها بـ ١٫٥–٣ث.
  // cut:true معناها قطع فوري من غير طيران، ودي للافتتاحية بس، بموافقة صاحب المشروع.
  function CAM(holds) {
    if (!Array.isArray(holds) || !holds.length) throw new Error('CAM محتاجة قايمة holds');
    holds.forEach((h, i) => {
      if (!h.at || h.z == null || h.from == null || h.to == null) throw new Error(`hold رقم ${i + 1} ناقص at/z/from/to`);
      if (h.to <= h.from) throw new Error(`hold رقم ${i + 1}: to لازم يبقى أكبر من from`);
      if (i && h.from < holds[i - 1].to - 3.001 && !h.cut) throw new Error(`hold رقم ${i + 1} بيبدأ قبل ما اللي قبله يخلص بأكتر من ٣ث`);
    });
    const keys = [];
    const K = (t, h, extra) => Object.assign({ t, c: h.at, z: h.z, p: h.p || 0, b: h.b || 0 }, extra || {});
    keys.push(K(0, holds[0]));
    for (let i = 1; i < holds.length; i++) {
      const a = holds[i - 1], h = holds[i];
      if (h.cut) { keys.push(K(h.from, h, { hold: true })); continue; }
      const t1 = h.from, d = cl(t1 - a.to, 1.5, 3), t0 = t1 - d;
      const same = Math.hypot(a.at[0] - h.at[0], a.at[1] - h.at[1]) < 1e-6;
      keys.push(K(t0, a));
      if (same) { keys.push(K(t1, h, { ease: E.inOut })); continue; }   // تقريب أو تبعيد على نفس المكان
      const zw = Math.min(a.z, h.z, fitZoom(a.at, h.at)) - 0.25;
      keys.push(Object.assign(K(t0 + d * 0.3, a), { z: zw, ease: E.inOut }));   // أوت فوق القديم
      keys.push(Object.assign(K(t0 + d * 0.7, h), { z: zw, ease: E.inOut }));   // حركة على زوم واسع
      keys.push(K(t1, h, { ease: E.inOut }));                                   // إن على الجديد
    }
    const last = holds[holds.length - 1];
    keys.push(K(Math.max(last.to, last.from + 0.01), last));
    const f = camPath(keys); f._rules = true; return f;
  }

  // ---------- أصوات الوحدات ----------
  // الملفات العسكرية في 2D/assets/sfx/.../sounds/military/. ولو ملف مش موجود، أداة الأصوات بتحط بداله من الموجود.
  const SFX = {
    move: { jet: 'military/jet-flyby.wav', heli: 'military/heli.wav', drone: 'military/drone-buzz.wav', missile: 'military/missile-launch.wav',
      'cruise-missile': 'military/cruise-missile.wav', artillery: 'military/artillery-fire.wav', tank: 'military/tank-tracks.wav',
      truck: 'military/truck.wav', ambulance: 'military/ambulance-siren.wav', speedboat: 'military/speedboat.wav', tanker: 'military/ship-horn.wav',
      'air-defense': 'military/intercept-launch.wav', soldier: 'military/footsteps.wav' },
    boom: 'booms-and-bass/boom-hit-strong.wav', impact: 'impacts/impact-heavy-hard.wav', intercept: 'military/intercept-blast.wav',
    fallback_move: 'whooshes/whoosh-slow-medium.wav', fallback_intercept: 'booms-and-bass/boom-hit-medium.wav',
  };

  // ---------- الضربات ----------
  // strike = { id, unit:'jet', side:'israel', from:[lng,lat], to:[lng,lat], at: ثانية الوصول (على الكلمة), fly: مدة الطيران (افتراضي ٢ث),
  //            boom: true|false (انفجار على الأرض), intercept: true (انفجار في الجو = اعتراض), size, scale, via:[[lng,lat],...] }
  function strikeOk(s, i) {
    for (const k of ['unit', 'side', 'from', 'to', 'at']) if (s[k] == null) throw new Error(`strike رقم ${i + 1} ناقص ${k}`);
    tint(s.side);
  }
  function drawStrikes(t, post, list) {
    list = list || (G.SCENE && G.SCENE.strikes) || [];
    list.forEach((s, i) => {
      strikeOk(s, i);
      const fly = s.fly == null ? 2 : s.fly, t0 = s.at - fly;
      const pts = [s.from].concat(s.via || [], [s.to]);
      UNITS.path(s.unit, pts, t0, s.at, { t, tint: tint(s.side), scale: s.scale == null ? 1 : s.scale, fade: s.boom === false && !s.intercept ? 0.55 : 0.12 });
      if (s.boom === false && !s.intercept) return;
      if (t >= s.at && t < s.at + 3) {
        const p = P(s.to);
        explosion(p[0], p[1], t - s.at, s.size == null ? (s.intercept ? 0.35 : 0.45) : s.size, 11 + i);
        if (t < s.at + 1 / 30) post.flash = Math.max(post.flash || 0, s.intercept ? 0.2 : 0.35);
        if (t < s.at + 0.35 && !s.intercept) { const k = 1 - sg(t, s.at, s.at + 0.35); post.shake = [5 * k * Math.sin(t * 90), 4 * k * Math.cos(t * 80)]; }
      }
    });
    return post;
  }
  // أصوات الضربات (cues) بتطلع من نفس البيانات، فمستحيل تتأخر عن الصورة. tools/sync_cues بيستخدمها.
  function strikeCues(list) {
    const out = [];
    (list || []).forEach(s => {
      const fly = s.fly == null ? 2 : s.fly;
      out.push({ at: +(s.at - fly).toFixed(3), file: SFX.move[s.unit] || SFX.fallback_move, vol: 0.35, auto: 'move:' + (s.id || s.unit), fallback: SFX.fallback_move });
      if (s.boom === false && !s.intercept) return;
      out.push({ at: +s.at.toFixed(3), file: s.intercept ? SFX.intercept : SFX.impact, vol: s.intercept ? 0.4 : 0.6, auto: 'hit:' + (s.id || s.unit), fallback: s.intercept ? SFX.fallback_intercept : SFX.impact });
      if (!s.intercept) out.push({ at: +s.at.toFixed(3), file: SFX.boom, vol: 0.45, auto: 'boom:' + (s.id || s.unit) });
    });
    return out;
  }

  // ---------- الكروت ----------
  // card = { id, text, side:'L'|'R', from, to, row:0|1|2, kind:'chip'|'stamp'|'portrait', color, img, name, role }
  // المكان بيتحسب لوحده: شمال x=450 أو يمين x=1470، والصفوف y=330/480/630. يعني دايمًا بعيد ٤٠٠+ بكسل عن نص الكادر.
  // في كل جنب كارت واحد بس، والكارت القديم بيخرج تلقائي قبل الجديد بـ ٠٫٢ث، حتى لو مكتوب له to أطول.
  const COLS = { L: 450, R: 1470 }, ROWS = [330, 480, 630];
  function cardWindows(list) {
    const out = list.map(c => Object.assign({}, c));
    out.forEach((c, i) => {
      if (!c.text && !c.name) throw new Error(`card رقم ${i + 1} مفيهوش text`);
      if (!COLS[c.side]) throw new Error(`card «${c.text || c.name}»: side لازم L أو R`);
      if (c.to <= c.from) throw new Error(`card «${c.text || c.name}»: to لازم أكبر من from`);
    });
    for (const side of ['L', 'R']) {
      const s = out.filter(c => c.side === side).sort((a, b) => a.from - b.from);
      for (let i = 0; i < s.length - 1; i++) s[i].to = Math.min(s[i].to, s[i + 1].from - 0.2 - 0.35);   // ٠٫٣٥ = مدة الخروج
    }
    return out;
  }
  function drawCards(t, list) {
    list = list || (G.SCENE && G.SCENE.cards) || [];
    const win = list._win || (list._win = cardWindows(list));
    for (const c of win) {
      if (t < c.from || t > c.to + 0.4) continue;
      const o = sg(t, c.from, c.from + 0.3) * (1 - sg(t, c.to, c.to + 0.35));
      if (o <= 0.001) continue;
      const x = COLS[c.side], y = ROWS[c.row || 0];
      if (c.kind === 'stamp') stamp(c.id || c.text, x, y, c.text, t, c.from, c.to, c.side === 'L' ? -5 : 5);
      else if (c.kind === 'portrait') {
        // img ممكن تبقى صورة أو دالة بترجّع صورة (بتتحمّل في init). لو مش صورة سليمة نرسم الكارت من غير صورة بدل ما الرندر يقع (درس ١٧ ديسمبر)
        let im = typeof c.img === 'function' ? c.img() : c.img;
        if (!(im && (im instanceof HTMLImageElement || im instanceof HTMLCanvasElement || (typeof ImageBitmap !== 'undefined' && im instanceof ImageBitmap)) && (im.width || im.naturalWidth))) im = null;
        portrait(c.id || c.name, { x, y, t, tin: c.from, tout: c.to, name: c.name, role: c.role || '', tag: c.tag || '', img: im, acc: c.color || '#e8c35a' });
      }
      else chip(uctx, c.text, x, y, { ax: .5, ay: .5, o, s: c.s || 0.9, color: c.color || '#fff', border: c.border || 'rgba(255,255,255,.4)' });
    }
  }

  Object.assign(G, { SIDES, CAM, drawStrikes, strikeCues, drawCards, cardWindows, RULES_SFX: SFX, RULES_VERSION: '2026-12-17' });
})(typeof window !== 'undefined' ? window : globalThis);

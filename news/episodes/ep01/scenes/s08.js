(() => {
const GAZA = [34.45, 31.5];
const RAFAH = [34.25, 31.29];
const SINAI_POINT = [33.8, 30.9];
const GAZA_INNER = [34.4, 31.45];
const CAIRO = [31.24, 30.04];
const DAMASCUS = [36.29, 33.51];
const S_COUNTER_START = 2.0;    // يظهر مبكراً مع بداية الخبر
const S_COUNTER_30 = 9.3;       // "30"
const S_COUNTER_60 = 10.18;     // "60"
const S_COUNTER_END = 11.0;     // ينتهي بعد "يوم"
const S_ARROW = 11.38;          // "تدريب"
const S_POLICE_ICON = 13.88;    // "قريب جداً"
const S_EGYPT_ROLE1 = 16.56;    // "يبقى"
const S_EGYPT_ROLE2 = 18.94;    // "مصر" (الثانية)
const S_PROMISES = 22.0;        // "لكن"
const S_TRANSITION = 25.46;     // "ومن"
const portraits = {};

const cam = camPath([
  { t: 0,     c: [33.0, 32.5], z: 4.2, p: 0,  b: 0 },
  { t: 3.5,   c: [34.0, 31.4], z: 7.8, p: 15, b: -3, ease: E.inOut },
  { t: 6.0,   c: [34.2, 31.38], z: 9.0, p: 22, b: -5, ease: E.out },
  { t: 11.0,  c: [34.25, 31.36], z: 9.5, p: 25, b: -6, ease: E.inOut },
  { t: 22.0,  c: [34.3, 31.38], z: 9.2, p: 24, b: -5, ease: E.lin },
  { t: 26.5,  c: [35.0, 32.0], z: 6.5, p: 18, b: -1, ease: E.inOut },
  { t: 28.6,  c: [36.0, 33.2], z: 4.8, p: 10, b: 0, ease: E.out },
]);

function drawCircularCounter(t) {
  const k = seg(t, S_COUNTER_START, S_COUNTER_END);
  if (k <= 0 || k >= 1) return;
  const cx = 960, cy = 200, r = 52; // FIX 2026-12-08 (D1): was (1450,560) — inside the Mladenov card's footprint, hidden t 2-11
  const val = 30 + 30 * E.inOut(k);
  const valAr = toAr(Math.round(val).toString());
  const pct = k;
  uctx.save();
  uctx.translate(cx, cy);
  // خلفية الدائرة
  uctx.beginPath();
  uctx.arc(0, 0, r, -Math.PI/2, Math.PI*1.5);
  uctx.strokeStyle = 'rgba(255,200,80,0.15)';
  uctx.lineWidth = 10;
  uctx.stroke();
  // القوس المتحرك
  uctx.beginPath();
  uctx.arc(0, 0, r, -Math.PI/2, -Math.PI/2 + Math.PI*2 * pct);
  uctx.strokeStyle = `rgba(255,200,80,${0.9})`;
  uctx.lineWidth = 10;
  uctx.lineCap = 'round';
  uctx.stroke();
  // نص العداد
  uctx.fillStyle = '#ffc850';
  uctx.font = 'bold 36px "Cairo", sans-serif';
  uctx.textAlign = 'center';
  uctx.textBaseline = 'middle';
  uctx.fillText(valAr, 0, 0);
  uctx.font = '20px "Cairo", sans-serif';
  uctx.fillStyle = 'rgba(255,200,80,0.8)';
  uctx.fillText('يوم', 0, 30);
  uctx.restore();
}

window.SCENE = {
  duration: 28.6,
  async init() {
    portraits.mladenov = await loadPortrait('نيكولاي-ملادينوف');
  },
  camera: cam,
  draw(t) {
    const post = {};

    // ---------- تمييز القطاع ----------
    if (t < 12) highlight(['Gaza Strip'], 0.18 * seg(t, 0.5, 1.5) * (1 - seg(t, 11, 12)), 0.9 * seg(t, 0.5, 1.5) * (1 - seg(t, 11, 12)), '#ff6b6b');
    else if (t > 12 && t < 25.5) highlight(['Gaza Strip'], 0.12 * (1 - seg(t, 24.5, 25.5)), 0.6 * (1 - seg(t, 24.5, 25.5)), '#ff6b6b');
    else highlight([], 0, 0);

    // ---------- نبضة على رفح/غزة ----------
    if (t > 3.0 && t < 25) {
      const a = seg(t, 3.0, 4.0) * (1 - seg(t, 24, 25));
      pulse(RAFAH, t, { r: 38, alpha: a * 0.5, rings: 2 });
      pulse(GAZA, t, { r: 28, alpha: a * 0.35, rings: 1 });
    }
    label('rafah', RAFAH, 'رفح', t, 4.0, 25, { dy: -36, color: '#ffd34d' });
    label('gaza', GAZA, 'غزة', t, 4.5, 25, { dy: -30, color: '#ffd34d' });

    // ---------- عداد دايري 30-60 يوم (فوق في نص الشاشة، بعيد عن الكارت) ----------
    drawCircularCounter(t);

    // ---------- بورتريه ملادينوف + كارت مجلس السلام (y=600 في المنطقة الآمنة) ----------
    if (t > 1.5 && t < 14.5) {
      const [mx, my] = P(RAFAH);
      portrait('mladenov', {
        x: 1600, y: 600, t,
        tin: 1.5, tout: 14.5,
        name: 'نيكولاي ملادينوف',
        role: 'رئيس مجلس السلام',
        tag: ' لوكالة أسوشيتد برس',
        img: portraits.mladenov,
        acc: '#ffc850',
        anchor: [mx, my]
      });
    }

    // ---------- السهم الأخضر من سيناء لجوه القطاع (تدريب الشرطة) ----------
    let arrowAlpha = 0;
    let arrowMid = null;
    if (t > S_ARROW - 0.5 && t < 22.5) { // يختفي عند بداية التحول (22.0)
      const k = E.inOut(seg(t, S_ARROW, S_ARROW + 2.0));
      arrowAlpha = k * (1 - seg(t, 22.0, 23.0)); // يفيد آут مبكر مع بداية "لكن"
      const arr = arc(SINAI_POINT, GAZA_INNER, k, { color: '#3ddc84', width: 6, lift: 0.18, alpha: arrowAlpha, head: true, glow: 8 });
      if (arr) arrowMid = arr.mid;
      label('sinai', SINAI_POINT, 'سيناء (مصر)', t, S_ARROW+0.5, 22.5, { dy: -30, dot: false, color: '#3ddc84' });
    }
    // أيقونة شرطي + "قريب جداً" على السهم الأخضر
    if (arrowMid && t > S_POLICE_ICON && t < 22.5) {
      const o = seg(t, S_POLICE_ICON, S_POLICE_ICON+0.8) * arrowAlpha;
      chip(uctx, '👮  قريب جداً', arrowMid[0], Math.min(arrowMid[1] - 40, 800), { ay: 1, o, color: '#3ddc84', border: '#3ddc84', s: 0.9 });
    }

    // ---------- تحليل: دور مصر أكبر (شارتين في نص الشاشة فوق) ----------
    if (t > S_EGYPT_ROLE1 && t < 24) {
      const o1 = seg(t, S_EGYPT_ROLE1, S_EGYPT_ROLE1+1.0) * (1 - seg(t, 22, 23.5));
      // FIX 2026-12-08 (D2): was y=320, nearly touched the 'غزة' label at t=18
      chip(uctx, 'دور مصر أكبر من وسيط', 960, 250, { ax: 0.5, ay: 0, o: o1, color: '#ffd34d', border: '#ffd34d', s: 1.0 });
      const o2 = seg(t, S_EGYPT_ROLE2, S_EGYPT_ROLE2+1.2) * (1 - seg(t, 22, 23.5));
      // FIX 2026-12-08 (D2): was y=370, covered the 'غزة' label t~19-22.5
      chip(uctx, 'مصر جزء من شكل اليوم التالي', 960, 300, { ax: 0.5, ay: 0, o: o2, color: '#ffd34d', border: '#ffd34d', s: 0.95 });
    }

    // ---------- السهم يتحول لخط متقطع رمادي + شيب "تحليل | لسه ما حصلش" ----------
    if (t > S_PROMISES && t < 28.6) {
      const k = E.inOut(seg(t, S_PROMISES, S_PROMISES + 1.5));
      const a = k * (1 - seg(t, 27.5, 28.6));
      arc(SINAI_POINT, GAZA_INNER, k, { color: '#c9ced6', width: 3, dash: [14, 12], lift: 0.18, alpha: a });
      if (t > S_PROMISES + 1.0) {
        const [mx, my] = P([lerp(SINAI_POINT[0], GAZA_INNER[0], 0.5), lerp(SINAI_POINT[1], GAZA_INNER[1], 0.5)]);
        chip(uctx, 'تحليل | لسه ما حصلش', mx + 60, my - 10, { o: seg(t, S_PROMISES+1.0, S_PROMISES+1.4) * a, color: '#c9ced6', border: '#c9ced6', s: 0.85 });
      }
    }

    // ---------- شريط الخبر/التحليل (3 شرائط فقط وفق السكريبت) ----------
    lower('l1', 'خبر', '٣٠-٦٠ يوم.. قوة دولية في غزة', t, 3.0, 11.5);
    lower('l2', 'خبر', 'تدريب الشرطة الفلسطينية: في مصر', t, 11.8, 17.0);
    lower('l3', 'تحليل', 'وعود لسه.. والتنفيذ هو الاختبار', t, 22.3, 28.6);

    // ---------- عناوين ----------
    section(t, 'غزة', '');
    bug(t, 'الأسبوع على الخريطة | ٥ ديسمبر ٢٠٢٦');
    credit(t, 'Photo: UN Photo/Mark Garten, CC BY-NC-ND 2.0', 1.5, 14.5);
    attribution();
    return post;
  },
};
})();

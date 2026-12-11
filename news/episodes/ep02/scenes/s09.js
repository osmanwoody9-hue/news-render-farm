// الحلقة ٢ — المشهد ٠٩: إثيوبيا — تيغراي (البند ٨)
// t=0 هو الثانية 522.40 في التسجيل ("وفي إثيوبيا، الجبهة بتتحرك في اتجاه تاني..."). التوقيتات من words/s09.json.
// الوحدات رسم توضيحي (قرار صاحب المشروع)؛ ختم «ما اتأكدش» على كلمة «وكمّنت» لأنها «بحسب الجبهة».
(() => {
const ZALAMBESSA = [39.38, 14.68];
const IROB = [39.7, 14.75];
const NW_TIGRAY = [38.2, 14.0];

const cam = camPath([
  { t: 0,     c: [38.5, 12.5], z: 5.0, p: 0,  b: 0 },
  { t: 12,    c: [39.3, 14.3], z: 7.0, p: 15, b: 0,  ease: E.inOut },
  { t: 58.84, c: [39.4, 14.2], z: 7.2, p: 18, b: -3, ease: E.lin },
]);

async function loadUnits() {
  if (!window.UNITS) {
    await new Promise((res, rej) => {
      const s = document.createElement('script');
      s.src = '/news/engine/units/units.js';
      s.onload = res; s.onerror = () => rej(new Error('units.js failed to load'));
      document.head.appendChild(s);
    });
  }
  await window.UNITS.load();
  if (window.UNITS.loadLand) window.UNITS.loadLand().catch(() => {});
}

window.SCENE = {
  duration: 58.84,
  async init() { await loadUnits(); },
  camera: cam,
  draw(t) {
    const post = {};

    // ---------- التمييز: إثيوبيا + إريتريا ----------
    const hl = seg(t, 0, 1) * (1 - seg(t, 57.5, 58.84));
    highlight(['Ethiopia', 'Eritrea'], 0.15 * hl, 0.8 * hl);

    // ---------- الوحدات المتقابلة (رسم توضيحي) ----------
    // «شنت» from words/s09.json — s=13.25
    const U = window.UNITS;
    if (U) {
      // جبهة تحرير تيغراي: من الحدود نحو زالامبيسا ثم شمال غرب تيغراي
      U.path('squad', [[39.1, 14.85], [39.38, 14.68], [38.8, 14.4], [38.4, 14.1]], 13.25, 28, { t, phase: 0.4 });
      // قوات فيدرالية: تحرك مضاد من وسط تيغراي
      U.path('squad', [[39.6, 13.9], [39.5, 14.3], [39.45, 14.55]], 13.25, 25, { t, phase: 1.6 });
      // درون فيدرالي فوق إيروب
      // «اشتباكات» from words/s09.json — s=28.33
      U.path('drone', [[39.7, 14.75], [39.7, 14.75]], 28.33, 42, {
        t, loiter: { center: [39.7, 14.75], rKm: 25, turns: 1.2, dur: 6, showCircle: false }, phase: 0.5,
      });
      U.note(t, 13.25, 42);
    }

    // ---------- تشيب التقرير ----------
    // «تقرير» from words/s09.json — s=4.65
    if (t > 4.65 && t < 13) {
      const o = seg(t, 4.65, 5.2) * (1 - seg(t, 12.2, 13));
      chip(uctx, 'تقرير كريتيكال ثريتس — ١–٨ ديسمبر', 200, 230, { ax: 0, ay: 0.5, o, px: 30, color: '#fff', bg: 'rgba(8,14,24,.78)', border: 'rgba(255,255,255,.22)' });
    }

    // ---------- ليبلات ----------
    // «شنت» from words/s09.json — s=13.25
    label('zalambessa', ZALAMBESSA, 'زالامبيسا', t, 13.25, 58.84, { dy: -46 });
    // «ورجعت» from words/s09.json — s=18.05
    label('nw-tigray', NW_TIGRAY, 'شمال غرب تيغراي', t, 18.05, 58.84, { dy: -46, color: '#ffd34d' });
    // «اشتباكات» from words/s09.json — s=28.33
    label('irob', IROB, 'إيروب', t, 28.33, 58.84, { dy: -46, color: '#ff9999' });

    // ---------- دواير متوسعة على إيروب وزالامبيسا ----------
    // «اشتباكات» from words/s09.json — s=28.33
    if (t > 28.33 && t < 40) {
      const o = seg(t, 28.33, 28.9) * (1 - seg(t, 39, 40));
      pulse(IROB, t, { r: 42, color: '#ff2d2d', alpha: o, period: 1.8 });
      pulse(ZALAMBESSA, t, { r: 42, color: '#ff2d2d', alpha: o, period: 1.8 });
    }

    // ---------- ختم «ما اتأكدش» على كلمة «وكمّنت» ----------
    // «وكمّنت» (Whisper: «وكم منت») from words/s09.json — s=20.77
    stamp('unconf', 960, 320, 'ما اتأكدش', t, 20.77, 26);

    // ---------- شرائط الخبر ----------
    lower('l1', 'خبر', 'إثيوبيا | ضغط متجدد على حدود تيغراي', t, 1.0, 30);
    // «الحركة» from words/s09.json — s=30.84
    lower('l2', 'تحليل', 'الحدود بقت ملف واحد', t, 30.84, 48);

    section(t, 'إثيوبيا | تيغراي', '');
    bug(t, 'الأسبوع على الخريطة | ١٠ ديسمبر ٢٠٢٦');
    attribution();
    return post;
  },
};
})();

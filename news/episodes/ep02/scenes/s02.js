// الحلقة ٢ — المشهد ٠٢: السودان — النيل الأزرق (البند ١)
// t=0 هو الثانية 39.23 في التسجيل ("في السودان، الحرب فتحت جبهة جديدة..."). التوقيتات من words/s02.json.
(() => {
const KHARTOUM = [32.53, 15.5];
const DAMAZIN = [34.36, 11.79];
const ROSEIRES = [34.38, 11.76]; // سد الروصيرص — تقريبي، جنوب الدمازين على النيل الأزرق

const cam = camPath([
  { t: 0,     c: KHARTOUM,        z: 5.0, p: 0,  b: 0 },
  { t: 7.0,   c: [34.2, 12.5],    z: 7.5, p: 18, b: 0,  ease: E.inOut },
  { t: 62.08, c: DAMAZIN,         z: 7.8, p: 20, b: -4, ease: E.lin },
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

// كارت أرقام على الخريطة (سطر ثاني يظهر لاحقاً)
function numCard(t, tin, tout, line1, line2, t2) {
  if (t < tin || t > tout + 0.4) return;
  const o = seg(t, tin, tin + 0.5) * (1 - seg(t, tout, tout + 0.4));
  if (o <= 0.02) return;
  const c = uctx, w = 620, h = 190, x = 1180, y = 280;
  c.save(); c.globalAlpha = o;
  c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 30; c.shadowOffsetY = 10;
  const g = c.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, 'rgba(14,22,36,.94)'); g.addColorStop(1, 'rgba(6,10,18,.92)');
  rrect(c, x, y, w, h, 16); c.fillStyle = g; c.fill(); c.shadowColor = 'transparent';
  c.lineWidth = 1.5; c.strokeStyle = 'rgba(255,211,77,.45)'; c.stroke();
  font(c, 900, 40); c.direction = 'rtl'; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillStyle = '#ffd34d'; c.fillText(line1, x + w / 2, y + 62);
  const o2 = t2 != null ? seg(t, t2, t2 + 0.5) : 1;
  if (o2 > 0.02) {
    c.save(); c.globalAlpha = o2;
    font(c, 900, 40); c.fillStyle = '#ff9999'; c.fillText(line2, x + w / 2, y + 132);
    c.restore();
  }
  c.restore();
}

window.SCENE = {
  duration: 62.08,
  async init() { await loadUnits(); },
  camera: cam,
  draw(t) {
    const post = {};

    // ---------- التمييز: السودان ----------
    // «في» from words/s02.json — s=0.00 (أول كلمة في المشهد)
    const hl = seg(t, 0, 1) * (1 - seg(t, 61, 62.08));
    highlight(['Sudan'], 0.18 * hl, 0.8 * hl);

    // ---------- الوحدات: تحرك نحو النيل الأزرق (رسم توضيحي) ----------
    // «دفع» from words/s02.json — s=7.47
    const U = window.UNITS;
    if (U) {
      U.path('tank', [[33.3, 13.9], [33.8, 13.0], [34.36, 11.79]], 7.47, 30, { t, phase: 0.2 }); // البداية جوه الكادر عشان الوحدات تبان من أول لحظة
      U.path('squad', [[33.5, 13.7], [34.0, 12.7], [34.1, 12.4]], 7.47, 28, { t, phase: 1.1 });
      U.path('truck', [[33.1, 14.1], [33.6, 13.2], [33.7, 12.9]], 7.47, 26, { t, phase: 2.0 });
      U.note(t, 7.47, 35);
    }

    // ---------- كارت التاريخ ----------
    if (t < 12) {
      const o = seg(t, 0.5, 1.2) * (1 - seg(t, 11, 12));
      chip(uctx, 'ولاية النيل الأزرق — ٧ ديسمبر', 200, 230, { ax: 0, ay: 0.5, o, px: 30, color: '#fff', bg: 'rgba(8,14,24,.78)', border: 'rgba(255,255,255,.22)' });
    }

    // ---------- ليبلات ----------
    label('khartoum', KHARTOUM, 'الخرطوم', t, 0.5, 7, { dy: -46 });
    label('damazin', DAMAZIN, 'الدمازين', t, 7, 62.08, { dy: -46 });

    // ---------- كارت الأرقام: ٤٠ كم ثم ٢٠٠ ألف نازح ----------
    // «وأقرب» (Whisper: «وقرب») from words/s02.json — s=16.65
    // «٢٠٠ ألف» (Whisper: «امتين») from words/s02.json — s=24.75
    numCard(t, 16.65, 33, 'أقرب محور: ٤٠ كم من الدمازين', '٢٠٠ ألف نازح', 24.75);

    // ---------- علامة السد + توهين الحدود ----------
    // «فيها» from words/s02.json — s=30.47
    if (t > 30.47) {
      pulse(ROSEIRES, t, { r: 30, color: '#8fd6ff', alpha: seg(t, 30.47, 31) * (1 - seg(t, 60, 61)), period: 2.0 });
    }
    label('dam', ROSEIRES, 'سد الروصيرص', t, 30.47, 62.08, { dy: 70, color: '#8fd6ff' }); // تحت النقطة — ليبل الدمازين فوقها (dy -46)
    if (t > 30.47) {
      const k = Math.min(1, seg(t, 30.47, 31.5));
      const a = 1 - seg(t, 60, 61);
      drawBorder(borderBetween('Sudan', 'Ethiopia'), k, { color: '#ffd34d', width: 5, alpha: a });
      drawBorder(borderBetween('Sudan', 'South Sudan'), k, { color: '#ffd34d', width: 5, alpha: a });
    }

    // ---------- شرائط الخبر ----------
    lower('l1', 'خبر', 'السودان | جبهة جديدة على النيل الأزرق', t, 1.0, 16.0);
    // «الجبهة» from words/s02.json — s=34.25
    lower('l2', 'تحليل', 'الحرب قربت من حدود إثيوبيا', t, 34.25, 50);

    section(t, 'السودان | النيل الأزرق', '');
    bug(t, 'الأسبوع على الخريطة | ١٠ ديسمبر ٢٠٢٦');
    attribution();
    return post;
  },
};
})();

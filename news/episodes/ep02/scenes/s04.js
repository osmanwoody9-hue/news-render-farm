// الحلقة ٢ — المشهد ٠٤: السودان — الإمارات والرباعية (البند ٣)
// t=0 هو الثانية 144.18 في التسجيل ("وفي نفس الملف، يوم ٢ ديسمبر..."). التوقيتات من words/s04.json.
// الإنفوجرافيك: ٤ دواير للرباعية، دايرة الإمارات بتخرج برّه.
(() => {
const cam = camPath([
  { t: 0,     c: [38, 26],   z: 4.2, p: 0, b: 0 },
  { t: 47.86, c: [40, 25],   z: 4.0, p: 6, b: 2, ease: E.lin },
]);

const MEMBERS = [
  { name: 'أمريكا',   x: 380,  color: '#8fd6ff' },
  { name: 'السعودية', x: 740,  color: '#7fd08a' },
  { name: 'مصر',      x: 1100, color: '#ffd34d' },
  { name: 'الإمارات', x: 1460, color: '#ff9999' },
];

function quartet(t) {
  const c = uctx, cy = 470, r = 110;
  const oIn = seg(t, 0.5, 1.2);
  if (oIn <= 0.02) return;
  c.save();
  // خط الطاولة المتقطع
  c.globalAlpha = oIn * 0.7;
  c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 3;
  c.setLineDash([12, 10]);
  c.beginPath(); c.moveTo(270, cy); c.lineTo(1570, cy); c.stroke();
  c.setLineDash([]);
  // اسم الإنفوجرافيك
  c.globalAlpha = oIn;
  font(c, 900, 34); c.direction = 'rtl'; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillStyle = '#fff'; c.fillText('الرباعية', 920, 300);
  // الدواير
  for (let i = 0; i < MEMBERS.length; i++) {
    const m = MEMBERS[i];
    let x = m.x, o = oIn;
    // «الإمارات» (Whisper: «الامارات») from words/s04.json — s=3.74 — الدايرة بتخرج
    if (i === 3) {
      const k = seg(t, 3.74, 5.7);
      x = m.x + 260 * k;
      o = oIn * (1 - k);
    }
    if (o <= 0.02) continue;
    c.save(); c.globalAlpha = o;
    c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 24; c.shadowOffsetY = 8;
    c.beginPath(); c.arc(x, cy, r, 0, Math.PI * 2);
    c.fillStyle = 'rgba(10,16,28,.9)'; c.fill(); c.shadowColor = 'transparent';
    c.lineWidth = 3; c.strokeStyle = m.color; c.stroke();
    font(c, 900, 34); c.direction = 'rtl'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = '#fff'; c.fillText(m.name, x, cy);
    c.restore();
  }
  c.restore();
}

// كارت «٣ بدل ٤» الكبير
function threeFour(t) {
  // «الوساطة» from words/s04.json — s=23.21
  if (t < 23.21 || t > 30.4) return;
  const o = seg(t, 23.21, 23.8) * (1 - seg(t, 30, 30.4));
  if (o <= 0.02) return;
  const c = uctx, w = 720, h = 300, x = (W - w) / 2, y = 330;
  c.save(); c.globalAlpha = o;
  c.shadowColor = 'rgba(0,0,0,.7)'; c.shadowBlur = 40; c.shadowOffsetY = 12;
  const g = c.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, 'rgba(20,26,40,.95)'); g.addColorStop(1, 'rgba(8,12,22,.95)');
  rrect(c, x, y, w, h, 18); c.fillStyle = g; c.fill(); c.shadowColor = 'transparent';
  c.lineWidth = 2; c.strokeStyle = 'rgba(255,211,77,.55)'; c.stroke();
  font(c, 900, 110); c.direction = 'rtl'; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillStyle = '#ffd34d'; c.fillText('٣ بدل ٤', W / 2, y + 110);
  font(c, 700, 34); c.fillStyle = '#fff';
  c.fillText('الوساطة بقت تالتة بدل أربعة', W / 2, y + 225);
  c.restore();
}

window.SCENE = {
  duration: 47.86,
  camera: cam,
  draw(t) {
    const post = {};

    // ---------- خلفية الخريطة: دول الرباعية + السودان ----------
    const hl = seg(t, 0, 1) * (1 - seg(t, 46.5, 47.86));
    highlight(['Egypt', 'Saudi Arabia', 'United Arab Emirates', 'Sudan'], 0.12 * hl, 0.5 * hl);

    // ---------- كارت التاريخ ----------
    // «يوم» from words/s04.json — s=1.26
    if (t > 1.26 && t < 8) {
      const o = seg(t, 1.26, 1.8) * (1 - seg(t, 7.2, 8));
      chip(uctx, '٢ ديسمبر: الإمارات تنسحب من الرباعية', 200, 230, { ax: 0, ay: 0.5, o, px: 30, color: '#fff', bg: 'rgba(8,14,24,.78)', border: 'rgba(255,255,255,.22)' });
    }

    // ---------- الإنفوجرافيك ----------
    quartet(t);

    // ---------- كارت ٣ بدل ٤ ----------
    threeFour(t);

    // ---------- شرائط الخبر ----------
    lower('l1', 'خبر', 'السودان | الرباعية من 4 إلى 3', t, 1.0, 22.0);
    // «انسحاب» from words/s04.json — s=25.02
    lower('l2', 'تحليل', 'واشنطن خسرت ورقة ضغط', t, 25.02, 40);

    section(t, 'السودان | الإمارات والرباعية', '');
    bug(t, 'الأسبوع على الخريطة | ١٠ ديسمبر ٢٠٢٦');
    attribution();
    return post;
  },
};
})();

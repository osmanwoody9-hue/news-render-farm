// الحلقة ٢ — المشهد ١٤: إسرائيل — تصويت الكنيست (البند ١٣)
// t=0 هو الثانية 1055.57 في التسجيل ("والتوقيت ده مش صدفة..."). التوقيتات من words/s14.json.
// كارت تنويه الكنيست بالنص المعتمد من knesset-note.md (يظهر كمان في s01 وs20).
(() => {
const JERUSALEM = [35.22, 31.78];
const IMGS = {};

const cam = camPath([
  { t: 0,     c: [34.6, 31.4],  z: 5.2, p: 8,  b: 0 },
  { t: 6,     c: JERUSALEM,      z: 7.2, p: 16, b: -4, ease: E.inOut },
  { t: 30,    c: JERUSALEM,      z: 7.0, p: 12, b: 0,  ease: E.lin },
  { t: 48.81, c: [35.0, 31.6],  z: 6.2, p: 8,  b: 4,  ease: E.lin },
]);

// كارت وقت بساعة بتتحرك لحد ٥:٣٠ (صف الجدول: «٥:٣٠ المغرب» وساعة بتتحرك)
function clockCard(t, tin, tout) {
  if (t < tin || t > tout + 0.4) return;
  const o = seg(t, tin, tin + 0.5) * (1 - seg(t, tout, tout + 0.4));
  if (o <= 0.02) return;
  const c = uctx, x = 150, y = 290, w = 580, h = 220;
  c.save(); c.globalAlpha = o;
  c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 30; c.shadowOffsetY = 10;
  const g = c.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, 'rgba(14,22,36,.94)'); g.addColorStop(1, 'rgba(6,10,18,.92)');
  rrect(c, x, y, w, h, 16); c.fillStyle = g; c.fill(); c.shadowColor = 'transparent';
  c.lineWidth = 1.5; c.strokeStyle = 'rgba(31,111,235,.5)'; c.stroke();
  // الساعة: العقرب الكبير بيتحرك من ٢ الظهر لحد ٥:٣٠
  const cx = x + 100, cy = y + h / 2, R = 78;
  c.beginPath(); c.arc(cx, cy, R, 0, 7); c.fillStyle = '#f4f6fa'; c.fill();
  c.lineWidth = 5; c.strokeStyle = '#1f6feb'; c.stroke();
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6;
    c.beginPath(); c.lineWidth = i % 3 === 0 ? 5 : 2; c.strokeStyle = '#0b1220';
    c.moveTo(cx + Math.sin(a) * (R - 14), cy - Math.cos(a) * (R - 14));
    c.lineTo(cx + Math.sin(a) * (R - 5), cy - Math.cos(a) * (R - 5)); c.stroke();
  }
  const k = E.inOut(seg(t, tin, tin + 6));            // ٢:٠٠ ← ٥:٣٠
  const mins = 120 + k * 210;                          // بالدقايق من ١٢
  const aH = (mins / 60) * Math.PI / 6, aM = (mins % 60) * Math.PI / 30;
  c.lineCap = 'round';
  c.beginPath(); c.lineWidth = 8; c.strokeStyle = '#0b1220';
  c.moveTo(cx, cy); c.lineTo(cx + Math.sin(aH) * R * 0.52, cy - Math.cos(aH) * R * 0.52); c.stroke();
  c.beginPath(); c.lineWidth = 5; c.strokeStyle = '#c8102e';
  c.moveTo(cx, cy); c.lineTo(cx + Math.sin(aM) * R * 0.78, cy - Math.cos(aM) * R * 0.78); c.stroke();
  c.beginPath(); c.arc(cx, cy, 7, 0, 7); c.fillStyle = '#c8102e'; c.fill();
  font(c, 900, 48); c.direction = 'rtl'; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillStyle = '#ffd34d'; c.fillText('٥:٣٠ المغرب', x + 395, y + 78);
  font(c, 700, 30); c.fillStyle = '#fff';
  c.fillText('الكنيست — ١٠ ديسمبر', x + 395, y + 145);
  c.restore();
}

// إنفوجرافيك: الحكومة الـ٣٨ / رئيس الوزراء الـ١٥ / ٤ سنين متصلة
function infoStrip(t, tin, tout, t3) {
  if (t < tin || t > tout + 0.4) return;
  const o = seg(t, tin, tin + 0.5) * (1 - seg(t, tout, tout + 0.4));
  if (o <= 0.02) return;
  const boxes = [
    ['الحكومة الـ٣٨', '#1f6feb', 1],
    ['رئيس الوزراء الـ١٥', '#ffd34d', 1],
    ['٤ سنين متصلة', '#ff9999', seg(t, t3, t3 + 0.5)],
  ];
  const c = uctx, bw = 400, bh = 110, gap = 28, y = 770;
  const total = bw * 3 + gap * 2, x0 = (W - total) / 2;
  boxes.forEach(([txt, col, oo], i) => {
    if (oo <= 0.02) return;
    const x = x0 + (2 - i) * (bw + gap); // الأول على اليمين (RTL)
    c.save(); c.globalAlpha = o * oo;
    c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 24; c.shadowOffsetY = 8;
    rrect(c, x, y, bw, bh, 14); c.fillStyle = 'rgba(8,12,20,.92)'; c.fill(); c.shadowColor = 'transparent';
    c.lineWidth = 2; c.strokeStyle = col; c.stroke();
    font(c, 900, 38); c.direction = 'rtl'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = col; c.fillText(txt, x + bw / 2, y + bh / 2);
    c.restore();
  });
}

// كارت تنويه الكنيست — النص المعتمد حرفياً من knesset-note.md
function knessetCard(t, tin, tout) {
  if (t < tin || t > tout + 0.4) return;
  const o = seg(t, tin, tin + 0.5) * (1 - seg(t, tout, tout + 0.4));
  if (o <= 0.02) return;
  const c = uctx, x = 150, y = 450, w = 1620, h = 160;
  c.save(); c.globalAlpha = o;
  c.shadowColor = 'rgba(0,0,0,.7)'; c.shadowBlur = 40; c.shadowOffsetY = 15;
  const g = c.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, '#1a3a5c'); g.addColorStop(1, '#0d2840');
  rrect(c, x, y, w, h, 18); c.fillStyle = g; c.fill(); c.shadowColor = 'transparent';
  c.lineWidth = 3; c.strokeStyle = '#1f6feb'; c.stroke();
  font(c, 900, 42); c.direction = 'rtl'; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillStyle = '#fff'; c.fillText('تحديث بعد التسجيل:', W / 2, y + h * 0.3);
  c.fillStyle = '#ffd34d';
  c.fillText('الكنيست وافق على حكومة آيزنكوت يوم ١٠ ديسمبر — ٥٨ مع، ٥٠ ضد، ١١ امتناع', W / 2, y + h * 0.68);
  c.restore();
}

window.SCENE = {
  duration: 48.81,
  async init() {
    IMGS.eisenkot = await loadPortrait('غادي-آيزنكوت');
    IMGS.netanyahu = await loadPortrait('نتنياهو');
  },
  camera: cam,
  draw(t) {
    const post = {};

    // ---------- التمييز: إسرائيل ----------
    const hl = seg(t, 0, 1) * (1 - seg(t, 47.5, 48.81));
    highlight(['Israel'], 0.2 * hl, 0.9 * hl, '#1f6feb');

    label('jerusalem', JERUSALEM, 'القدس', t, 0.5, 25.7, { dy: -46, color: '#8fd6ff' });
    // «يوم» from words/s14.json — s=2.73
    if (t > 2.73 && t < 25.87) pulse(JERUSALEM, t, { r: 22, color: '#1f6feb', period: 3.5 });

    // ---------- كارت التاريخ ----------
    // «يوم» from words/s14.json — s=2.73
    if (t > 2.73 && t < 5.53) {
      const o = seg(t, 2.73, 3.2) * (1 - seg(t, 5.1, 5.53));
      chip(uctx, 'الخميس ١٠ ديسمبر', 200, 230, { ax: 0, ay: 0.5, o, px: 30, color: '#fff', bg: 'rgba(8,14,24,.78)', border: 'rgba(255,255,255,.22)' });
    }

    // ---------- صف الجدول: كارت وقت «٥:٣٠ المغرب» وساعة بتتحرك ----------
    // «بيتجمع» from words/s14.json — s=5.53
    clockCard(t, 5.53, 20.7);

    // ---------- صف الجدول: بورتريهات آيزنكوت ونتنياهو ----------
    // «آيزنكوت» (Whisper: «آيزنكات») from words/s14.json — s=13.49
    portrait('eisenkot', { x: 1420, y: 360, t, tin: 13.49, tout: 25.7,
      name: 'غادي آيزنكوت', role: 'رئيس الوزراء الـ١٥',
      img: IMGS.eisenkot, acc: '#1f6feb', anchor: P(JERUSALEM) });
    // «وبنيامين» (Whisper: «وبين») from words/s14.json — s=16.39
    portrait('netanyahu', { x: 1420, y: 560, t, tin: 16.39, tout: 25.7,
      name: 'بنيامين نتنياهو', role: 'يخلص بعد حوالي ٤ سنين',
      img: IMGS.netanyahu, acc: '#ff9999', anchor: P(JERUSALEM) });

    // ---------- صف الجدول: إنفوجرافيك الحكومة الـ٣٨ / رئيس الوزراء الـ١٥ / ٤ سنين ----------
    // «وبنيامين» (Whisper: «وبين») from words/s14.json — s=16.39
    // «أربع» from words/s14.json — s=19.15 (الصندوق التالت على كلمته)
    infoStrip(t, 16.39, 25.7, 19.15);

    // ---------- الجلسة اتأجلت ----------
    // «الجلسة» from words/s14.json — s=20.90
    if (t > 20.90 && t < 25.7) {
      const o = seg(t, 20.90, 21.4) * (1 - seg(t, 25.2, 25.7));
      chip(uctx, 'الجلسة اتأجلت: من ٢ الظهر لـ٥:٣٠', 200, 580, { ax: 0, ay: 0.5, o, px: 28, color: '#8fd6ff', bg: 'rgba(6,18,36,.85)', border: 'rgba(100,180,255,.4)' });
    }

    // ---------- كارت تنويه الكنيست (النتيجة المؤكدة) ----------
    // «التصويت» from words/s14.json — s=25.87
    knessetCard(t, 25.87, 34.2);

    // ---------- التحليل: الملفات الأمنية ----------
    // «الملفات» from words/s14.json — s=31.03
    if (t > 31.03 && t < 36.7) {
      const o = seg(t, 31.03, 31.5) * (1 - seg(t, 36.2, 36.7));
      chip(uctx, 'الملفات الأمنية: اليمن وإيران وسوريا', 200, 300, { ax: 0, ay: 0.5, o, px: 28, color: '#8fd6ff', bg: 'rgba(6,18,36,.85)', border: 'rgba(100,180,255,.4)' });
    }
    // «آيزنكوت» (Whisper: «آيزنكات») from words/s14.json — s=34.42
    if (t > 34.42 && t < 40.7) {
      const o = seg(t, 34.42, 34.9) * (1 - seg(t, 40.2, 40.7));
      chip(uctx, 'آيزنكوت داخل من موقع عسكري', 200, 380, { ax: 0, ay: 0.5, o, px: 28, color: '#fff', bg: 'rgba(8,14,24,.82)', border: 'rgba(255,255,255,.25)' });
    }
    // «هتمر» from words/s14.json — s=39.26
    if (t > 39.26 && t < 45.7) {
      const o = seg(t, 39.26, 39.7) * (1 - seg(t, 45.2, 45.7));
      chip(uctx, 'الملفات كلها هتمر على مكتبه', 200, 460, { ax: 0, ay: 0.5, o, px: 28, color: '#ffd34d', bg: 'rgba(30,18,6,.85)', border: 'rgba(255,211,77,.4)' });
    }
    // «أول» from words/s14.json — s=43.13
    if (t > 43.13 && t < 48.81) {
      const o = seg(t, 43.13, 43.6) * (1 - seg(t, 48.2, 48.81));
      chip(uctx, 'أول قرار أمني بعد القسم', 200, 540, { ax: 0, ay: 0.5, o, px: 28, color: '#8fd6ff', bg: 'rgba(6,18,36,.85)', border: 'rgba(100,180,255,.4)' });
    }

    // ---------- شرائط الخبر/التحليل (واحد في كل مرة، أقل من ٤٥ حرف) ----------
    lower('l1', 'خبر', 'إسرائيل | الكنيست يصوّت على الحكومة الـ٣٨', t, 1.0, 25.7);
    // «التصويت» from words/s14.json — s=25.87
    lower('l2', 'خبر', 'النتيجة: ٥٨ مع، ٥٠ ضد، ١١ امتناع', t, 25.87, 36.7);
    // «والملفات» from words/s14.json — s=36.90
    lower('l3', 'تحليل', 'الملفات الأمنية بتمر على مكتبه', t, 36.90, 48.81);

    section(t, 'إسرائيل | تصويت الكنيست', '');
    bug(t, 'الأسبوع على الخريطة | ١٠ ديسمبر ٢٠٢٦');
    attribution();
    return post;
  },
};
})();

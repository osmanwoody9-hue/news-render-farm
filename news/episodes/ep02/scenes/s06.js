// الحلقة ٢ — المشهد ٠٦: مصر — دانجوتي (البند ٥)
// t=0 هو الثانية 253.59 في التسجيل ("وفي مصر، الأسبوع ده مش عن خبر واحد..."). التوقيتات من words/s06.json.
// الداشبورد داكن بيفتح من غير أرقام، والأرقام بتظهر واحد ورا التاني؛ البيان الرسمي كارت غرافيكس (قرار صاحب المشروع).
(() => {
const CAIRO = [31.24, 30.04];
const ALAMEIN = [28.95, 30.82]; // العلمين الجديدة — تقريبي
const HAMRA = [29.05, 30.93];   // ميناء الحمراء — تقريبي

const IMGS = {};
const cam = camPath([
  { t: 0,      c: [31.5, 26.5], z: 4.2, p: 0,  b: 0 },
  { t: 76,     c: [29.0, 30.9], z: 8.0, p: 15, b: 0,  ease: E.inOut },
  { t: 118,    c: [29.0, 30.9], z: 8.0, p: 15, b: 0,  ease: E.lin },
  { t: 126,    c: [31.5, 26.5], z: 4.2, p: 8,  b: 0,  ease: E.inOut },
  { t: 167.01, c: [31.5, 26.5], z: 4.2, p: 6,  b: 2,  ease: E.lin },
]);

// ---------- الداشبورد الداكن ----------
function dashboard(t) {
  if (t < 0.5 || t > 80.5) return;
  const o = seg(t, 0.5, 1.3) * (1 - seg(t, 78.5, 80.15));
  if (o <= 0.02) return;
  const c = uctx, x = 160, y = 210, w = 1600, h = 640;
  c.save(); c.globalAlpha = o;
  c.shadowColor = 'rgba(0,0,0,.7)'; c.shadowBlur = 40; c.shadowOffsetY = 12;
  rrect(c, x, y, w, h, 20); c.fillStyle = 'rgba(10,14,24,.93)'; c.fill(); c.shadowColor = 'transparent';
  c.lineWidth = 2; c.strokeStyle = 'rgba(255,211,77,.4)'; c.stroke();
  font(c, 900, 44); c.direction = 'rtl'; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillStyle = '#ffd34d'; c.fillText('مصر — دانجوتي', W / 2, y + 62);
  font(c, 700, 30); c.fillStyle = '#fff';
  c.fillText('خطة استثمار في أفريقيا', W / 2, y + 122);
  // الأرقام بتظهر واحد ورا التاني
  // «700» from words/s06.json — s=51.72
  // «68» from words/s06.json — s=55.83
  // «2030» from words/s06.json — s=58.60
  const nums = [
    ['٧٠٠ ألف برميل/يوم', 51.72, 210],
    ['٦٨ مليار دولار', 55.83, 290],
    ['٢٠٣٠', 58.60, 370],
  ];
  for (const [txt, t0, dy] of nums) {
    const on = seg(t, t0, t0 + 0.4);
    if (on <= 0.02) continue;
    c.save(); c.globalAlpha = on;
    font(c, 900, 56); c.fillStyle = '#fff';
    c.fillText(txt, W / 2, y + dy);
    c.restore();
  }
  // «زيارته» from words/s06.json — s=35.77
  if (t > 35.77) {
    const on = seg(t, 35.77, 36.3);
    chip(c, 'زيارة تانية في أقل من شهرين', 960, y + 452, { ax: 0.5, ay: 0.5, o: on, px: 30, color: '#8fd6ff', bg: 'rgba(6,18,30,.85)', border: 'rgba(100,180,255,.4)' });
  }
  // مقارنة: طاقة مصر الحالية ٨٣٣ ألف قصاد ٧٠٠ ألف
  // «مصافي» from words/s06.json — s=66.23
  if (t > 66.23) {
    const on = seg(t, 66.23, 66.8);
    if (on > 0.02) {
      c.save(); c.globalAlpha = on;
      const bx = 300, bw = 1150;
      // الشريط الأول: ٨٣٣ ألف
      font(c, 700, 26); c.textAlign = 'right';
      c.fillStyle = '#8fd6ff'; c.fillText('طاقة مصر الحالية: ٨٣٣ ألف', 1700, y + 525);
      rrect(c, bx, y + 540, bw, 26, 8); c.fillStyle = 'rgba(143,214,255,.75)'; c.fill();
      // الشريط التاني: ٧٠٠ ألف
      c.fillStyle = '#ffd34d'; c.fillText('المصفاة المقترحة: ٧٠٠ ألف', 1700, y + 585);
      rrect(c, bx, y + 600, Math.round(bw * 700 / 833), 26, 8); c.fillStyle = 'rgba(255,211,77,.9)'; c.fill();
      c.restore();
    }
  }
  c.restore();
}

// ---------- كارت بيان رئاسة الجمهورية (غرافيكس — مش سكرين شوت) ----------
function statementCard(t) {
  // «يستقبل» from words/s06.json — s=13.06
  if (t < 13.06 || t > 35.5) return;
  const o = seg(t, 13.06, 13.6) * (1 - seg(t, 34.5, 35.5));
  if (o <= 0.02) return;
  const c = uctx, x = 180, y = 380, w = 760, h = 420; // y=380 عشان ما يغطيش عنوان الداشبورد (y≈272) ولا السطر التاني (y≈332)
  c.save(); c.globalAlpha = o;
  c.shadowColor = 'rgba(0,0,0,.7)'; c.shadowBlur = 30; c.shadowOffsetY = 10;
  rrect(c, x, y, w, h, 16); c.fillStyle = 'rgba(24,32,52,.97)'; c.fill(); c.shadowColor = 'transparent';
  c.lineWidth = 2; c.strokeStyle = 'rgba(255,211,77,.55)'; c.stroke();
  font(c, 900, 32); c.direction = 'rtl'; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillStyle = '#ffd34d'; c.fillText('بيان رئاسة الجمهورية — ٦ ديسمبر ٢٠٢٦', x + w / 2, y + 70);
  font(c, 700, 30); c.fillStyle = '#fff';
  c.fillText('الرئيس عبد الفتاح السيسي يستقبل أليكو دانجوتي،', x + w / 2, y + 165);
  c.fillText('مؤسس ورئيس مجموعة دانجوتي', x + w / 2, y + 215);
  font(c, 700, 26); c.fillStyle = '#ffd34d';
  c.fillText('المصدر: رئاسة الجمهورية', x + w / 2, y + 330);
  c.restore();
}

// ---------- كارت «اللي ما اتقالش» ----------
function notSaidCard(t) {
  // «واللي» (Whisper: «واللي ما تقلش») from words/s06.json — s=92.03
  if (t < 92.03 || t > 120.4) return;
  const o = seg(t, 92.03, 92.6) * (1 - seg(t, 119.5, 120.4));
  if (o <= 0.02) return;
  const c = uctx, w = 900, h = 260, x = (W - w) / 2, y = 400;
  c.save(); c.globalAlpha = o;
  c.shadowColor = 'rgba(0,0,0,.7)'; c.shadowBlur = 40; c.shadowOffsetY = 12;
  const g = c.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, 'rgba(20,26,40,.95)'); g.addColorStop(1, 'rgba(8,12,22,.95)');
  rrect(c, x, y, w, h, 18); c.fillStyle = g; c.fill(); c.shadowColor = 'transparent';
  c.lineWidth = 2; c.strokeStyle = 'rgba(255,120,120,.5)'; c.stroke();
  font(c, 900, 40); c.direction = 'rtl'; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillStyle = '#ff9999'; c.fillText('اللي ما اتقالش', W / 2, y + 62);
  font(c, 700, 34); c.fillStyle = '#fff';
  c.fillText('مفيش اتفاق — مفيش توقيع — مفيش رقم مصري معلن', W / 2, y + 150);
  c.restore();
}

window.SCENE = {
  duration: 167.01,
  async init() { IMGS.dangote = await loadPortrait('أليكو-دانجوتي'); },
  camera: cam,
  draw(t) {
    const post = {};

    // ---------- التمييز: مصر ----------
    const hl = seg(t, 0, 1) * (1 - seg(t, 165.5, 167.01));
    highlight(['Egypt'], 0.15 * hl, 0.8 * hl);

    // ---------- الداشبورد ----------
    dashboard(t);

    // ---------- كارت التاريخ ----------
    // «يوم» from words/s06.json — s=9.41
    if (t > 9.41 && t < 12.5) {
      const o = seg(t, 9.41, 10) * (1 - seg(t, 11.8, 12.5));
      chip(uctx, 'الأحد ٦ ديسمبر', 200, 160, { ax: 0, ay: 0.5, o, px: 30, color: '#fff', bg: 'rgba(8,14,24,.78)', border: 'rgba(255,255,255,.22)' });
    }

    // ---------- البيان + البورتريه ----------
    statementCard(t);
    // «واغنى» from words/s06.json — s=17.36
    portrait('dangote', { x: 1250, y: 460, t, tin: 17.36, tout: 35.2, // y=460 عشان ما يغطيش عنوان الداشبورد
      name: 'أليكو دانجوتي', role: 'مؤسس ورئيس مجموعة دانجوتي',
      tag: 'أغنى رجل في أفريقيا', img: IMGS.dangote, anchor: P(CAIRO) });

    // ---------- الدبابيس: العلمين الجديدة + ميناء الحمراء ----------
    // «زار» from words/s06.json — s=80.15
    if (t > 80.15 && t < 118) {
      const o = seg(t, 80.15, 80.8) * (1 - seg(t, 117, 118));
      pulse(ALAMEIN, t, { r: 34, color: '#e8c35a', alpha: o, period: 2.0 });
      pulse(HAMRA, t, { r: 34, color: '#e8c35a', alpha: o, period: 2.0 });
      const k = seg(t, 80.15, 82);
      arc(ALAMEIN, HAMRA, k, { color: '#ffd34d', width: 4, dash: [10, 8], head: true, alpha: o });
    }
    label('alamein', ALAMEIN, 'العلمين الجديدة', t, 80.15, 118, { dy: -46 });
    label('hamra', HAMRA, 'ميناء الحمراء', t, 80.15, 118, { dy: -92 }); // أعلى من ليبل العلمين عشان ما يتكوموش

    // ---------- كارت «اللي ما اتقالش» ----------
    notSaidCard(t);

    // ---------- تحليل: الداشبورد بيقفل على خريطة مصر وأفريقيا ----------
    // «اللي» (Whisper: «اللي بيتبع في البند ده») from words/s06.json — s=126.08
    if (t > 126.08 && t < 155) {
      const o = seg(t, 126.08, 126.7) * (1 - seg(t, 154, 155));
      chip(uctx, 'تحليل: قدرة الدولة على الحركة', 200, 230, { ax: 0, ay: 0.5, o, px: 30, color: '#ffd34d', bg: 'rgba(30,18,6,.82)', border: 'rgba(255,211,77,.4)' });
    }

    // ---------- شرائط الخبر ----------
    lower('l1', 'خبر', 'مصر | رسالة: الدولة تتحرك بسرعة', t, 1.0, 90);
    lower('l2', 'تحليل', 'إعلان نوايا لا اتفاق نهائي', t, 126.08, 155);

    section(t, 'مصر | دانجوتي', '');
    bug(t, 'الأسبوع على الخريطة | ١٠ ديسمبر ٢٠٢٦');
    attribution();
    return post;
  },
};
})();

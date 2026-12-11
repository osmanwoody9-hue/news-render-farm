// الحلقة ٢ — المشهد ١٧: أوكرانيا — المفاوضات والجبهة (بند ١٧+١٨)
// t=0 هو الثانية 1366.32 في التسجيل («وفي أوروبا، الباب اللي كان اتفتح...»). التوقيتات من words/s17.json.
// جدول المؤثرات: طاولة مفاوضات فاضية وكرسي واحد + تقويم ديسمبر (١٧)؛ خريطة الجبهة + كارت «٢٥٪» بسهم نازل (١٨).
(() => {
const KYIV = [30.52, 50.45];
const MOSCOW = [37.62, 55.75];
const KOSTYANTYNIVKA = [37.7, 48.5]; // تقريبي، شرق أوكرانيا
const IMGS = {};

const cam = camPath([
  { t: 0,     c: [34, 52],        z: 4.3, p: 0,  b: 0 },
  { t: 6,     c: MOSCOW,          z: 5.6, p: 12, b: -4, ease: E.inOut },
  { t: 28,    c: MOSCOW,          z: 5.6, p: 12, b: 0,  ease: E.lin },
  { t: 44,    c: [33, 50.5],      z: 5.2, p: 10, b: 6,  ease: E.inOut },
  { t: 58,    c: KYIV,            z: 5.8, p: 12, b: 4,  ease: E.inOut },
  { t: 72,    c: KOSTYANTYNIVKA,  z: 7.2, p: 16, b: 0,  ease: E.inOut },
  { t: 100.15,c: [35, 49.5],      z: 5.0, p: 8,  b: 8,  ease: E.inOut },
]);

// كارت نصي بسطور ملفوفة يدوياً؛ الخط بيصغّر لو السطر أعرض من الكارت
function textCard(t, tin, tout, x, y, w, title, lines, acc) {
  if (t < tin || t > tout) return;
  const o = seg(t, tin, tin + 0.5) * (1 - seg(t, tout - 0.5, tout));
  if (o <= 0.02) return;
  const c = uctx, h = 78 + lines.length * 46;
  c.save(); c.globalAlpha = o;
  c.shadowColor = 'rgba(0,0,0,.7)'; c.shadowBlur = 36; c.shadowOffsetY = 12;
  rrect(c, x, y, w, h, 18); c.fillStyle = 'rgba(8,14,24,.92)'; c.fill(); c.shadowColor = 'transparent';
  c.lineWidth = 2; c.strokeStyle = acc; c.stroke();
  let px = 38; while (px > 24 && tw(c, 900, px, title) > w - 56) px -= 2;
  rtext(c, title, x + w - 28, y + 54, 900, px, acc);
  lines.forEach((ln, i) => {
    let p2 = 29; while (p2 > 20 && tw(c, 700, p2, ln) > w - 56) p2 -= 1;
    rtext(c, ln, x + w - 28, y + 104 + i * 46, 700, p2, '#e6ebf3');
  });
  c.restore();
}

// طاولة مفاوضات فاضية وكرسي واحد (غرافيكس الجدول)
function emptyTable(t) {
  // «مفيش» from words/s17.json — s=11.69
  if (t < 11.69 || t > 50.0) return;
  const o = seg(t, 11.69, 12.3) * (1 - seg(t, 49.2, 50.0));
  if (o <= 0.02) return;
  const c = uctx, x = 140, y = 250, w = 640, h = 330;
  c.save(); c.globalAlpha = o;
  c.shadowColor = 'rgba(0,0,0,.7)'; c.shadowBlur = 36; c.shadowOffsetY = 12;
  rrect(c, x, y, w, h, 18); c.fillStyle = 'rgba(8,14,24,.92)'; c.fill(); c.shadowColor = 'transparent';
  c.lineWidth = 2; c.strokeStyle = 'rgba(255,211,77,.55)'; c.stroke();
  // الطاولة الفاضية
  c.fillStyle = '#24344d'; c.strokeStyle = '#8fd6ff'; c.lineWidth = 3;
  c.beginPath(); c.ellipse(x + w / 2, y + 150, 240, 62, 0, 0, 7); c.fill(); c.stroke();
  c.fillStyle = '#16233a'; c.fillRect(x + w / 2 - 14, y + 205, 28, 62);
  // كرسي واحد بس على الطاولة
  c.strokeStyle = '#ffd34d'; c.lineWidth = 6; c.lineCap = 'round';
  const cx = x + w / 2;
  c.beginPath();
  c.moveTo(cx - 34, y + 52); c.lineTo(cx - 34, y + 92); c.lineTo(cx + 34, y + 92);
  c.moveTo(cx - 34, y + 92); c.lineTo(cx - 34, y + 122);
  c.moveTo(cx + 34, y + 92); c.lineTo(cx + 34, y + 122);
  c.stroke();
  rtext(c, 'مفيش جولة مفاوضات جديدة', x + w - 28, y + h - 28, 900, 34, '#ffd34d');
  c.restore();
}

// تقويم ديسمبر وصفحاته بتتقفل (غرافيكس الجدول)
function calendar(t) {
  // «قبل» from words/s17.json — s=13.45
  if (t < 13.45 || t > 50.0) return;
  const o = seg(t, 13.45, 14.0) * (1 - seg(t, 49.2, 50.0));
  if (o <= 0.02) return;
  const c = uctx, x = 140, y = 610, w = 640, h = 250;
  c.save(); c.globalAlpha = o;
  c.shadowColor = 'rgba(0,0,0,.7)'; c.shadowBlur = 36; c.shadowOffsetY = 12;
  rrect(c, x, y, w, h, 18); c.fillStyle = 'rgba(8,14,24,.92)'; c.fill(); c.shadowColor = 'transparent';
  c.lineWidth = 2; c.strokeStyle = 'rgba(143,214,255,.55)'; c.stroke();
  rtext(c, 'ديسمبر', x + w - 28, y + 54, 900, 36, '#8fd6ff');
  // أيام الشهر: اللي فات بيتمسح واحد ورا التاني لحد آخر الشهر
  const k = seg(t, 13.45, 34.0);
  for (let d = 1; d <= 31; d++) {
    const col = (d - 1) % 7, row = Math.floor((d - 1) / 7);
    const dx = x + w - 70 - col * 82, dy = y + 92 + row * 34;
    const passed = d / 31 <= k;
    font(c, 700, 24); c.direction = 'rtl'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = passed ? 'rgba(230,235,243,.25)' : '#e6ebf3';
    c.fillText(toAr(d), dx, dy);
    if (passed) { c.strokeStyle = 'rgba(255,64,64,.7)'; c.lineWidth = 2; c.beginPath(); c.moveTo(dx - 16, dy + 10); c.lineTo(dx + 16, dy - 10); c.stroke(); }
  }
  rtext(c, 'قبل نهاية السنة', x + 250, y + 54, 900, 32, '#ffd34d');
  c.restore();
}

// كارت الرقم «٢٥٪» بسهم نازل (غرافيكس الجدول)
function lossesCard(t) {
  // «خسائر» from words/s17.json — s=58.67
  if (t < 58.67 || t > 100.15) return;
  const o = seg(t, 58.67, 59.2) * (1 - seg(t, 99.4, 100.15));
  if (o <= 0.02) return;
  const c = uctx, x = 140, y = 250, w = 560, h = 300;
  c.save(); c.globalAlpha = o;
  c.shadowColor = 'rgba(0,0,0,.7)'; c.shadowBlur = 36; c.shadowOffsetY = 12;
  rrect(c, x, y, w, h, 18); c.fillStyle = 'rgba(6,22,16,.93)'; c.fill(); c.shadowColor = 'transparent';
  c.lineWidth = 2; c.strokeStyle = 'rgba(61,220,132,.6)'; c.stroke();
  rtext(c, 'خسائر الجيش قلت', x + w - 28, y + 58, 900, 36, '#e6ebf3');
  font(c, 900, 110); c.direction = 'rtl'; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillStyle = '#3ddc84'; c.fillText('٢٥٪', x + w / 2 + 60, y + 160);
  // سهم نازل بيترسم
  const k = E.out(seg(t, 58.67, 59.8));
  c.strokeStyle = '#3ddc84'; c.lineWidth = 10; c.lineCap = 'round';
  const ax = x + 110, ay = y + 105, bx = x + 110, by = y + 105 + 105 * k;
  c.beginPath(); c.moveTo(ax, ay); c.lineTo(bx, by); c.stroke();
  if (k > 0.85) { c.beginPath(); c.moveTo(bx - 24, by - 26); c.lineTo(bx, by); c.lineTo(bx + 24, by - 26); c.stroke(); }
  rtext(c, 'عن أربع شهور فاتت', x + w - 28, y + h - 30, 700, 28, '#8fd6ff');
  c.restore();
}

window.SCENE = {
  duration: 100.15,
  async init() {
    IMGS.peskov = await loadPortrait('دميتري-بيسكوف');
    IMGS.drapatyi = await loadPortrait('ميخايلو-دراباتي');
  },
  camera: cam,
  draw(t) {
    const post = {};

    // تمييز واحد بس كل كادر: روسيا في بند ١٧، أوكرانيا في بند ١٨
    if (t < 50.19) highlight(['Russia'], 0.16 * seg(t, 0, 1), 0.8 * seg(t, 0, 1));
    else highlight(['Ukraine'], 0.18 * seg(t, 50.19, 51.5), 0.85 * seg(t, 50.19, 51.5));

    // ============ بند ١٧: المفاوضات وقفت ============
    // «يوم» from words/s17.json — s=4.59
    if (t > 4.59 && t < 50.0) chip(uctx, 'الاثنين ٧ ديسمبر', 960, 205, { ax: 0.5, ay: 0.5, o: seg(t, 4.59, 5.1) * (1 - seg(t, 49.2, 50.0)), px: 30, color: '#ffd34d', bg: 'rgba(30,18,6,.88)', border: 'rgba(255,211,77,.45)' });

    emptyTable(t);
    calendar(t);

    // بورترية بيسكوف على اسمه
    // «ديمتري» from words/s17.json — s=20.05
    if (t > 20.05 && t < 50.0) {
      portrait('peskov', { x: 1480, y: 430, t, tin: 20.05, tout: 49.2, name: 'دميتري بيسكوف', role: 'المتحدث باسم الكرملين', img: IMGS.peskov, acc: '#1f6feb', anchor: P(MOSCOW) });
    }
    // «بس» from words/s17.json — s=23.91
    if (t > 23.91 && t < 50.0) chip(uctx, 'بدري نقول إن عملية التفاوض اتوقفت', 1480, 600, { ax: 0.5, ay: 0.5, o: seg(t, 23.91, 24.4) * (1 - seg(t, 49.2, 50.0)), px: 28, color: '#8fd6ff', bg: 'rgba(6,18,36,.88)', border: 'rgba(100,180,255,.45)' });

    label('moscow', MOSCOW, 'موسكو', t, 4.59, 50.0, { dy: -34, color: '#8fd6ff' });

    // ============ بند ١٨: خسائر أقل والجبهة ثابتة ============
    // «يوم» from words/s17.json — s=51.85
    if (t > 51.85) chip(uctx, 'الأحد ٦ ديسمبر', 960, 205, { ax: 0.5, ay: 0.5, o: seg(t, 51.85, 52.35) * (1 - seg(t, 99.4, 100.15)), px: 30, color: '#3ddc84', bg: 'rgba(6,22,16,.88)', border: 'rgba(61,220,132,.45)' });

    // بورترية دراباتي على اسمه
    // «ميخايلو» from words/s17.json — s=55.35
    if (t > 55.35) {
      portrait('drapatyi', { x: 1480, y: 430, t, tin: 55.35, tout: 99.4, name: 'ميخايلو دراباتي', role: 'قائد الجيش الأوكراني', img: IMGS.drapatyi, acc: '#3ddc84', anchor: P(KYIV) });
    }

    lossesCard(t);

    // خريطة الجبهة: خط الجبهة + نبضة كوستيانتينيفكا
    // «لسه» from words/s17.json — s=70.00
    if (t > 70.00) {
      const k = E.inOut(seg(t, 70.00, 72.5));
      const pts = [[37.35, 49.05], [37.62, 48.78], [37.7, 48.5], [37.95, 48.25], [38.25, 47.95]].map(P);
      const c = ctx; c.save(); c.globalAlpha = 0.95; c.strokeStyle = '#ff4040'; c.lineWidth = 5;
      c.setLineDash([14, 10]); c.lineDashOffset = -t * 24; c.shadowColor = '#ff4040'; c.shadowBlur = 14;
      c.beginPath();
      const total = pts.length - 1, upto = k * total;
      c.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) {
        if (upto >= i) c.lineTo(pts[i][0], pts[i][1]);
        else { const f = upto - (i - 1); c.lineTo(lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f)); break; }
      }
      c.stroke(); c.restore();
      pulse(KOSTYANTYNIVKA, t, { color: '#ff4040', r: 24, alpha: seg(t, 70.00, 70.6) });
      label('kostyant', KOSTYANTYNIVKA, 'كوستيانتينيفكا: أصعب نقطة في الجبهة', t, 70.00, 100.15, { dy: -52, color: '#ff8080', px: 28 });
    }

    // سياق الرقم من تحليل السكريبت
    // «رقم» from words/s17.json — s=76.58
    textCard(t, 76.58, 100.15, 140, 600, 720, 'مؤشر على الاتجاه', ['مش قياس دقيق — مفيش أرقام تحته'], '#8fd6ff');

    label('kyiv', KYIV, 'كييف', t, 51.85, 74.0, { dy: -34, color: '#3ddc84' });

    // ---------- الشريط السفلي (أقل من ٤٥ حرف) ----------
    // «وفي» from words/s17.json — s=0.00
    lower('l1', 'خبر', 'أوكرانيا | المفاوضات وقفت', t, 0.5, 28.49);
    // «التوقف» from words/s17.json — s=28.49
    lower('l2', 'تحليل', 'تعليق مش انهيار', t, 28.49, 50.19);
    // «وعلى» from words/s17.json — s=50.19
    lower('l3', 'خبر', 'أوكرانيا | الخسائر قلت ٢٥٪', t, 50.19, 93.55);
    // «يعني» from words/s17.json — s=93.55
    lower('l4', 'تحليل', 'الجبهة ثابتة مش متقدمة', t, 93.55, 100.15);

    section(t, 'أوكرانيا | المفاوضات والجبهة', '');
    bug(t, 'الأسبوع على الخريطة | ١٠ ديسمبر ٢٠٢٦');
    attribution();
    return post;
  },
};
})();

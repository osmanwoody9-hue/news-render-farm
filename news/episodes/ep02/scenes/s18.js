// الحلقة ٢ — المشهد ١٨: أمريكا — الفيدرالي والبيت الأبيض (بند ١٩+٢٠)
// t=0 هو الثانية 1466.47 في التسجيل («وفي واشنطن، يوم الأربعاء ٩ ديسمبر...»). التوقيتات من words/s18.json.
// جدول المؤثرات: كارت داكن الرقم بينط ٣.٧٥٪ لـ٤٪ بسهم طالع وخط بيطلع وكليك + بورتريه وارش (١٩)؛
// بورتريهات والتز وزاكاريا + كارت «٥ أيام في المنصب» (٢٠).
(() => {
const DC = [-77.04, 38.90]; // واشنطن
const IMGS = {};

const cam = camPath([
  { t: 0,     c: [-84, 39], z: 4.0, p: 0,  b: 0 },
  { t: 4,     c: DC,        z: 6.2, p: 12, b: -4, ease: E.inOut },
  { t: 34,    c: DC,        z: 6.2, p: 12, b: 2,  ease: E.lin },
  { t: 44,    c: DC,        z: 5.6, p: 10, b: 6,  ease: E.inOut },
  { t: 71.86, c: [-80, 39], z: 4.6, p: 4,  b: 10, ease: E.inOut },
]);

// كارت الفايدة الداكن: الرقم بينط من ٣.٧٥٪ لـ٤٪، سهم طالع، خط بيطلع
// الأرقام من تأكيد جدول المؤثرات: النطاق طلع ربع نقطة لـ٤–٤.٢٥٪، الحد الأدنى من ٣.٧٥٪ لـ٤٪.
function rateCard(t) {
  // «الفدرال» from words/s18.json — s=3.40 (السكريبت: «الفيدرالي الأمريكي رفع الفايدة»)
  if (t < 3.40 || t > 37.68) return;
  const o = seg(t, 3.40, 3.95) * (1 - seg(t, 36.9, 37.68));
  if (o <= 0.02) return;
  const c = uctx, x = 140, y = 250, w = 780, h = 470;
  c.save(); c.globalAlpha = o;
  c.shadowColor = 'rgba(0,0,0,.8)'; c.shadowBlur = 44; c.shadowOffsetY = 14;
  rrect(c, x, y, w, h, 20); c.fillStyle = 'rgba(3,5,9,.96)'; c.fill(); c.shadowColor = 'transparent';
  c.lineWidth = 2; c.strokeStyle = 'rgba(255,211,77,.6)'; c.stroke();
  rtext(c, '٩ ديسمبر: رفع الفايدة', x + w - 32, y + 62, 900, 40, '#ffd34d');
  // الرقم بينط: ٣.٧٥٪ ثابتة وبعدين ٤٪ بتطلع مكانها
  const k = E.outBack(seg(t, 5.14, 6.10)); // «رفع» s=5.14
  font(c, 900, 96); c.direction = 'rtl'; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillStyle = 'rgba(230,235,243,.55)';
  c.fillText('٣.٧٥٪', x + w - 215, y + 175);
  c.fillStyle = '#ffd34d';
  c.fillText('←', x + w / 2, y + 175);
  c.save();
  c.translate(x + 205, y + 175 + (1 - k) * 46);
  c.scale(0.7 + 0.3 * k, 0.7 + 0.3 * k);
  c.globalAlpha = o * seg(t, 5.14, 5.6);
  c.fillStyle = '#3ddc84'; c.fillText('٤٪', 0, 0);
  c.restore();
  // خط بيطلع + سهم طالع
  const lk = E.inOut(seg(t, 5.14, 8.0));
  const gx = x + 90, gy = y + 400, gw = w - 180, gh = 105;
  c.strokeStyle = 'rgba(230,235,243,.25)'; c.lineWidth = 2;
  c.beginPath(); c.moveTo(gx, gy - gh); c.lineTo(gx, gy); c.lineTo(gx + gw, gy); c.stroke();
  c.strokeStyle = '#3ddc84'; c.lineWidth = 6; c.lineCap = 'round'; c.shadowColor = '#3ddc84'; c.shadowBlur = 14;
  c.beginPath(); c.moveTo(gx + 20, gy - 12);
  c.lineTo(gx + 20 + (gw - 90) * lk, gy - 12 - (gh - 30) * lk);
  c.stroke(); c.shadowColor = 'transparent';
  if (lk > 0.9) {
    const ex = gx + gw - 70, ey = gy - gh + 24;
    c.beginPath(); c.moveTo(ex - 30, ey + 4); c.lineTo(ex, ey); c.lineTo(ex - 4, ey + 30); c.stroke();
  }
  rtext(c, 'النطاق: ٤–٤.٢٥٪', x + w - 32, y + 272, 800, 34, '#8fd6ff');
  c.restore();
}

window.SCENE = {
  duration: 71.86,
  async init() {
    IMGS.warsh = await loadPortrait('كيفن-وارش');
    IMGS.waltz = await loadPortrait('مايك-والتز');
    IMGS.zakaria = await loadPortrait('كاتي-زاكاريا');
  },
  camera: cam,
  draw(t) {
    const post = {};
    highlight(['United States'], 0.16 * seg(t, 0, 1) * (1 - seg(t, 70.5, 71.86)), 0.8 * seg(t, 0, 1) * (1 - seg(t, 70.5, 71.86)));

    // ============ بند ١٩: الفيدرالي رفع الفايدة رغم ترامب ============
    rateCard(t);

    // بورتريه وارش على اسمه
    // «كيفين» from words/s18.json — s=12.61
    if (t > 12.61 && t < 37.68) {
      portrait('warsh', { x: 1480, y: 430, t, tin: 12.61, tout: 36.9, name: 'كيفن وارش', role: 'رئيس الفيدرالي', img: IMGS.warsh, acc: '#ffd34d', anchor: P(DC) });
    }
    // تحليل على الشاشة في السكريبت
    // «والاشارة» from words/s18.json — s=24.20
    if (t > 24.20 && t < 37.68) chip(uctx, 'الإشارة أهم من القرار', 1480, 600, { ax: 0.5, ay: 0.5, o: seg(t, 24.20, 24.7) * (1 - seg(t, 36.9, 37.68)), px: 30, color: '#8fd6ff', bg: 'rgba(6,18,36,.88)', border: 'rgba(100,180,255,.45)' });
    // «سعر» from words/s18.json — s=34.32
    if (t > 34.32 && t < 37.68) chip(uctx, 'سعر الدولار، وتكلفة الاقتراض', 530, 800, { ax: 0.5, ay: 0.5, o: seg(t, 34.32, 34.8) * (1 - seg(t, 36.9, 37.68)), px: 28, color: '#ffd34d', bg: 'rgba(30,18,6,.88)', border: 'rgba(255,211,77,.45)' });

    // ============ بند ٢٠: متحدث جديد للبيت الأبيض ============
    // «يوم» from words/s18.json — s=38.96
    if (t > 38.96) chip(uctx, 'الجمعة ٤ ديسمبر', 960, 205, { ax: 0.5, ay: 0.5, o: seg(t, 38.96, 39.45) * (1 - seg(t, 71.0, 71.86)), px: 30, color: '#8fd6ff', bg: 'rgba(6,18,36,.88)', border: 'rgba(100,180,255,.45)' });

    // بورتريهات والتز وزاكاريا مع جملة الجدول
    // «ترامب» from words/s18.json — s=40.44
    if (t > 40.44) {
      portrait('waltz', { x: 1420, y: 360, t, tin: 40.44, tout: 71.0, name: 'مايك والتز', role: 'متحدث باسم البيت الأبيض', img: IMGS.waltz, acc: '#1f6feb', anchor: P(DC) });
      portrait('zakaria', { x: 1420, y: 560, t, tin: 40.44, tout: 71.0, name: 'كاتي زاكاريا', role: 'خرجت في أكتوبر', img: IMGS.zakaria, acc: '#ffd34d' });
    }

    // كارت «٥ أيام في المنصب»
    // «بعد» from words/s18.json — s=50.80
    if (t > 50.80) {
      const o = seg(t, 50.80, 51.35) * (1 - seg(t, 71.0, 71.86));
      const c = uctx, x = 140, y = 330, w = 620, h = 300;
      c.save(); c.globalAlpha = o;
      c.shadowColor = 'rgba(0,0,0,.7)'; c.shadowBlur = 36; c.shadowOffsetY = 12;
      rrect(c, x, y, w, h, 18); c.fillStyle = 'rgba(8,14,24,.93)'; c.fill(); c.shadowColor = 'transparent';
      c.lineWidth = 2; c.strokeStyle = 'rgba(255,211,77,.6)'; c.stroke();
      font(c, 900, 120); c.direction = 'rtl'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillStyle = '#ffd34d'; c.fillText('٥ أيام', x + w / 2, y + 115);
      rtext(c, 'في المنصب', x + w - 32, y + 225, 900, 42, '#e6ebf3');
      rtext(c, 'كاتي زاكاريا — خرجت في أكتوبر', x + w - 32, y + h - 32, 700, 27, '#8fd6ff');
      c.restore();
    }

    label('dc', DC, 'واشنطن', t, 37.68, 71.86, { dy: -34, color: '#8fd6ff' });

    // ---------- الشريط السفلي (أقل من ٤٥ حرف) ----------
    // «وفي» from words/s18.json — s=0.00
    lower('l1', 'خبر', '٩ ديسمبر | الفيدرالي رفع الفايدة', t, 0.5, 24.20);
    // «والاشارة» from words/s18.json — s=24.20
    lower('l2', 'تحليل', 'الإشارة أهم من القرار', t, 24.20, 37.68);
    // «وقبلها» from words/s18.json — s=37.68
    lower('l3', 'خبر', '٤ ديسمبر | والتز مكان زاكاريا', t, 37.68, 67.19);
    // «يعني» from words/s18.json — s=67.19
    lower('l4', 'تحليل', 'صوت مش سياسة', t, 67.19, 71.86);

    section(t, 'أمريكا | الفيدرالي والبيت الأبيض', '');
    bug(t, 'الأسبوع على الخريطة | ١٠ ديسمبر ٢٠٢٦');
    attribution();
    return post;
  },
};
})();

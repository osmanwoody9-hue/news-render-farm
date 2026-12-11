// الحلقة ٢ — المشهد ٠٨: ليبيا — ضمانات بنغازي (البند ٧)
// t=0 هو الثانية 475.55 في التسجيل ("وفي الشرق الليبي، يوم السبت ٥ ديسمبر..."). التوقيتات من words/s08.json.
// الصورة الحقيقية: item-07-benghazi-naval-base-satellite-01.jpg — المصدر: فانتور عبر أسوشيتد برس.
// البورتريه: صدام حفتر من ملف الوجوه (قرار — مفيش صف بورتريه في الجدول، بس الخطة طلبت كارت اسم/دور على الأقل).
(() => {
const BENGHAZI = [20.06, 32.11];
const ROME = [12.5, 41.9];
const PHOTO = '/news/library/photos/item-07-benghazi-naval-base-satellite-01.jpg';

const cam = camPath([
  { t: 0,     c: [16, 36],    z: 4.5, p: 0,  b: 0 },
  { t: 3,     c: BENGHAZI,    z: 8.0, p: 15, b: 0,  ease: E.inOut },
  { t: 18,    c: BENGHAZI,    z: 8.0, p: 15, b: 0,  ease: E.lin },
  { t: 20,    c: [16, 36.5],  z: 5.0, p: 10, b: 0,  ease: E.inOut },
  { t: 46.85, c: [16, 36.5],  z: 5.0, p: 8,  b: 2,  ease: E.lin },
]);

const photos = {};
const IMGS = {};
function photoCard(t, tin, tout, img, x, y, w, h, caption) {
  if (!img || t < tin || t > tout + 0.4) return;
  const o = seg(t, tin, tin + 0.5) * (1 - seg(t, tout, tout + 0.4));
  if (o <= 0.02) return;
  const c = uctx;
  c.save(); c.globalAlpha = o;
  c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 30; c.shadowOffsetY = 10;
  rrect(c, x, y, w, h, 16); c.fillStyle = 'rgba(8,12,20,.92)'; c.fill(); c.shadowColor = 'transparent';
  c.lineWidth = 1.5; c.strokeStyle = 'rgba(255,255,255,.2)'; c.stroke();
  const iw = w - 24, ih = h - 100;
  const sc = Math.max(iw / img.width, ih / img.height);
  const dw = img.width * sc, dh = img.height * sc;
  c.save(); rrect(c, x + 12, y + 12, iw, ih, 10); c.clip();
  c.drawImage(img, x + 12 + (iw - dw) / 2, y + 12 + (ih - dh) / 2, dw, dh); c.restore();
  font(c, 700, 26); c.direction = 'rtl'; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillStyle = '#fff'; c.fillText(caption, x + w / 2, y + h - 48);
  c.restore();
}

window.SCENE = {
  duration: 46.85,
  async init() {
    photos.base = await loadImg(PHOTO);
    IMGS.saddam = await loadPortrait('صدام-حفتر');
  },
  camera: cam,
  draw(t) {
    const post = {};

    // ---------- التمييز: ليبيا ----------
    const hl = seg(t, 0, 1) * (1 - seg(t, 45.5, 46.85));
    highlight(['Libya'], 0.15 * hl, 0.8 * hl);

    // ---------- كارت التاريخ ----------
    // «يوم» from words/s08.json — s=1.29
    if (t > 1.29 && t < 3.0) {
      const o = seg(t, 1.29, 1.8) * (1 - seg(t, 2.5, 3.0));
      chip(uctx, 'بنغازي — ٥ ديسمبر', 200, 230, { ax: 0, ay: 0.5, o, px: 30, color: '#fff', bg: 'rgba(8,14,24,.78)', border: 'rgba(255,255,255,.22)' });
    }

    // ---------- بورتريه صدام حفتر ----------
    // «صدام» from words/s08.json — s=3.15
    // x=1400 عشان ليبل بنغازي (نص الشاشة) يفضل باين
    portrait('saddam', { x: 1400, y: 420, t, tin: 3.15, tout: 14.31,
      name: 'صدام حفتر', role: 'نائب القائد العام للجيش الليبي',
      tag: 'ضمانات دولية', img: IMGS.saddam, anchor: P(BENGHAZI) });

    // ---------- صورة القاعدة البحرية (قمر صناعي) ----------
    // «الهجوم» (Whisper: «الهجوم اللي ضرب صفر روسية») from words/s08.json — s=14.51
    photoCard(t, 14.51, 19.15, photos.base, 1060, 280, 640, 460, 'الهجوم اللي ضرب سفن روسية في قاعدة بنغازي البحرية');
    credit(t, 'صورة: فانتور عبر أسوشيتد برس', 14.51, 19.15);

    // ---------- خط بنغازي–روما ----------
    // «الكلام» (Whisper: «الكلام جي في روما») from words/s08.json — s=19.35
    if (t > 19.35 && t < 41) {
      const o = seg(t, 19.35, 19.9) * (1 - seg(t, 40, 41));
      const k = seg(t, 19.35, 21.2);
      arc(BENGHAZI, ROME, k, { color: '#8fd6ff', width: 4, dash: [10, 8], head: true, alpha: o });
      pulse(ROME, t, { r: 30, color: '#8fd6ff', alpha: o, period: 2.0 });
    }
    label('benghazi', BENGHAZI, 'بنغازي', t, 3, 46.85, { dy: -46 });
    label('rome', ROME, 'روما', t, 19.35, 46.85, { dy: -46 });

    // ---------- شرائط الخبر ----------
    lower('l1', 'خبر', 'ليبيا | الشرق يبحث عن غطاء دولي', t, 1.0, 23);
    // «طلب» from words/s08.json — s=24.77
    lower('l2', 'تحليل', 'الشرق بيدور على غطاء أوروبي', t, 24.77, 40);

    section(t, 'ليبيا | ضمانات بنغازي', '');
    bug(t, 'الأسبوع على الخريطة | ١٠ ديسمبر ٢٠٢٦');
    attribution();
    return post;
  },
};
})();

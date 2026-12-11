// الحلقة ٢ — المشهد ٠٧: ليبيا — القاهرة توسّع (البند ٦)
// t=0 هو الثانية 420.60 في التسجيل ("في ليبيا، القاهرة كانت بتشتغل في صمت..."). التوقيتات من words/s07.json.
// الصورة الحقيقية: item-06-egypt-embassy-tripoli-01.jpg — المصدر: الوفد.
(() => {
const CAIRO = [31.24, 30.04];
const TRIPOLI = [13.19, 32.89];
const BENGHAZI = [20.06, 32.11];
const PHOTO = '/news/library/photos/item-06-egypt-embassy-tripoli-01.jpg';

const cam = camPath([
  { t: 0,     c: [20, 28],    z: 4.5, p: 0,  b: 0 },
  { t: 5,     c: CAIRO,        z: 7.0, p: 15, b: 0,  ease: E.inOut },
  { t: 24,    c: [22, 29],     z: 5.0, p: 10, b: 0,  ease: E.inOut },
  { t: 54.95, c: [22, 29],     z: 5.0, p: 8,  b: 2,  ease: E.lin },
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
  duration: 54.95,
  async init() {
    photos.embassy = await loadImg(PHOTO);
    IMGS.takala = await loadPortrait('محمد-تكالة');
    IMGS.dbeibeh = await loadPortrait('عبد-الحميد-الدبيبة');
  },
  camera: cam,
  draw(t) {
    const post = {};

    // ---------- التمييز: ليبيا + مصر ----------
    const hl = seg(t, 0, 1) * (1 - seg(t, 53.5, 54.95));
    highlight(['Libya', 'Egypt'], 0.15 * hl, 0.8 * hl);

    // ---------- كارت التاريخ ----------
    // «يوم» from words/s07.json — s=4.66
    if (t > 4.66 && t < 6.3) {
      const o = seg(t, 4.66, 5.2) * (1 - seg(t, 5.8, 6.3));
      chip(uctx, 'القاهرة — ٧ ديسمبر: محمد تكالة', 200, 230, { ax: 0, ay: 0.5, o, px: 30, color: '#fff', bg: 'rgba(8,14,24,.78)', border: 'rgba(255,255,255,.22)' });
    }
    // «وقبله» from words/s07.json — s=14.06
    if (t > 14.06 && t < 21) {
      const o = seg(t, 14.06, 14.6) * (1 - seg(t, 20.4, 21));
      chip(uctx, 'قبله: عبد الحميد الدبيبة', 200, 230, { ax: 0, ay: 0.5, o, px: 30, color: '#fff', bg: 'rgba(8,14,24,.78)', border: 'rgba(255,255,255,.22)' });
    }

    // ---------- البورتريهان: تكالة + الدبيبة (الاتنين اتقابلوا في القاهرة) ----------
    // «محمد» (Whisper: «محمد تكالا») from words/s07.json — s=6.55
    portrait('takala', { x: 660, y: 420, t, tin: 6.55, tout: 21.0,
      name: 'محمد تكالة', role: 'رئيس المجلس الأعلى للدولة الليبي',
      img: IMGS.takala, anchor: P(CAIRO) });
    // «وقبله» from words/s07.json — s=14.06
    portrait('dbeibeh', { x: 1260, y: 420, t, tin: 14.06, tout: 21.0,
      name: 'عبد الحميد الدبيبة', role: 'رئيس حكومة الوحدة الوطنية',
      img: IMGS.dbeibeh, anchor: P(CAIRO) });

    // ---------- صورة السفارة ----------
    // «اتفتح» from words/s07.json — s=21.20
    photoCard(t, 21.20, 25.46, photos.embassy, 1180, 280, 560, 400, 'السفارة المصرية في طرابلس اتفتحت تاني');
    credit(t, 'صورة: الوفد', 21.20, 25.46);

    // ---------- خطوط القاهرة–طرابلس وبنغازي ----------
    // «مصر» from words/s07.json — s=25.66
    if (t > 25.66 && t < 51) {
      const o = seg(t, 25.66, 26.2) * (1 - seg(t, 50, 51));
      const k = seg(t, 25.66, 27.5);
      arc(CAIRO, TRIPOLI, k, { color: '#8fd6ff', width: 4, dash: [10, 8], head: true, alpha: o });
      arc(CAIRO, BENGHAZI, k, { color: '#ffd34d', width: 4, dash: [10, 8], head: true, alpha: o });
      pulse(TRIPOLI, t, { r: 30, color: '#8fd6ff', alpha: o, period: 2.0 });
      pulse(BENGHAZI, t, { r: 30, color: '#ffd34d', alpha: o, period: 2.0 });
    }
    label('tripoli', TRIPOLI, 'طرابلس', t, 25.66, 54.95, { dy: -46 });
    label('benghazi', BENGHAZI, 'بنغازي', t, 25.66, 54.95, { dy: -46 });
    // (مفيش ليبل «القاهرة» هنا — البورتريهان مغطيين نص الشاشة من 6.55 لـ 21.0، والمدينة مكتوبة في التشيب)

    // ---------- شرائط الخبر ----------
    lower('l1', 'خبر', 'ليبيا | القاهرة تتكلم مع الطرفين', t, 1.0, 31);
    // «القاهرة» from words/s07.json — s=32.33
    lower('l2', 'تحليل', 'القاهرة على الطاولتين', t, 32.33, 48);

    section(t, 'ليبيا | القاهرة توسّع', '');
    bug(t, 'الأسبوع على الخريطة | ١٠ ديسمبر ٢٠٢٦');
    attribution();
    return post;
  },
};
})();

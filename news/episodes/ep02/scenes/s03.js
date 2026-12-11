// الحلقة ٢ — المشهد ٠٣: السودان — الدمازين إنسانياً (البند ٢)
// t=0 هو الثانية 101.31 في التسجيل ("وبعد تالت أيام، يوم الخميس ١٠ ديسمبر..."). التوقيتات من words/s03.json.
// الصورة الحقيقية: item-02-damazin-msf-shelter-01.jpg — المصدر: أطباء بلا حدود (MSF).
(() => {
const DAMAZIN = [34.36, 11.79];
const PHOTO = '/news/library/photos/item-02-damazin-msf-shelter-01.jpg';

const cam = camPath([
  { t: 0,     c: DAMAZIN,       z: 7.5, p: 15, b: 0 },
  { t: 42.87, c: [34.4, 11.7],  z: 8.0, p: 18, b: -3, ease: E.lin },
]);

const photos = {};
// كارت صورة حقيقية: الصورة + جملة مكتوبة عليها (من عمود «على الشاشة»)
function photoCard(t, tin, tout, img, x, y, w, h, caption) {
  if (!img || t < tin || t > tout + 0.4) return;
  const o = seg(t, tin, tin + 0.5) * (1 - seg(t, tout, tout + 0.4));
  if (o <= 0.02) return;
  const c = uctx;
  c.save(); c.globalAlpha = o;
  c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 30; c.shadowOffsetY = 10;
  rrect(c, x, y, w, h, 16); c.fillStyle = 'rgba(8,12,20,.92)'; c.fill(); c.shadowColor = 'transparent';
  c.lineWidth = 1.5; c.strokeStyle = 'rgba(255,255,255,.2)'; c.stroke();
  const iw = w - 24, ih = h - 110;
  const sc = Math.max(iw / img.width, ih / img.height);
  const dw = img.width * sc, dh = img.height * sc;
  c.save(); rrect(c, x + 12, y + 12, iw, ih, 10); c.clip();
  c.drawImage(img, x + 12 + (iw - dw) / 2, y + 12 + (ih - dh) / 2, dw, dh); c.restore();
  font(c, 700, 28); c.direction = 'rtl'; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillStyle = '#fff'; c.fillText(caption, x + w / 2, y + h - 52);
  c.restore();
}

window.SCENE = {
  duration: 42.87,
  async init() { photos.damazin = await loadImg(PHOTO); },
  camera: cam,
  draw(t) {
    const post = {};

    label('damazin', DAMAZIN, 'الدمازين', t, 0.5, 42.87, { dy: -46 });

    // ---------- كارت التاريخ ----------
    // «يوم» from words/s03.json — s=1.58
    if (t > 1.58 && t < 9) {
      const o = seg(t, 1.58, 2.1) * (1 - seg(t, 8.2, 9));
      chip(uctx, 'الدمازين — ١٠ ديسمبر', 200, 230, { ax: 0, ay: 0.5, o, px: 30, color: '#fff', bg: 'rgba(8,14,24,.78)', border: 'rgba(255,255,255,.22)' });
    }
    // «منظمة» from words/s03.json — s=3.06
    if (t > 3.06 && t < 9) {
      const o = seg(t, 3.06, 3.6) * (1 - seg(t, 8.2, 9));
      chip(uctx, 'أطباء بلا حدود من جوه المدينة', 200, 300, { ax: 0, ay: 0.5, o, px: 28, color: '#8fd6ff', bg: 'rgba(6,18,30,.82)', border: 'rgba(100,180,255,.4)' });
    }

    // ---------- كارت البرد: صورة حقيقية ----------
    // «البرد» from words/s03.json — s=9.48
    photoCard(t, 9.48, 42.87, photos.damazin, 1060, 270, 660, 480, 'البرد بيدخل في العضم، والتراب بقى فراشهم');
    // «البرد» from words/s03.json — s=9.48
    credit(t, 'صورة: أطباء بلا حدود (MSF)', 9.48, 42.87);

    // ---------- كارت المية ----------
    // «والمية» (Whisper: «والميا») from words/s03.json — s=12.96
    if (t > 12.96 && t < 16.5) {
      const o = seg(t, 12.96, 13.5) * (1 - seg(t, 15.8, 16.5));
      chip(uctx, 'المية مش كفاية للشرب', 200, 370, { ax: 0, ay: 0.5, o, px: 30, color: '#8fd6ff', bg: 'rgba(6,18,30,.82)', border: 'rgba(100,180,255,.4)' });
    }

    // ---------- كارت المساعدات بطيئة والقتال بيتوسع ----------
    // «والمساعدات» from words/s03.json — s=16.88
    if (t > 16.88 && t < 20.5) {
      const o = seg(t, 16.88, 17.4) * (1 - seg(t, 19.8, 20.5));
      chip(uctx, 'المساعدات بتوصل ببطء — والقتال بيتوسع بسرعة', 200, 450, { ax: 0, ay: 0.5, o, px: 26, color: '#ffd34d', bg: 'rgba(30,18,6,.82)', border: 'rgba(255,211,77,.4)' });
    }

    // ---------- شرائط الخبر ----------
    lower('l1', 'خبر', 'السودان | الدمازين: نزوح وبرد ومساعدات بطيئة', t, 1.0, 16.0);
    // «البيان» from words/s03.json — s=20.65
    lower('l2', 'تحليل', 'نزوح + برد + مية = أزمة صحة', t, 20.65, 35);

    section(t, 'السودان | الدمازين إنسانياً', '');
    bug(t, 'الأسبوع على الخريطة | ١٠ ديسمبر ٢٠٢٦');
    attribution();
    return post;
  },
};
})();

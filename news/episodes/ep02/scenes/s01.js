// الحلقة ٢ — المشهد ٠١: افتتاحية الأسبوع
// t=0 هو الثانية 0.00 في التسجيل ("الأسبوع ده بدأ بتهديد..."). التوقيتات من words/s01.json.
// جدول المؤثرات مفيهوش صفوف للافتتاحية؛ العناصر من النص المنطوق + الخطة + كارت الكنيست (knesset-note.md).
(() => {
const RIYADH = [46.68, 24.71];
const JERUSALEM = [35.22, 31.78];
const DAMAZIN = [34.36, 11.79];
const CAIRO = [31.24, 30.04];

const cam = camPath([
  { t: 0,    c: [32, 30],        z: 3.2, p: 0,  b: 0 },
  { t: 4.5,  c: RIYADH,          z: 5.5, p: 10, b: 0,  ease: E.inOut },
  { t: 19.5, c: JERUSALEM,       z: 6.0, p: 15, b: 0,  ease: E.inOut },
  { t: 22.8, c: DAMAZIN,         z: 6.0, p: 15, b: 0,  ease: E.inOut, dip: 0.6 },
  { t: 25.5, c: CAIRO,           z: 5.5, p: 10, b: 0,  ease: E.inOut },
  { t: 39.23, c: [31.5, 30.2],   z: 5.2, p: 8,  b: 2,  ease: E.lin },
]);

// كارت تنويه داكن في نص الشاشة (نص knesset-note.md حرفياً)
function noticeCard(t, tin, tout, title, body) {
  if (t < tin || t > tout + 0.4) return;
  const o = seg(t, tin, tin + 0.5) * (1 - seg(t, tout, tout + 0.4));
  if (o <= 0.02) return;
  const c = uctx, w = 1100, h = 250, x = 120, y = 600; // أسفل الشمال — النبضة والليبل بتاع القدس (نص الشاشة) يفضلوا باينين
  c.save(); c.globalAlpha = o;
  c.shadowColor = 'rgba(0,0,0,.7)'; c.shadowBlur = 40; c.shadowOffsetY = 12;
  const g = c.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, 'rgba(20,26,40,.95)'); g.addColorStop(1, 'rgba(8,12,22,.95)');
  rrect(c, x, y, w, h, 18); c.fillStyle = g; c.fill(); c.shadowColor = 'transparent';
  c.lineWidth = 2; c.strokeStyle = 'rgba(255,211,77,.55)'; c.stroke();
  c.fillStyle = '#c8102e'; c.fillRect(x, y, 12, h);
  font(c, 900, 40); c.direction = 'rtl'; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillStyle = '#ffd34d'; c.fillText(title, x + w / 2, y + 62);
  font(c, 700, 30); c.fillStyle = '#fff';
  c.fillText(body, x + w / 2, y + 150);
  c.restore();
}

window.SCENE = {
  duration: 39.23,
  camera: cam,
  draw(t) {
    const post = {};

    // ---------- خط زمني صغير أعلى الشاشة ----------
    // «الأسبوع ده بدأ» from words/s01.json — s=0.00
    if (t < 38) {
      const o = seg(t, 0, 0.7) * (1 - seg(t, 37, 38));
      chip(uctx, '٥–١٠ ديسمبر ٢٠٢٦', 960, 150, { ax: 0.5, ay: 0.5, o, px: 30, color: '#fff', bg: 'rgba(8,14,24,.78)', border: 'rgba(255,255,255,.22)' });
    }

    // ---------- نبضة الرياض: تهديد الحوثي ----------
    // «يحيى» (Whisper: «يحيا») from words/s01.json — s=7.34
    if (t > 7.34 && t < 21) {
      pulse(RIYADH, t, { r: 42, color: '#ff2d2d', alpha: seg(t, 7.34, 8) * (1 - seg(t, 20, 21)), period: 1.6 });
    }
    label('riyadh', RIYADH, 'الرياض', t, 7.34, 21, { dy: -46 });
    // «هيدربوا» from words/s01.json — s=9.86
    if (t > 9.86 && t < 21) {
      const o = seg(t, 9.86, 10.4) * (1 - seg(t, 20, 21));
      chip(uctx, 'تهديد: برج الفيصلية وأرامكو', 960, 640, { ax: 0.5, ay: 0.5, o, px: 30, color: '#ff9999', bg: 'rgba(30,6,6,.82)', border: 'rgba(255,100,100,.4)' });
    }
    // «اتهزوا» from words/s01.json — s=20.20 — اهتزاز خفيف للبرجين
    if (t >= 20.20 && t < 20.9) {
      const a = 5 * (1 - seg(t, 20.20, 20.9));
      post.shake = [noise1(t * 40, 3) * a, noise1(t * 40, 9) * a];
    }

    // ---------- نبضة القدس: تغيير الحكومة + كارت الكنيست ----------
    // «الكنيست» (Whisper: «الكنيسة») from words/s01.json — s=22.30
    if (t > 22.30 && t < 25) {
      pulse(JERUSALEM, t, { r: 42, color: '#ff2d2d', alpha: seg(t, 22.30, 22.9) * (1 - seg(t, 24.2, 25)), period: 1.6 });
    }
    label('jerusalem', JERUSALEM, 'القدس', t, 22.30, 25, { dy: -46 });
    noticeCard(t, 22.30, 27.4, 'تحديث بعد التسجيل',
      'الكنيست وافق على حكومة آيزنكوت يوم ١٠ ديسمبر — ٥٨ مع، ٥٠ ضد، ١١ امتناع'); // بيختفي قبل تشيب القاهرة (27.90)

    // ---------- نبضة الدمازين: جبهة جديدة ----------
    // «والجيش» from words/s01.json — s=24.66
    if (t > 24.66 && t < 28.5) {
      pulse(DAMAZIN, t, { r: 42, color: '#ff2d2d', alpha: seg(t, 24.66, 25.2) * (1 - seg(t, 27.8, 28.5)), period: 1.6 });
    }
    label('damazin', DAMAZIN, 'الدمازين', t, 24.66, 28.5, { dy: -46 });

    // ---------- نبضة القاهرة: ذهب + ليبيا ----------
    // «ومصر» from words/s01.json — s=27.90
    if (t > 27.90 && t < 32) {
      pulse(CAIRO, t, { r: 42, color: '#e8c35a', alpha: seg(t, 27.90, 28.5) * (1 - seg(t, 31, 32)), period: 1.6 });
    }
    label('cairo', CAIRO, 'القاهرة', t, 27.90, 32, { dy: -46 });
    if (t > 27.90 && t < 32) {
      const o = seg(t, 27.90, 28.5) * (1 - seg(t, 31, 32));
      chip(uctx, 'بلوكات ذهب • طرابلس وبنغازي', 960, 700, { ax: 0.5, ay: 0.5, o, px: 30, color: '#ffd34d', bg: 'rgba(30,18,6,.82)', border: 'rgba(255,211,77,.4)' });
    }

    // ---------- شريط الخبر ----------
    // «الأسبوع ده بدأ» from words/s01.json — s=0.00
    lower('l1', 'خبر', 'افتتاحية | أسبوع بدأ بتهديد وخلص بتنفيذ', t, 0.5, 12);

    section(t, 'افتتاحية الأسبوع', '');
    bug(t, 'الأسبوع على الخريطة | ١٠ ديسمبر ٢٠٢٦');
    attribution();
    return post;
  },
};
})();

// الحلقة ٢ — المشهد ١٥: اليمن — التهديد اللي قالته الحلقة الأولى اتنفّذ (البند ١٤، ٥ خطوات)
// t=0 هو الثانية 1104.38 في التسجيل ("وهنا نرجع لليمن..."). التوقيتات من words/s15.json.
// الصور الحقيقية من news/library/photos (قبل/بعد البرجين) بالمصدر على الشاشة.
(() => {
const SANAA = [44.21, 15.35];
const RIYADH = [46.68, 24.71];
const KHAMIS = [42.73, 18.30];   // خميس مشيط
const SAADAH = [43.76, 16.94];
const TAIZ = [44.02, 13.58];
const HODEIDAH = [42.95, 14.80];
const FARASAN = [41.67, 16.72];  // جزر فرسان
const IMGS = {};
const photos = {};

const cam = camPath([
  { t: 0,      c: [44.5, 20.5], z: 4.6, p: 6,  b: 0 },
  { t: 18,     c: RIYADH,        z: 7.0, p: 16, b: -4, ease: E.inOut },
  { t: 61,     c: RIYADH,        z: 7.2, p: 18, b: -6, ease: E.lin },
  { t: 67,     c: KHAMIS,        z: 7.2, p: 16, b: 0,  ease: E.inOut },
  { t: 84,     c: RIYADH,        z: 6.6, p: 12, b: 0,  ease: E.inOut },
  { t: 106,    c: [44.0, 15.8],  z: 5.6, p: 10, b: 4,  ease: E.inOut },
  { t: 148.4,  c: [44.0, 15.8],  z: 5.8, p: 8,  b: 6,  ease: E.lin },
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

// كارت صورة حقيقية: الصورة + جملة مكتوبة عليها (نمط s03)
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

// التايملاين: ٥ خطوات من عمود «على الشاشة» — كل خطوة على كلمة «الخطوة» بتاعتها
const STEPS = [
  { t: 18.58,  txt: '٥ ديسمبر: تهديد — برج الفيصلية ومقر أرامكو' },
  { t: 44.01,  txt: '٦ ديسمبر: ضربة على برج الفيصلية' },
  { t: 61.63,  txt: '٨ ديسمبر: خميس مشيط — ٤ مصابين' },
  { t: 92.53,  txt: 'ليلة ٨ إلى ٩ ديسمبر: برج المملكة — ١٣ مصاب' },
  { t: 103.71, txt: '٩ و١٠ ديسمبر: ١٣٣ غارة على صنعاء' },
];
function timeline(t) {
  const tin = STEPS[0].t, tout = 148.4;
  if (t < tin || t > tout) return;
  const o = seg(t, tin, tin + 0.5) * (1 - seg(t, 147.4, tout));
  if (o <= 0.02) return;
  const c = uctx, x = 150, y = 200, w = 600, rh = 62;
  let rowsFrac = 0;
  STEPS.forEach(s => { rowsFrac += seg(t, s.t, s.t + 0.5); });
  const h = 64 + rh * Math.max(1, rowsFrac) + 14; // اللوحة بتكبر مع كل خطوة بدل ما تبقى فاضية
  c.save(); c.globalAlpha = o;
  c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 28; c.shadowOffsetY = 10;
  rrect(c, x, y, w, h, 16); c.fillStyle = 'rgba(8,12,20,.9)'; c.fill(); c.shadowColor = 'transparent';
  c.lineWidth = 1.5; c.strokeStyle = 'rgba(255,211,77,.4)'; c.stroke();
  font(c, 900, 30); c.direction = 'rtl'; c.textAlign = 'right'; c.textBaseline = 'middle';
  c.fillStyle = '#ffd34d'; c.fillText('التهديد اتنفّذ — خمس خطوات', x + w - 26, y + 34);
  let active = 0;
  STEPS.forEach((s, i) => { if (t >= s.t) active = i; });
  STEPS.forEach((s, i) => {
    const oo = seg(t, s.t, s.t + 0.5);
    if (oo <= 0.02) return;
    const ry = y + 64 + i * rh;
    c.save(); c.globalAlpha = oo * (i === active ? 1 : 0.55);
    if (i === active) { rrect(c, x + 14, ry + 4, w - 28, rh - 8, 10); c.fillStyle = 'rgba(255,64,64,.16)'; c.fill(); }
    c.beginPath(); c.arc(x + w - 42, ry + rh / 2, 17, 0, 7);
    c.fillStyle = i === active ? '#ff4040' : 'rgba(255,255,255,.25)'; c.fill();
    font(c, 900, 24); c.textAlign = 'center'; c.fillStyle = '#fff';
    c.fillText(String(i + 1).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]), x + w - 42, ry + rh / 2 + 1);
    font(c, 700, 25); c.textAlign = 'right'; c.fillStyle = '#fff';
    c.fillText(s.txt, x + w - 74, ry + rh / 2);
    c.restore();
  });
  c.restore();
}

// كارت الرد: ١٣٣ غارة / ٥٩ قتيل وجريح بالمصدرين
function responseCard(t, tin, tout, t2) {
  if (t < tin || t > tout + 0.4) return;
  const o = seg(t, tin, tin + 0.5) * (1 - seg(t, tout, tout + 0.4));
  if (o <= 0.02) return;
  const c = uctx, x = 1160, y = 270, w = 620, h = 140 + 110 * seg(t, t2, t2 + 0.5); // بيكبر مع السطر التاني
  c.save(); c.globalAlpha = o;
  c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 30; c.shadowOffsetY = 10;
  const g = c.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, 'rgba(30,10,10,.94)'); g.addColorStop(1, 'rgba(12,6,8,.92)');
  rrect(c, x, y, w, h, 16); c.fillStyle = g; c.fill(); c.shadowColor = 'transparent';
  c.lineWidth = 1.5; c.strokeStyle = 'rgba(255,100,100,.5)'; c.stroke();
  c.direction = 'rtl'; c.textAlign = 'center'; c.textBaseline = 'middle';
  font(c, 900, 46); c.fillStyle = '#ff9999';
  c.fillText('١٣٣ غارة في ٢٤ ساعة', x + w / 2, y + 58);
  font(c, 600, 24); c.fillStyle = '#cfd6e4';
  c.fillText('على صنعاء — بحسب الحكومة اليمنية', x + w / 2, y + 108);
  const o2 = seg(t, t2, t2 + 0.5);
  if (o2 > 0.02) {
    c.save(); c.globalAlpha = o2;
    font(c, 900, 40); c.fillStyle = '#ffd34d';
    c.fillText('٥٩ قتيل وجريح', x + w / 2, y + 168);
    font(c, 600, 24); c.fillStyle = '#cfd6e4';
    c.fillText('في العاصمة — وزارة الصحة التابعة للحوثيين', x + w / 2, y + 214);
    c.restore();
  }
  c.restore();
}

window.SCENE = {
  duration: 148.4,
  async init() {
    await loadUnits();
    IMGS.saree = await loadPortrait('يحيى-سريع');
    photos.faisBefore = await loadImg('/news/library/photos/item-14-faisaliah-before-01.jpg');
    photos.faisAfter = await loadImg('/news/library/photos/item-14-faisaliah-after-02.jpg');
    photos.kingBefore = await loadImg('/news/library/photos/item-14-kingdom-before-01.jpg');
    photos.kingAfter = await loadImg('/news/library/photos/item-14-kingdom-after-01.jpg');
  },
  camera: cam,
  draw(t) {
    const post = {};
    const U = window.UNITS;

    // ---------- التمييز: السعودية + اليمن ----------
    const hl = seg(t, 0, 1) * (1 - seg(t, 147.2, 148.4));
    highlight(['Saudi Arabia', 'Yemen'], 0.16 * hl, 0.8 * hl);

    // ---------- من أول ثانية: ليبلات + تهديد الحلقة الأولى ----------
    label('riyadh', RIYADH, 'الرياض', t, 0.5, 61.4, { dy: -46, color: '#8fd6ff' });
    label('sanaa0', SANAA, 'صنعاء', t, 0.5, 18.4, { dy: -46 });
    // «والحوثيين» from words/s15.json — s=4.81
    if (t > 4.81 && t < 17.9) {
      const o = seg(t, 4.81, 5.3) * (1 - seg(t, 17.4, 17.9));
      chip(uctx, 'هددوا بضرب برج في الرياض ومقر أرامكو', 200, 230, { ax: 0, ay: 0.5, o, px: 28, color: '#ffd34d', bg: 'rgba(30,18,6,.85)', border: 'rgba(255,211,77,.4)' });
    }
    // «بضرب» from words/s15.json — s=6.57
    if (t > 6.57 && t < 18.4) {
      const k = E.inOut(seg(t, 6.57, 12.4));
      arc(SANAA, RIYADH, k, { color: '#ff4040', width: 4, dash: [10, 10], lift: 0.15, alpha: 1 - seg(t, 17.6, 18.4), glow: 8 });
    }
    // «برج» from words/s15.json — s=6.89
    if (t > 6.89 && t < 18.4) pulse(RIYADH, t, { r: 24, color: '#ff4040', period: 2.2 });
    // «الأسبوع» from words/s15.json — s=12.45
    if (t > 12.45 && t < 18.4) {
      const o = seg(t, 12.45, 12.9) * (1 - seg(t, 17.9, 18.4));
      chip(uctx, 'التهديد خرج من الكلام للتنفيذ', 200, 310, { ax: 0, ay: 0.5, o, px: 28, color: '#ff9999', bg: 'rgba(30,6,6,.85)', border: 'rgba(255,100,100,.4)' });
    }

    // ---------- التايملاين (الخطوات على كلمات «الخطوة»: 18.58 / 44.01 / 61.63 / 92.53 / 103.71) ----------
    timeline(t);

    // ---------- الخطوة ١: بورتريه يحيى سريع ----------
    // «يحيى» from words/s15.json — s=23.46
    portrait('saree', { x: 1420, y: 380, t, tin: 23.46, tout: 43.8,
      name: 'يحيى سريع', role: 'المتحدث العسكري',
      img: IMGS.saree, acc: '#ff4040' });

    // ---------- فرسان ----------
    // «صاروخ» from words/s15.json — s=36.59
    if (t > 36.59 && t < 40.7) {
      const o = seg(t, 36.59, 37.1) * (1 - seg(t, 40.2, 40.7));
      chip(uctx, 'صاروخ باليستي ضرب رصيف ميناء فرسان', 200, 660, { ax: 0, ay: 0.5, o, px: 27, color: '#ff9999', bg: 'rgba(30,6,6,.85)', border: 'rgba(255,100,100,.4)' });
    }
    // «فرسان» from words/s15.json — s=38.85 (برّه الكادر والكاميرا على الرياض — التشيب اللي فوق بيقولها، مفيش ليبل)
    // «أحبط» from words/s15.json — s=40.91
    if (t > 40.91 && t < 43.8) {
      const o = seg(t, 40.91, 41.4) * (1 - seg(t, 43.3, 43.8));
      chip(uctx, 'إحباط استهداف محطة كهرباء في الجزر', 200, 660, { ax: 0, ay: 0.5, o, px: 27, color: '#8fd6ff', bg: 'rgba(6,18,36,.85)', border: 'rgba(100,180,255,.4)' });
    }

    // ---------- صف الجدول: صور برج الفيصلية قبل وبعد ----------
    // «مسّيرة» (Whisper: «مسيرة») from words/s15.json — s=47.19
    photoCard(t, 47.19, 61.4, photos.faisBefore, 1000, 230, 400, 440, 'برج الفيصلية — قبل الضربة');
    photoCard(t, 47.19, 61.4, photos.faisAfter, 1430, 230, 400, 440, 'برج الفيصلية — بعد الضربة');
    // «مسّيرة» from words/s15.json — s=47.19
    credit(t, 'صورة: فالنتين هريستيتش/ألامي', 47.19, 61.4);
    credit(t, 'صورة: رويترز', 47.19, 61.4);

    // ---------- صف الجدول: مسّيرة في الهوا على ارتفاع منخفض (غرافيكس) ----------
    // «شاف» from words/s15.json — s=52.03
    if (U) {
      U.path('drone', [[46.15, 24.95], [46.45, 24.82], RIYADH], 52.03, 56.29, { t });
      // «تنفجر» from words/s15.json — s=56.29
      U.impact(RIYADH, t, 56.29, { scale: 0.45, seed: 14 });
      U.note(t, 52.03, 61.4);
    }
    // «والدفاع» from words/s15.json — s=58.05
    if (t > 58.05 && t < 61.4) {
      const o = seg(t, 58.05, 58.5) * (1 - seg(t, 60.9, 61.4));
      chip(uctx, 'الدفاع المدني: الضرر مادي ومحدود', 200, 660, { ax: 0, ay: 0.5, o, px: 27, color: '#8fd6ff', bg: 'rgba(6,18,36,.85)', border: 'rgba(100,180,255,.4)' });
    }

    // ---------- الخطوة ٣: خميس مشيط ----------
    // «خميس» (Whisper: «مشيت» بعدها) from words/s15.json — s=67.83
    label('khamis', KHAMIS, 'خميس مشيط', t, 67.83, 82.1, { dy: -46, color: '#ff9999' });
    if (t > 67.83 && t < 78.7) pulse(KHAMIS, t, { r: 24, color: '#ff4040', period: 2.2 });
    // «وأصابت» from words/s15.json — s=69.69
    if (t > 69.69 && t < 78.7) {
      const o = seg(t, 69.69, 70.2) * (1 - seg(t, 78.2, 78.7));
      chip(uctx, '٤ عمال مصابين — بعضهم في حالة خطرة', 1420, 380, { ax: 0.5, ay: 0.5, o, px: 28, color: '#ff9999', bg: 'rgba(30,6,6,.85)', border: 'rgba(255,100,100,.4)' });
    }
    // «حريقة» from words/s15.json — s=74.83
    if (t > 74.83 && t < 78.7) {
      const o = seg(t, 74.83, 75.3) * (1 - seg(t, 78.2, 78.7));
      chip(uctx, 'حريقة — والتشغيل اتوقف مؤقتاً', 1420, 470, { ax: 0.5, ay: 0.5, o, px: 28, color: '#ffd34d', bg: 'rgba(30,18,6,.85)', border: 'rgba(255,211,77,.4)' });
    }

    // ---------- صف الجدول: اعتراض صاروخين كروز (غرافيكس) ----------
    // «اعترض» from words/s15.json — s=82.33
    if (t > 82.33 && t < 92.3) {
      const k = E.inOut(seg(t, 82.33, 83.59));
      arc([45.6, 22.6], RIYADH, k, { color: '#ff4040', width: 4, dash: [8, 8], lift: 0.1, alpha: 1 - seg(t, 85, 86), glow: 8 });
      arc([47.6, 22.9], RIYADH, k, { color: '#ff4040', width: 4, dash: [8, 8], lift: 0.1, alpha: 1 - seg(t, 85, 86), glow: 8 });
      if (U) {
        // «صاروخين» (Whisper: «ساروخين») from words/s15.json — s=83.59
        U.impact([46.4, 23.9], t, 83.59, { scale: 0.5, seed: 15 });
        U.note(t, 82.33, 92.3);
      }
      const o = seg(t, 82.33, 82.8) * (1 - seg(t, 91.8, 92.3));
      chip(uctx, 'اعتراض صاروخين كروز في اتجاه الرياض', 200, 660, { ax: 0, ay: 0.5, o, px: 27, color: '#3ddc84', bg: 'rgba(6,22,30,.85)', border: 'rgba(60,220,130,.4)' });
    }
    // «دمر» (Whisper: «ضمر») from words/s15.json — s=88.26
    if (t > 88.26 && t < 92.3) {
      const o = seg(t, 88.26, 88.7) * (1 - seg(t, 91.8, 92.3));
      chip(uctx, 'تدمير منصة إطلاق باليستي في صعدة', 200, 740, { ax: 0, ay: 0.5, o, px: 27, color: '#3ddc84', bg: 'rgba(6,22,30,.85)', border: 'rgba(60,220,130,.4)' });
    }

    // ---------- صف الجدول: صورة برج المملكة والأثر (قبل/بعد) ----------
    label('riyadh2', RIYADH, 'الرياض', t, 92.53, 103.5, { dy: -46, color: '#8fd6ff' });
    // «مقذوف» from words/s15.json — s=97.13
    photoCard(t, 97.13, 103.5, photos.kingBefore, 1000, 230, 400, 440, 'برج المملكة — قبل');
    photoCard(t, 97.13, 103.5, photos.kingAfter, 1430, 230, 400, 440, 'برج المملكة — بعد الضربة');
    // «مقذوف» from words/s15.json — s=97.13
    credit(t, 'صورة: رويترز', 97.13, 103.5);
    // «و١٣» (Whisper: «وثلاثتاشر») from words/s15.json — s=101.17
    if (t > 101.17 && t < 103.5) {
      const o = seg(t, 101.17, 101.6) * (1 - seg(t, 103.0, 103.5));
      chip(uctx, '١٣ شخص اتصابوا', 1415, 730, { ax: 0.5, ay: 0.5, o, px: 30, color: '#ff9999', bg: 'rgba(30,6,6,.85)', border: 'rgba(255,100,100,.4)' });
    }

    // ---------- الخطوة ٥: الرد ----------
    // «ضربوا» from words/s15.json — s=111.80
    if (t > 111.80 && t < 132) {
      const k = E.inOut(seg(t, 111.80, 116.5));
      const a = 1 - seg(t, 130, 132);
      arc(RIYADH, SANAA, k, { color: '#3ddc84', width: 5, dash: [14, 12], lift: 0.15, alpha: a, glow: 10 });
      arc(RIYADH, TAIZ, k, { color: '#3ddc84', width: 4, dash: [14, 12], lift: 0.15, alpha: a * 0.85, glow: 8 });
      arc(RIYADH, SAADAH, k, { color: '#3ddc84', width: 4, dash: [14, 12], lift: 0.15, alpha: a * 0.85, glow: 8 });
      arc(RIYADH, HODEIDAH, k, { color: '#3ddc84', width: 4, dash: [14, 12], lift: 0.15, alpha: a * 0.7, glow: 8 });
    }
    // «صنعاء» from words/s15.json — s=112.34
    label('sanaa', SANAA, 'صنعاء', t, 112.34, 148.4, { dy: -46, color: '#ff9999' });
    // «وتعز» from words/s15.json — s=112.78
    label('taiz', TAIZ, 'تعز', t, 112.78, 148.4, { dy: -46 });
    // «وصعدة» (Whisper: «وصعداء») from words/s15.json — s=113.36
    label('saadah', SAADAH, 'صعدة', t, 113.36, 148.4, { dy: -46 });
    // «والحديدة» from words/s15.json — s=114.02
    label('hodeidah', HODEIDAH, 'الحديدة', t, 114.02, 148.4, { dy: -46 });

    // ---------- صف الجدول: كارت الرد ----------
    // «١٣٣» (Whisper: «مية») from words/s15.json — s=116.54
    // «٥٩» (Whisper: «تسعة») from words/s15.json — s=123.14 (السطر التاني على كلمته)
    responseCard(t, 116.54, 132, 123.14);
    if (U) {
      // «غارة» from words/s15.json — s=117.82
      U.impact(SANAA, t, 117.82, { scale: 0.6, seed: 16 });
      U.note(t, 111.80, 132);
    }

    // ---------- التحليل ----------
    // «اللي» from words/s15.json — s=125.78
    if (t > 125.78 && t < 133.1) {
      const o = seg(t, 125.78, 126.3) * (1 - seg(t, 132.6, 133.1));
      chip(uctx, 'تنفيذ لتهديد مكتوب بالاسم', 200, 660, { ax: 0, ay: 0.5, o, px: 28, color: '#ffd34d', bg: 'rgba(30,18,6,.85)', border: 'rgba(255,211,77,.4)' });
    }
    // «ضربوا» from words/s15.json — s=133.30
    if (t > 133.30 && t < 139.5) {
      const o = seg(t, 133.30, 133.8) * (1 - seg(t, 139.0, 139.5));
      chip(uctx, 'برجين في الرياض في أقل من أسبوع', 200, 660, { ax: 0, ay: 0.5, o, px: 28, color: '#ff9999', bg: 'rgba(30,6,6,.85)', border: 'rgba(255,100,100,.4)' });
    }

    // ---------- شرائط الخبر/التحليل (واحد في كل مرة، أقل من ٤٥ حرف) ----------
    lower('l1', 'خبر', 'اليمن | تهديد الحلقة الأولى اتنفّذ', t, 1.0, 44.0);
    // «الخطوة» from words/s15.json — s=44.01
    lower('l2', 'خبر', '٦ ديسمبر | مسيّرة ضربت برج الفيصلية', t, 44.01, 61.4);
    // «الخطوة» from words/s15.json — s=61.63
    lower('l3', 'خبر', '٨ ديسمبر | خميس مشيط: ٤ مصابين', t, 61.63, 92.3);
    // «الخطوة» from words/s15.json — s=92.53
    lower('l4', 'خبر', 'ليلة ٨–٩ | برج المملكة: ١٣ مصاب', t, 92.53, 103.5);
    // «والخطوة» from words/s15.json — s=103.71
    lower('l5', 'خبر', '٩–١٠ ديسمبر | ١٣٣ غارة على صنعاء', t, 103.71, 139.5);
    // «والمعادلة» from words/s15.json — s=139.66
    lower('l6', 'تحليل', 'الفصل بين اليمن وإيران اختفى', t, 139.66, 148.4);

    section(t, 'اليمن | التهديد اتنفّذ', '');
    bug(t, 'الأسبوع على الخريطة | ١٠ ديسمبر ٢٠٢٦');
    attribution();
    return post;
  },
};
})();

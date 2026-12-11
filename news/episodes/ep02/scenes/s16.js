// الحلقة ٢ — المشهد ١٦: إيران — الطيارة + هرمز والوساطة (البندان ١٥+١٦)
// t=0 هو الثانية 1252.78 في التسجيل ("وفي إيران، يوم الاثنين ٧ ديسمبر..."). التوقيتات من words/s16.json.
// صورة الناقلة الحقيقية من news/library/photos بالمصدر على الشاشة.
// الباراشوت والقارب مرسومين هنا (مفيش UNITS.eject/boat في النسخة دي) + شارة «رسم توضيحي».
(() => {
const HORMUZ = [56.5, 26.5];
const HIT = [56.7, 26.55];        // نقطة القفز قرب المضيق (تقريبية)
const GULF_OMAN = [58.0, 24.5];
const DOHA = [51.53, 25.29];
const IMGS = {};
const photos = {};

const cam = camPath([
  { t: 0,      c: HORMUZ,        z: 6.8, p: 14, b: -4 },
  { t: 51,     c: HORMUZ,        z: 6.6, p: 12, b: 0,  ease: E.lin },
  { t: 58,     c: [54.0, 26.0],  z: 5.4, p: 10, b: 4,  ease: E.inOut },
  { t: 80,     c: GULF_OMAN,     z: 6.4, p: 12, b: 0,  ease: E.inOut },
  { t: 88,     c: HORMUZ,        z: 6.0, p: 10, b: 0,  ease: E.inOut },
  { t: 113.54, c: [55.0, 26.3],  z: 5.6, p: 8,  b: 4,  ease: E.lin },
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

// كارت صورة حقيقية (نمط s03)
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

// الطيار بالباراشوت: بينزل من نقطة القفز لحد المية (رسم توضيحي)
function parachute(t, tin, tWater, tout) {
  if (t < tin || t > tout + 0.4) return;
  const o = seg(t, tin, tin + 0.4) * (1 - seg(t, tout, tout + 0.4));
  if (o <= 0.02) return;
  const [gx, gy] = P(HIT);
  const k = E.out(seg(t, tin, tWater));
  const sway = Math.sin((t - tin) * 1.6) * 14 * (1 - k);
  const x = gx + sway, y = gy + k * 130;             // النزول لحد سطح المية
  const c = uctx;
  c.save(); c.globalAlpha = o;
  if (k < 1) {
    // المظلة
    c.beginPath(); c.arc(x, y - 58, 52, Math.PI, 0); c.closePath();
    c.fillStyle = '#ff8c42'; c.fill();
    c.lineWidth = 2; c.strokeStyle = 'rgba(0,0,0,.45)'; c.stroke();
    c.beginPath(); c.arc(x, y - 58, 52, Math.PI * 1.25, Math.PI * 1.75);
    c.strokeStyle = 'rgba(255,255,255,.65)'; c.lineWidth = 7; c.stroke();
    // الحبال
    c.lineWidth = 2; c.strokeStyle = 'rgba(240,244,250,.9)';
    [[-50, -58], [-26, -82], [0, -90], [26, -82], [50, -58]].forEach(([dx, dy]) => {
      c.beginPath(); c.moveTo(x + dx, y + dy + 24); c.lineTo(x, y - 6); c.stroke();
    });
  }
  // الطيار: راس + جسم + رجلين
  c.fillStyle = '#16202e'; c.strokeStyle = '#16202e'; c.lineCap = 'round';
  c.beginPath(); c.arc(x, y + 2, 11, 0, 7); c.fill();
  c.lineWidth = 11; c.beginPath(); c.moveTo(x, y + 12); c.lineTo(x, y + 44); c.stroke();
  c.lineWidth = 8;
  c.beginPath(); c.moveTo(x, y + 44); c.lineTo(x - 13, y + 70); c.stroke();
  c.beginPath(); c.moveTo(x, y + 44); c.lineTo(x + 13, y + 70); c.stroke();
  c.beginPath(); c.moveTo(x, y + 18); c.lineTo(x - 18, y - 2); c.stroke();
  c.beginPath(); c.moveTo(x, y + 18); c.lineTo(x + 18, y - 2); c.stroke();
  if (k >= 1) { // في المية: دواير حوالينه
    c.strokeStyle = 'rgba(140,200,255,.8)'; c.lineWidth = 3;
    [30, 52].forEach((r, i) => {
      const rr = r + Math.sin(t * 2.4 + i * 1.7) * 5;
      c.beginPath(); c.ellipse(x, y + 52, rr, rr * 0.3, 0, 0, 7); c.stroke();
    });
  }
  c.restore();
}

// قارب مسيّر بيوصل للطيار في المية (رسم توضيحي)
function rescueBoat(t, tin, tArrive, tout) {
  if (t < tin || t > tout + 0.4) return;
  const o = seg(t, tin, tin + 0.4) * (1 - seg(t, tout, tout + 0.4));
  if (o <= 0.02) return;
  const [gx, gy] = P(HIT);
  const k = E.inOut(seg(t, tin, tArrive));
  const x = gx + lerp(460, 105, k), y = gy + 182 + Math.sin(t * 2.2) * 4;
  const c = uctx;
  c.save(); c.globalAlpha = o;
  // أثر المية ورا القارب
  c.strokeStyle = 'rgba(160,215,255,.55)'; c.lineWidth = 3;
  for (let i = 0; i < 3; i++) {
    c.beginPath(); c.moveTo(x + 70 + i * 34, y + 16 + i * 7);
    c.lineTo(x + 150 + i * 46, y + 24 + i * 9); c.stroke();
  }
  // البدن
  c.beginPath();
  c.moveTo(x - 78, y); c.lineTo(x + 66, y); c.lineTo(x + 44, y + 30); c.lineTo(x - 48, y + 30);
  c.closePath(); c.fillStyle = '#d8dee9'; c.fill();
  c.lineWidth = 2.5; c.strokeStyle = '#0b1220'; c.stroke();
  c.beginPath(); c.moveTo(x - 78, y); c.lineTo(x + 66, y);
  c.lineWidth = 6; c.strokeStyle = '#c8102e'; c.stroke();
  // الكابينة + الصاري + الهوائي (مسيّر: مفيش طاقم)
  rrect(c, x - 26, y - 34, 58, 34, 6); c.fillStyle = '#2a3648'; c.fill();
  c.lineWidth = 2; c.strokeStyle = 'rgba(255,255,255,.35)'; c.stroke();
  c.fillStyle = '#8fd6ff'; c.fillRect(x - 18, y - 27, 42, 13);
  c.beginPath(); c.moveTo(x + 4, y - 34); c.lineTo(x + 4, y - 72);
  c.lineWidth = 4; c.strokeStyle = '#d8dee9'; c.stroke();
  c.beginPath(); c.arc(x + 4, y - 76, 6, 0, 7); c.fillStyle = '#ffd34d'; c.fill();
  c.restore();
}

// بوابة هرمز بتتفتح + سهم فتح (صف الجدول: خريطة المضيق وسهم فتح/قفل)
function hormuzGate(t, tin, tout) {
  if (t < tin || t > tout + 0.4) return;
  const o = seg(t, tin, tin + 0.5) * (1 - seg(t, tout, tout + 0.4));
  if (o <= 0.02) return;
  const [gx, gy] = P(HORMUZ);
  const k = E.inOut(seg(t, tin, tin + 2.2));         // الفتح
  const c = uctx;
  c.save(); c.globalAlpha = o;
  // ضلفتين حمر بيفتحوا
  [[-1, -0.9], [1, 0.9]].forEach(([sgn]) => {
    const a = sgn * (0.25 + k * 1.05);
    c.save(); c.translate(gx + sgn * 16, gy); c.rotate(a);
    c.fillStyle = '#ff4040'; c.shadowColor = '#ff2020'; c.shadowBlur = 14;
    c.fillRect(-7, sgn < 0 ? -118 : 0, 14, 118);
    c.restore();
  });
  // سهم أخضر بيعدي المضيق
  const ax = gx - 190 + k * 380;
  c.strokeStyle = '#3ddc84'; c.fillStyle = '#3ddc84'; c.lineWidth = 7; c.lineCap = 'round';
  c.shadowColor = '#3ddc84'; c.shadowBlur = 14;
  c.beginPath(); c.moveTo(gx - 200, gy + 66); c.lineTo(ax, gy + 66); c.stroke();
  c.beginPath(); c.moveTo(ax + 26, gy + 66); c.lineTo(ax - 8, gy + 48); c.lineTo(ax - 8, gy + 84);
  c.closePath(); c.fill();
  c.restore();
}

// كارت مصطلح: «استهداف خاطئ» مش «نيران صديقة»
function termCard(t, tin, tout, t2) {
  if (t < tin || t > tout + 0.4) return;
  const o = seg(t, tin, tin + 0.5) * (1 - seg(t, tout, tout + 0.4));
  if (o <= 0.02) return;
  const c = uctx, x = 170, y = 270, w = 620, h = 210;
  c.save(); c.globalAlpha = o;
  c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 30; c.shadowOffsetY = 10;
  const g = c.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, 'rgba(30,18,6,.94)'); g.addColorStop(1, 'rgba(14,10,4,.92)');
  rrect(c, x, y, w, h, 16); c.fillStyle = g; c.fill(); c.shadowColor = 'transparent';
  c.lineWidth = 1.5; c.strokeStyle = 'rgba(255,211,77,.5)'; c.stroke();
  c.direction = 'rtl'; c.textAlign = 'center'; c.textBaseline = 'middle';
  font(c, 900, 54); c.fillStyle = '#ffd34d';
  c.fillText('«استهداف خاطئ»', x + w / 2, y + 66);
  const o2 = seg(t, t2, t2 + 0.5);
  if (o2 > 0.02) {
    c.save(); c.globalAlpha = o2;
    font(c, 700, 36); c.fillStyle = '#ff9999';
    c.fillText('مش «نيران صديقة»', x + w / 2, y + 148);
    c.restore();
  }
  c.restore();
}

// كارت غوتيريش النصي (من غير وجه — الخطة: كارت نصي)
function guterresCard(t, tin, tout, t2) {
  if (t < tin || t > tout + 0.4) return;
  const o = seg(t, tin, tin + 0.5) * (1 - seg(t, tout, tout + 0.4));
  if (o <= 0.02) return;
  const c = uctx, x = 170, y = 310, w = 640, h = 200;
  c.save(); c.globalAlpha = o;
  c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 30; c.shadowOffsetY = 10;
  rrect(c, x, y, w, h, 16); c.fillStyle = 'rgba(8,12,20,.92)'; c.fill(); c.shadowColor = 'transparent';
  c.lineWidth = 1.5; c.strokeStyle = 'rgba(140,200,255,.45)'; c.stroke();
  c.direction = 'rtl'; c.textAlign = 'center'; c.textBaseline = 'middle';
  font(c, 900, 36); c.fillStyle = '#fff';
  c.fillText('أنطونيو غوتيريش', x + w / 2, y + 52);
  font(c, 600, 25); c.fillStyle = '#cfd6e4';
  c.fillText('الأمين العام للأمم المتحدة — الدوحة', x + w / 2, y + 100);
  const o2 = seg(t, t2, t2 + 0.5);
  if (o2 > 0.02) {
    c.save(); c.globalAlpha = o2;
    font(c, 900, 38); c.fillStyle = '#8fd6ff';
    c.fillText('هرمز مقابل التخصيب المحلي', x + w / 2, y + 158);
    c.restore();
  }
  c.restore();
}

// كارت الخطوط الحمرا: العنوان + الخطين واحد ورا التاني
function redLinesCard(t, tin, tout, t1, t2) {
  if (t < tin || t > tout + 0.4) return;
  const o = seg(t, tin, tin + 0.5) * (1 - seg(t, tout, tout + 0.4));
  if (o <= 0.02) return;
  const c = uctx, x = 170, y = 270, w = 640, h = 300;
  c.save(); c.globalAlpha = o;
  c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 30; c.shadowOffsetY = 10;
  const g = c.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, 'rgba(30,8,8,.94)'); g.addColorStop(1, 'rgba(14,5,6,.92)');
  rrect(c, x, y, w, h, 16); c.fillStyle = g; c.fill(); c.shadowColor = 'transparent';
  c.lineWidth = 1.5; c.strokeStyle = 'rgba(255,64,64,.55)'; c.stroke();
  c.direction = 'rtl'; c.textAlign = 'center'; c.textBaseline = 'middle';
  font(c, 900, 40); c.fillStyle = '#ffd34d';
  c.fillText('خطوط إيران الحمرا', x + w / 2, y + 56);
  const lines = [
    ['مش هتفكك البرنامج النووي', t1, y + 148],
    ['مش هتتنازل عن حق التخصيب', t2, y + 232],
  ];
  lines.forEach(([txt, tt, ly]) => {
    const oo = seg(t, tt, tt + 0.5);
    if (oo <= 0.02) return;
    c.save(); c.globalAlpha = oo;
    c.fillStyle = '#ff4040'; c.fillRect(x + 36, ly - 4, w - 72, 7); // الخط الأحمر نفسه
    font(c, 800, 36); c.fillStyle = '#fff';
    c.fillText('✗ ' + txt, x + w / 2, ly - 42);
    c.restore();
  });
  c.restore();
}

window.SCENE = {
  duration: 113.54,
  async init() {
    await loadUnits();
    IMGS.barnell = await loadPortrait('شون-بارنيل');
    IMGS.qatar = await loadPortrait('محمد-بن-عبد-الرحمن-آل-ثاني');
    photos.tanker = await loadImg('/news/library/photos/item-16-tanker-strike-centcom-01.jpg');
  },
  camera: cam,
  draw(t) {
    const post = {};
    const U = window.UNITS;

    // ---------- التمييز: إيران + قطر + عمان ----------
    const hl = seg(t, 0, 1) * (1 - seg(t, 112.4, 113.54));
    highlight(['Iran', 'Qatar', 'Oman'], 0.15 * hl, 0.8 * hl);

    // ---------- من أول ثانية: هرمز + التاريخ ----------
    label('hormuz', HORMUZ, 'مضيق هرمز', t, 0.5, 51.0, { dy: -46, color: '#ffd34d' });
    // «يوم» from words/s16.json — s=1.09
    if (t > 1.09 && t < 9.8) {
      const o = seg(t, 1.09, 1.6) * (1 - seg(t, 9.3, 9.8));
      chip(uctx, 'الاثنين ٧ ديسمبر — القيادة المركزية الأمريكية', 200, 230, { ax: 0, ay: 0.5, o, px: 27, color: '#fff', bg: 'rgba(8,14,24,.82)', border: 'rgba(255,255,255,.25)' });
    }
    // «الطيارة» from words/s16.json — s=6.25
    if (t > 6.25 && t < 11.4) {
      const o = seg(t, 6.25, 6.7) * (1 - seg(t, 10.9, 11.4));
      chip(uctx, 'الطيارة وقعت قرب مضيق هرمز — ٤ ديسمبر', 200, 310, { ax: 0, ay: 0.5, o, px: 27, color: '#ffd34d', bg: 'rgba(30,18,6,.85)', border: 'rgba(255,211,77,.4)' });
    }
    // «مضيق» from words/s16.json — s=7.47
    if (t > 7.47 && t < 11.4) pulse(HORMUZ, t, { r: 24, color: '#ffd34d', period: 2.2 });

    // ---------- صف الجدول: مؤثر الطيارة — إف-١٦ بتطير، انفجار، قفز ----------
    if (U) {
      // «البيان» from words/s16.json — s=9.95 (الطيارة بتطير لحد لحظة القفز)
      U.path('jet', [[55.4, 27.1], [55.9, 26.8], HIT], 9.95, 11.61, { t });
      // «الطيار» from words/s16.json — s=11.61 (الانفجار على أول كلمة من جملة الجدول)
      U.impact(HIT, t, 11.61, { scale: 0.55, seed: 17 });
      // «طيارة» from words/s16.json — s=16.31 (الطيارة الأمريكية التانية)
      U.path('jet', [[57.4, 25.9], [56.9, 26.15], [56.45, 26.3]], 16.31, 17.9, { t });
      U.note(t, 9.95, 25.0);
    }
    // «قفز» from words/s16.json — s=12.09 (الباراشوت بينزل لحد المية)
    parachute(t, 12.09, 18.19, 25.0);

    // ---------- صف الجدول: الإنقاذ — قارب مسيّر بيوصل للطيار ----------
    // «قارب» from words/s16.json — s=18.19
    rescueBoat(t, 18.19, 20.85, 25.0);
    // «قارب» (Whisper: «مصير» بعدها) from words/s16.json — s=18.19
    if (t > 18.19 && t < 25.0) {
      const o = seg(t, 18.19, 18.7) * (1 - seg(t, 24.5, 25.0));
      chip(uctx, 'قارب مسيّر نجّاه — وهو في حالة جيدة', 200, 230, { ax: 0, ay: 0.5, o, px: 28, color: '#3ddc84', bg: 'rgba(6,22,30,.85)', border: 'rgba(60,220,130,.4)' });
    }

    // ---------- بورتريه شون بارنيل ----------
    // «شون» (Whisper: «بارنال» بعدها) from words/s16.json — s=23.38
    portrait('barnell', { x: 1420, y: 400, t, tin: 23.38, tout: 50.9,
      name: 'شون بارنيل', role: 'المتحدث باسم البنتاجون',
      img: IMGS.barnell, acc: '#1f6feb', anchor: P(HORMUZ) });

    // ---------- صف الجدول: كارت المصطلح ----------
    // «هيستخدموا» from words/s16.json — s=25.18
    // «بدل» from words/s16.json — s=27.54 (السطر التاني على كلمته)
    termCard(t, 25.18, 37.8, 27.54);
    // «والتحقيق» from words/s16.json — s=29.18
    if (t > 29.18 && t < 37.8) {
      const o = seg(t, 29.18, 29.7) * (1 - seg(t, 37.3, 37.8));
      chip(uctx, 'والتحقيق لسه شغال', 200, 560, { ax: 0, ay: 0.5, o, px: 28, color: '#8fd6ff', bg: 'rgba(6,18,36,.85)', border: 'rgba(100,180,255,.4)' });
    }
    // «الرواية» from words/s16.json — s=31.36
    if (t > 31.36 && t < 37.8) {
      const o = seg(t, 31.36, 31.9) * (1 - seg(t, 37.3, 37.8));
      chip(uctx, 'الرواية الرسمية حسمت النوع مش السبب', 200, 640, { ax: 0, ay: 0.5, o, px: 27, color: '#ffd34d', bg: 'rgba(30,18,6,.85)', border: 'rgba(255,211,77,.4)' });
    }
    // «والفرق» from words/s16.json — s=37.98
    if (t > 37.98 && t < 42.5) {
      const o = seg(t, 37.98, 38.5) * (1 - seg(t, 42.0, 42.5));
      chip(uctx, 'الفرق في مين المسؤول وإزاي هتتحاسب', 200, 400, { ax: 0, ay: 0.5, o, px: 27, color: '#8fd6ff', bg: 'rgba(6,18,36,.85)', border: 'rgba(100,180,255,.4)' });
    }
    // «والمهم» from words/s16.json — s=42.66
    if (t > 42.66 && t < 50.9) {
      const o = seg(t, 42.66, 43.2) * (1 - seg(t, 50.4, 50.9));
      chip(uctx, 'تتقرأ مع مضيق هرمز، مش لوحدها', 200, 400, { ax: 0, ay: 0.5, o, px: 28, color: '#ffd34d', bg: 'rgba(30,18,6,.85)', border: 'rgba(255,211,77,.4)' });
    }

    // ============ البند ١٦: هرمز والوساطة والخطوط الحمرا ============
    // «يوم» from words/s16.json — s=52.65
    if (t > 52.65 && t < 61.1) {
      const o = seg(t, 52.65, 53.1) * (1 - seg(t, 60.6, 61.1));
      chip(uctx, 'السبت ٥ ديسمبر — الدوحة', 200, 230, { ax: 0, ay: 0.5, o, px: 28, color: '#fff', bg: 'rgba(8,14,24,.82)', border: 'rgba(255,255,255,.25)' });
    }
    label('doha', DOHA, 'الدوحة', t, 52.65, 61.1, { dy: -46, color: '#3ddc84' });
    label('hormuz2', HORMUZ, 'مضيق هرمز', t, 52.65, 77.5, { dy: -46, color: '#ffd34d' });

    // كارت غوتيريش + صف الجدول: خريطة المضيق وسهم الفتح
    // «أنطونيو» from words/s16.json — s=54.31
    // «لو» from words/s16.json — s=61.25 (سطر الصفقة + سهم الفتح على أول كلمة من جملة الجدول)
    guterresCard(t, 54.31, 68.1, 61.25);
    // «لو» from words/s16.json — s=61.25
    hormuzGate(t, 61.25, 68.1);

    // ---------- الوساطة القطرية ----------
    // «ويوم» from words/s16.json — s=66.29
    if (t > 66.29 && t < 77.5) {
      const o = seg(t, 66.29, 66.8) * (1 - seg(t, 77.0, 77.5));
      chip(uctx, 'الأحد ٦ ديسمبر', 200, 230, { ax: 0, ay: 0.5, o, px: 28, color: '#fff', bg: 'rgba(8,14,24,.82)', border: 'rgba(255,255,255,.25)' });
    }
    // «محمد» from words/s16.json — s=70.17
    portrait('qatar', { x: 1420, y: 400, t, tin: 70.17, tout: 80.6,
      name: 'محمد بن عبد الرحمن آل ثاني', role: 'رئيس وزراء قطر',
      img: IMGS.qatar, acc: '#3ddc84', anchor: P(DOHA) });
    // «وساطة» from words/s16.json — s=72.55
    if (t > 72.55 && t < 77.5) {
      const o = seg(t, 72.55, 73.0) * (1 - seg(t, 77.0, 77.5));
      chip(uctx, 'وساطة قطر عملت تقدم', 200, 320, { ax: 0, ay: 0.5, o, px: 28, color: '#3ddc84', bg: 'rgba(6,22,30,.85)', border: 'rgba(60,220,130,.4)' });
    }
    // «تقدم» from words/s16.json — s=73.93
    if (t > 73.93 && t < 77.5) {
      const o = seg(t, 73.93, 74.4) * (1 - seg(t, 77.0, 77.5));
      chip(uctx, 'تقدم ممكن البناء عليه', 200, 400, { ax: 0, ay: 0.5, o, px: 28, color: '#8fd6ff', bg: 'rgba(6,18,36,.85)', border: 'rgba(100,180,255,.4)' });
    }

    // ---------- صف الجدول: صورة الناقلة في خليج عمان ----------
    // «عطّل» (Whisper: «عطل») from words/s16.json — s=80.87
    photoCard(t, 80.87, 94.1, photos.tanker, 1130, 240, 640, 450, '٦ ديسمبر: ناقلة تجارية في خليج عمان');
    // «عطّل» from words/s16.json — s=80.87
    credit(t, 'صورة: القيادة المركزية الأمريكية (CENTCOM)', 80.87, 94.1);
    // «خليج» (Whisper: «خليك») from words/s16.json — s=82.17
    label('gulf', GULF_OMAN, 'خليج عمان', t, 82.17, 94.1, { dy: -46, color: '#8fd6ff' });
    // «حاولت» from words/s16.json — s=82.69
    if (t > 82.69 && t < 85.1) {
      const o = seg(t, 82.69, 83.2) * (1 - seg(t, 84.6, 85.1));
      chip(uctx, 'حاولت تكسر الحصار على المواني الإيرانية', 200, 320, { ax: 0, ay: 0.5, o, px: 26, color: '#ff9999', bg: 'rgba(30,6,6,.85)', border: 'rgba(255,100,100,.4)' });
    }

    // ---------- صف الجدول: كارت الخطوط الحمرا ----------
    // «ويوم» from words/s16.json — s=85.27
    if (t > 85.27 && t < 94.1) {
      const o = seg(t, 85.27, 85.8) * (1 - seg(t, 93.6, 94.1));
      chip(uctx, 'الثلاثاء ٨ ديسمبر', 200, 230, { ax: 0, ay: 0.5, o, px: 28, color: '#fff', bg: 'rgba(8,14,24,.82)', border: 'rgba(255,255,255,.25)' });
    }
    // «ردت» from words/s16.json — s=87.55
    // «مش» from words/s16.json — s=89.69 (الخط الأول)
    // «ومش» from words/s16.json — s=91.79 (الخط التاني)
    redLinesCard(t, 87.55, 100.4, 89.69, 91.79);

    // ---------- التحليل ----------
    // «الملف» from words/s16.json — s=94.25
    if (t > 94.25 && t < 106.4) {
      const o = seg(t, 94.25, 94.8) * (1 - seg(t, 105.9, 106.4));
      chip(uctx, 'ملف صفقة: هرمز مقابل التخصيب', 200, 660, { ax: 0, ay: 0.5, o, px: 28, color: '#ffd34d', bg: 'rgba(30,18,6,.85)', border: 'rgba(255,211,77,.4)' });
    }
    // «يعني» from words/s16.json — s=106.53
    if (t > 106.53 && t < 113.54) {
      const o = seg(t, 106.53, 107.0) * (1 - seg(t, 113.0, 113.54));
      chip(uctx, 'ده شكل تفاوض، مش شكل استسلام', 200, 660, { ax: 0, ay: 0.5, o, px: 28, color: '#8fd6ff', bg: 'rgba(6,18,36,.85)', border: 'rgba(100,180,255,.4)' });
    }

    // ---------- شرائط الخبر/التحليل (واحد في كل مرة، أقل من ٤٥ حرف) ----------
    lower('l1', 'خبر', 'إيران | الطيارة وقعت قرب هرمز', t, 1.0, 11.4);
    // «الطيار» from words/s16.json — s=11.61
    lower('l2', 'خبر', 'إف-١٦ | «استهداف خاطئ»', t, 11.61, 31.2);
    // «الرواية» from words/s16.json — s=31.36
    lower('l3', 'تحليل', 'حسمت النوع مش السبب', t, 31.36, 51.0);
    // «وفي» from words/s16.json — s=51.13
    lower('l4', 'خبر', 'هرمز | غوتيريش: هرمز مقابل التخصيب', t, 51.13, 66.1);
    // «ويوم» from words/s16.json — s=66.29
    lower('l5', 'خبر', 'الدوحة | وساطة قطر عملت تقدم', t, 66.29, 77.5);
    // «ويوم» from words/s16.json — s=77.65
    lower('l6', 'خبر', 'خليج عمان | ناقلة تجارية اتعطّلت', t, 77.65, 85.1);
    // «ويوم» from words/s16.json — s=85.27
    lower('l7', 'خبر', 'إيران | خطوط حمرا: لا تفكيك، لا تنازل', t, 85.27, 106.4);
    // «يعني» from words/s16.json — s=106.53
    lower('l8', 'تحليل', 'ده تفاوض مش استسلام', t, 106.53, 113.54);

    section(t, 'إيران | الطيارة وهرمز', '');
    bug(t, 'الأسبوع على الخريطة | ١٠ ديسمبر ٢٠٢٦');
    attribution();
    return post;
  },
};
})();

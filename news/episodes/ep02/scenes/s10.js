// الحلقة ٢ — المشهد ١٠: غزة — القوة الدولية (البند ٩)
// t=0 هو الثانية 581.24 في التسجيل ("وفي غزة، يوم السبت ٥ ديسمبر..."). التوقيتات من words/s10.json.
// سلسلة المهمة: ٣ صناديق بتظهر واحد ورا التاني على كلماتها.
(() => {
const DOHA = [51.53, 25.29];
const GAZA = [34.45, 31.5];

const IMGS = {};
const cam = camPath([
  { t: 0,     c: DOHA,   z: 6.5, p: 0,  b: 0 },
  { t: 9,     c: GAZA,   z: 7.5, p: 15, b: 0,  ease: E.inOut },
  { t: 48.23, c: GAZA,   z: 7.8, p: 18, b: -3, ease: E.lin },
]);

// كارت سطر واحد على الخريطة
function oneLineCard(t, tin, tout, text) {
  if (t < tin || t > tout + 0.4) return;
  const o = seg(t, tin, tin + 0.5) * (1 - seg(t, tout, tout + 0.4));
  if (o <= 0.02) return;
  const c = uctx, w = 640, h = 170, x = 1160, y = 280;
  c.save(); c.globalAlpha = o;
  c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 30; c.shadowOffsetY = 10;
  const g = c.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, 'rgba(14,22,36,.94)'); g.addColorStop(1, 'rgba(6,10,18,.92)');
  rrect(c, x, y, w, h, 16); c.fillStyle = g; c.fill(); c.shadowColor = 'transparent';
  c.lineWidth = 1.5; c.strokeStyle = 'rgba(255,211,77,.45)'; c.stroke();
  font(c, 900, 38); c.direction = 'rtl'; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillStyle = '#ffd34d'; c.fillText(text, x + w / 2, y + h / 2);
  c.restore();
}

// سلسلة المهمة: ٣ صناديق
function missionChain(t) {
  if (t < 16.98 || t > 30.4) return;
  const o = 1 - seg(t, 29.5, 30.4);
  const boxes = [
    { text: 'القوة الدولية',     t0: 16.98, x: 1190 },
    { text: 'اللجنة الفلسطينية', t0: 19.36, x: 770 },
    { text: 'نزع سلاح حماس',    t0: 20.54, x: 350 },
  ];
  const c = uctx, y = 470, w = 380, h = 110;
  c.save(); c.globalAlpha = o;
  // عنوان السلسلة
  const ot = seg(t, 16.98, 17.5);
  if (ot > 0.02) {
    c.save(); c.globalAlpha = ot;
    font(c, 900, 32); c.direction = 'rtl'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = '#fff'; c.fillText('مهمة القوة: لجنة نزع السلاح', W / 2, 380);
    c.restore();
  }
  for (let i = 0; i < boxes.length; i++) {
    const b = boxes[i];
    const on = seg(t, b.t0, b.t0 + 0.4);
    if (on <= 0.02) continue;
    c.save(); c.globalAlpha = on;
    c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 24; c.shadowOffsetY = 8;
    rrect(c, b.x, y, w, h, 14); c.fillStyle = 'rgba(14,22,36,.94)'; c.fill(); c.shadowColor = 'transparent';
    c.lineWidth = 2; c.strokeStyle = i === 2 ? 'rgba(255,120,120,.6)' : 'rgba(255,211,77,.5)'; c.stroke();
    font(c, 900, 30); c.direction = 'rtl'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = '#fff'; c.fillText(b.text, b.x + w / 2, y + h / 2);
    c.restore();
    // سهم للصندوق اللي بعده (السلسلة بتتقرا يمين ← شمال)
    if (i < boxes.length - 1) {
      const na = seg(t, boxes[i + 1].t0, boxes[i + 1].t0 + 0.4);
      if (na > 0.02) {
        c.save(); c.globalAlpha = na;
        font(c, 900, 44); c.fillStyle = '#ffd34d';
        c.fillText('←', b.x - 20, y + h / 2);
        c.restore();
      }
    }
  }
  c.restore();
}

window.SCENE = {
  duration: 48.23,
  async init() { IMGS.mladenov = await loadPortrait('نيكولاي-ملادينوف'); },
  camera: cam,
  draw(t) {
    const post = {};

    // ---------- التمييز: فلسطين ----------
    const hl = seg(t, 0, 1) * (1 - seg(t, 47, 48.23));
    highlight(['Palestine'], 0.15 * hl, 0.8 * hl);

    // ---------- كارت التاريخ ----------
    // «يوم» from words/s10.json — s=0.94
    if (t > 0.94 && t < 3.2) {
      const o = seg(t, 0.94, 1.5) * (1 - seg(t, 2.7, 3.2));
      chip(uctx, 'الدوحة — ٥ ديسمبر', 200, 230, { ax: 0, ay: 0.5, o, px: 30, color: '#fff', bg: 'rgba(8,14,24,.78)', border: 'rgba(255,255,255,.22)' });
    }

    // ---------- بورتريه ملادينوف ----------
    // «نيكولاي» (Whisper: «نيكولاي ميلادينوف») from words/s10.json — s=3.30
    portrait('mladenov', { x: 1220, y: 420, t, tin: 3.30, tout: 9.9,
      name: 'نيكولاي ملادينوف', role: 'الممثل الأعلى لغزة في مجلس السلام',
      img: IMGS.mladenov, anchor: P(DOHA) });

    // ---------- خريطة غزة + كارت القوة الدولية ----------
    // «القوة» from words/s10.json — s=10.14
    if (t > 10.14 && t < 16.5) {
      pulse(GAZA, t, { r: 36, color: '#8fd6ff', alpha: seg(t, 10.14, 10.7) * (1 - seg(t, 15.8, 16.5)), period: 2.0 });
    }
    label('gaza', GAZA, 'غزة', t, 9, 16.5, { dy: -46 }); // بيختفي مع سلسلة المهمة عشان ما يتغطاش
    oneLineCard(t, 10.14, 16.5, 'القوة الدولية — بدري السنة الجاية');

    // ---------- سلسلة المهمة ----------
    missionChain(t);

    // ---------- شرائط الخبر ----------
    lower('l1', 'خبر', 'غزة | مهمة القوة: دعم لجنة لا القتال', t, 1.0, 23);
    // «قراءة» (Whisper: «قرأ») from words/s10.json — s=24.10
    lower('l2', 'تحليل', 'القوة مش جاية تحارب', t, 24.10, 40);

    section(t, 'غزة | القوة الدولية', '');
    bug(t, 'الأسبوع على الخريطة | ١٠ ديسمبر ٢٠٢٦');
    attribution();
    return post;
  },
};
})();

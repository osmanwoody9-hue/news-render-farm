// الحلقة ٢ — المشهد ١٩: إزاي القصص بتربط ببعض (داشبورد داكن)
// t=0 هو الثانية 1538.33 في التسجيل («لو بصيت على الأسبوع كله مرة واحدة...»). التوقيتات من words/s19.json.
// جدول المؤثرات (صفوف «الربط»): داشبورد على خلفية داكنة بدل الخريطة: ميني ماب صغيرة في الركن،
// وكل ملف ليه رقم (١ أفريقيا، ٢ الشرق الأوسط، ٣ عالمي)، والخطوط بتترسم واحد ورا التاني مع كل جملة؛
// تلات كروت مرقمة بتنوّر مع كل ربط، والتنوير الكامل على «كلها بتتحرك في نفس الشهر».
// كل النصوص من جمل السكريبت المنطوقة بس — مفيش عبارات من الخطة.
(() => {
const cam = camPath([
  { t: 0,      c: [35, 30], z: 4.0, p: 0, b: 0 },
  { t: 103.27, c: [35, 30], z: 4.0, p: 0, b: 0 },
]);

// الملفات التلاتة: ١ أفريقيا (يمين، بداية القراءة)، ٢ الشرق الأوسط (نص)، ٣ عالمي (شمال)
const FILES = [
  { n: '١', name: 'أفريقيا',       x: 1330, acc: '#3ddc84', rgb: '61,220,132' },
  { n: '٢', name: 'الشرق الأوسط',  x: 710,  acc: '#4d9fff', rgb: '77,159,255' },
  { n: '٣', name: 'عالمي',         x: 90,   acc: '#ffd34d', rgb: '255,211,77' },
];
const CARD_Y = 245, CARD_W = 500, CARD_H = 330;
const nodeOf = i => [FILES[i].x + CARD_W / 2, CARD_Y + CARD_H + 26]; // نقطة الربط تحت الكارت

// سطور كل كارت: [النص من السكريبت، وقت الظهور = أول كلمة في الجملة]
// أفريقيا
const LINES_1 = [
  ['الإمارات سابت الرباعية', 54.47],                    // «الإمارات» s=54.47
  ['النيل الأزرق على حدود إثيوبيا', 58.51],             // «الجيش» s=58.51
  ['الضغط على حدود مصر زاد', 64.91],                    // «يعني» s=64.91
  ['مصر بتتحرك في تلات جبهات', 73.05],                  // «مصر» s=73.05
];
// الشرق الأوسط
const LINES_2 = [
  ['الحرب الأمريكية الإيرانية', 3.55],                  // «الحرب» s=3.55
  ['الرياض بترد على الأرض اليمنية', 12.81],              // «والرياض» s=12.81
  ['هرمز هيحدد التصعيد هيكبر ولا هيقف', 16.35],         // «ومضيق» s=16.35
  ['سوريا وإسرائيل مربوطين بالتوقيت', 32.51],            // «وسوريا» s=32.51
];
// عالمي
const LINES_3 = [
  ['أوكرانيا مش بعيدة عن الخريطة دي', 82.65],           // «وأوكرانيا» s=82.65
  ['المفاوضات واقفة', 85.03],                           // «المفاوضات» s=85.03
  ['الحرب الروسية وصلت شاطئ ليبيا', 88.71],             // «والحرب» s=88.71
  ['القاهرة بتتكلم مع بنغازي', 93.42],                  // «والقاهرة» s=93.42
];
const ALL_LINES = [LINES_1, LINES_2, LINES_3];

// خطوط الربط: [من ملف، لملف، وقت الرسم = أول كلمة في جملة الربط، اللون]
const LINKS = [
  [1, 0, 2.59, '#ffd34d'],   // «هتلاقي» s=2.59 — الحرب بتحرك معظم الملفات
  [1, 2, 2.59, '#ffd34d'],   // «هتلاقي» s=2.59
  [1, 0, 32.51, '#4d9fff'],  // «وسوريا» s=32.51 — سوريا وإسرائيل مربوطين بالتوقيت
  [0, 1, 51.27, '#3ddc84'],  // «وفي» s=51.27 — وفي أفريقيا الخيط تاني
  [0, 2, 82.65, '#ffd34d'],  // «وأوكرانيا» s=82.65 — أوكرانيا مش بعيدة
  [2, 1, 88.71, '#ffd34d'],  // «والحرب» s=88.71 — الحرب الروسية وصلت شاطئ ليبيا
];

// شريط جملة الربط الحالية: [الوقت، سطور من السكريبت]
const STRIPS = [
  [2.59,  ['الحرب الأمريكية الإيرانية هي اللي بتحرك معظم الملفات']],
  [7.33,  ['الحوثيين بيضربوا في توقيت الحرب على إيران']],                       // «الحثيين» s=7.33 (السكريبت: الحوثيين)
  [16.35, ['ومضيق هرمز هو اللي هيحدد إذا كان التصعيد ده', 'هيكبر ولا هيقف']],
  [32.51, ['وسوريا وإسرائيل مربوطين بنفس التوقيت']],
  [40.13, ['الكنيست بيصوّت على حكومة غادي آيزنكوت يوم ١٠ ديسمبر']],           // «والكنيست» s=40.13
  [51.27, ['وفي أفريقيا الخيط تاني بس بنفس المنطق']],
  [64.91, ['الضغط على حدود مصر الجنوبية والشرقية زاد']],
  [73.05, ['مصر بتتحرك في تلات جبهات في وقت واحد:', 'الدبلوماسية الإقليمية في الدوحة، وليبيا في الغرب، والتعدين والحدود في الجنوب']],
  [82.65, ['وأوكرانيا مش بعيدة عن الخريطة دي']],
  [97.65, ['فالملفات التلاتة مش منفصلة، كلها بتتحرك في نفس الشهر']],          // «فالملفات» s=97.65
];

function fitPx(c, wt, px, text, maxW) { while (px > 18 && tw(c, wt, px, text) > maxW) px -= 1; return px; }

function fileCard(t, i, active) {
  const f = FILES[i], c = uctx;
  const o = seg(t, 0.4, 1.1) * (1 - seg(t, 102.4, 103.27));
  if (o <= 0.02) return;
  const glow = active ? 0.65 + 0.35 * Math.sin(t * 5) : 0;
  c.save(); c.globalAlpha = o;
  c.shadowColor = active ? f.acc : 'rgba(0,0,0,.7)';
  c.shadowBlur = active ? 42 : 30; c.shadowOffsetY = 12;
  rrect(c, f.x, CARD_Y, CARD_W, CARD_H, 20);
  c.fillStyle = `rgba(10,16,26,${active ? 0.97 : 0.88})`; c.fill();
  c.shadowColor = 'transparent';
  c.lineWidth = active ? 3.5 : 2;
  c.strokeStyle = `rgba(${f.rgb},${active ? 0.95 : 0.45})`; c.stroke();
  // الرقم في دايرة
  const cx = f.x + CARD_W - 62, cy = CARD_Y + 58;
  c.beginPath(); c.arc(cx, cy, 34, 0, 7);
  c.fillStyle = `rgba(${f.rgb},${active ? 0.95 : 0.55})`; c.fill();
  font(c, 900, 40); c.direction = 'rtl'; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillStyle = '#0b1220'; c.fillText(f.n, cx, cy + 2);
  rtext(c, f.name, f.x + CARD_W - 112, CARD_Y + 72, 900, 42, f.acc);
  c.strokeStyle = `rgba(${f.rgb},.35)`; c.lineWidth = 1.5;
  c.beginPath(); c.moveTo(f.x + 28, CARD_Y + 108); c.lineTo(f.x + CARD_W - 28, CARD_Y + 108); c.stroke();
  // السطور بتظهر على كلماتها وبتفضل جوه الكارت (خط بيصغّر لو لزم)
  ALL_LINES[i].forEach(([ln, t0], j) => {
    if (t < t0) return;
    const on = seg(t, t0, t0 + 0.45);
    c.save(); c.globalAlpha = o * on;
    c.beginPath(); c.arc(f.x + CARD_W - 42, CARD_Y + 148 + j * 52, 6, 0, 7);
    c.fillStyle = f.acc; c.fill();
    const px = fitPx(c, 700, 29, ln, CARD_W - 96);
    rtext(c, ln, f.x + CARD_W - 62, CARD_Y + 158 + j * 52, 700, px, '#e6ebf3');
    c.restore();
  });
  // نقطة الربط تحت الكارت
  const [nx, ny] = nodeOf(i);
  c.beginPath(); c.arc(nx, ny, active ? 13 + 3 * Math.sin(t * 8) : 9, 0, 7);
  c.fillStyle = f.acc; c.shadowColor = f.acc; c.shadowBlur = active ? 26 : 8; c.fill();
  c.restore();
}

// خط ربط بيترسم تدريجياً بين نقطتين تحت الكروت، والنقطتين بينوّروا
function linkLine(t, a, b, t0, color, isActive) {
  if (t < t0) return;
  const k = E.inOut(seg(t, t0, t0 + 2.2));
  const [ax, ay] = nodeOf(a), [bx, by] = nodeOf(b);
  const mx = (ax + bx) / 2, my = Math.max(ay, by) + 64; // منحنى لتحت
  const c = uctx; c.save();
  c.globalAlpha = isActive ? 0.95 : 0.38;
  c.strokeStyle = color; c.lineWidth = isActive ? 4.5 : 3; c.lineCap = 'round';
  c.shadowColor = color; c.shadowBlur = isActive ? 18 : 6;
  c.setLineDash([12, 9]); c.lineDashOffset = -t * 36;
  c.beginPath();
  const steps = 40, upto = Math.max(2, Math.floor(steps * k));
  for (let s = 0; s <= upto; s++) {
    const u = s / steps;
    const px = (1 - u) * (1 - u) * ax + 2 * (1 - u) * u * mx + u * u * bx;
    const py = (1 - u) * (1 - u) * ay + 2 * (1 - u) * u * my + u * u * by;
    if (s === 0) c.moveTo(px, py); else c.lineTo(px, py);
  }
  c.stroke(); c.setLineDash([]);
  if (k >= 1 && isActive) {
    for (const [nx, ny] of [[ax, ay], [bx, by]]) {
      c.beginPath(); c.arc(nx, ny, 16 + 4 * Math.sin(t * 8), 0, 7);
      c.strokeStyle = color; c.lineWidth = 3; c.stroke();
    }
  }
  c.restore();
}

// ميني ماب صغيرة في الركن: رسم مبسّط (مش خريطة بلاطات) بدبابيس مرقمة للملفات التلاتة
function miniMap(t, active) {
  const c = uctx, x = 90, y = 700, w = 330, h = 185;
  const o = seg(t, 0.4, 1.1) * (1 - seg(t, 102.4, 103.27));
  if (o <= 0.02) return;
  c.save(); c.globalAlpha = o;
  rrect(c, x, y, w, h, 16); c.fillStyle = 'rgba(7,13,22,.94)'; c.fill();
  c.lineWidth = 1.5; c.strokeStyle = 'rgba(143,214,255,.4)'; c.stroke();
  c.save(); rrect(c, x, y, w, h, 16); c.clip();
  // كتل يابسة مبسّطة
  c.fillStyle = 'rgba(61,220,132,.16)';
  c.beginPath(); c.moveTo(x + 30, y + 60); c.lineTo(x + 130, y + 42); c.lineTo(x + 165, y + 105); c.lineTo(x + 120, y + 165); c.lineTo(x + 55, y + 155); c.closePath(); c.fill();
  c.fillStyle = 'rgba(77,159,255,.18)';
  c.beginPath(); c.moveTo(x + 150, y + 30); c.lineTo(x + 255, y + 22); c.lineTo(x + 300, y + 70); c.lineTo(x + 235, y + 112); c.lineTo(x + 168, y + 88); c.closePath(); c.fill();
  c.fillStyle = 'rgba(255,211,77,.15)';
  c.beginPath(); c.moveTo(x + 205, y + 108); c.lineTo(x + 315, y + 100); c.lineTo(x + 322, y + 168); c.lineTo(x + 230, y + 172); c.closePath(); c.fill();
  // خطوط ربط منقّطة بين الدبابيس
  const pins = [[x + 105, y + 108], [x + 222, y + 62], [x + 272, y + 138]];
  c.strokeStyle = 'rgba(230,235,243,.35)'; c.lineWidth = 2; c.setLineDash([5, 6]);
  c.beginPath(); c.moveTo(pins[0][0], pins[0][1]); c.lineTo(pins[1][0], pins[1][1]); c.lineTo(pins[2][0], pins[2][1]); c.stroke();
  c.setLineDash([]);
  pins.forEach(([px, py], i) => {
    const on = active[i];
    c.beginPath(); c.arc(px, py, on ? 17 + 2 * Math.sin(t * 8) : 14, 0, 7);
    c.fillStyle = FILES[i].acc; c.shadowColor = FILES[i].acc; c.shadowBlur = on ? 20 : 5; c.fill();
    c.shadowColor = 'transparent';
    font(c, 900, 20); c.direction = 'rtl'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = '#0b1220'; c.fillText(FILES[i].n, px, py + 1);
  });
  c.restore();
  c.restore();
}

// شريط جملة الربط الحالية (نص السكريبت بس)
function strip(t) {
  let cur = null;
  for (const s of STRIPS) if (t >= s[0]) cur = s;
  if (!cur) return;
  const [t0, lines] = cur;
  const o = seg(t, t0, t0 + 0.45) * (1 - seg(t, 102.4, 103.27));
  if (o <= 0.02) return;
  const c = uctx, x = 455, y = 700, w = 1375, h = 185;
  c.save(); c.globalAlpha = o;
  c.shadowColor = 'rgba(0,0,0,.7)'; c.shadowBlur = 32; c.shadowOffsetY = 10;
  rrect(c, x, y, w, h, 18); c.fillStyle = 'rgba(8,14,24,.93)'; c.fill(); c.shadowColor = 'transparent';
  c.lineWidth = 2; c.strokeStyle = 'rgba(255,211,77,.5)'; c.stroke();
  lines.forEach((ln, i) => {
    const px = fitPx(c, i === 0 ? 900 : 700, i === 0 ? 38 : 30, ln, w - 80);
    rtext(c, ln, x + w - 40, y + (lines.length === 1 ? 112 : 78 + i * 58), i === 0 ? 900 : 700, px, i === 0 ? '#fff' : '#8fd6ff');
  });
  c.restore();
}

window.SCENE = {
  duration: 103.27,
  camera: cam,
  draw(t) {
    const post = {};
    highlight([], 0, 0); // داشبورد داكن بدل الخريطة الكبيرة — قرار السكريبت

    // خلفية داكنة + شبكة خفيفة
    const c = uctx;
    c.save();
    const g = c.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, '#08121c'); g.addColorStop(0.5, '#050a11'); g.addColorStop(1, '#03060a');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.globalAlpha = 0.035; c.strokeStyle = '#8fd6ff'; c.lineWidth = 1;
    for (let gx = 0; gx <= W; gx += 80) { c.beginPath(); c.moveTo(gx, 0); c.lineTo(gx, H); c.stroke(); }
    for (let gy = 0; gy <= H; gy += 80) { c.beginPath(); c.moveTo(0, gy); c.lineTo(W, gy); c.stroke(); }
    c.restore();

    // عنوان الداشبورد من جملة السكريبت
    // «لو» from words/s19.json — s=0.00
    if (t > 0.0) {
      const o = seg(t, 0.0, 0.6) * (1 - seg(t, 102.4, 103.27));
      chip(uctx, 'القصص مترابطة بالتوقيت والقرار مش بالجغرافيا', 960, 185, { ax: 0.5, ay: 0.5, o, px: 30, color: '#ffd34d', bg: 'rgba(30,18,6,.88)', border: 'rgba(255,211,77,.45)' });
    }

    // أنهي ملفات منوّرة دلوقتي: آخر خط ربط اترسم، والتنوير الكامل في الآخر
    // «كلها» from words/s19.json — s=100.75
    const active = [false, false, false];
    let lastLink = -1;
    LINKS.forEach((L, i) => { if (t >= L[2]) lastLink = i; });
    if (t >= 100.75) { active[0] = active[1] = active[2] = true; }
    else if (lastLink >= 0) { active[LINKS[lastLink][0]] = true; active[LINKS[lastLink][1]] = true; }
    else active[1] = true;

    LINKS.forEach(([a, b, t0, color], i) => linkLine(t, a, b, t0, color, i === lastLink || t >= 100.75));
    FILES.forEach((_, i) => fileCard(t, i, active[i]));
    miniMap(t, active);
    strip(t);

    // الشريط السفلي (أقل من ٤٥ حرف)
    // «لو» from words/s19.json — s=0.00
    lower('l1', 'تحليل', 'الربط بالتوقيت والقرار', t, 0.5, 97.65);
    // «فالملفات» from words/s19.json — s=97.65
    lower('l2', 'تحليل', 'الملفات التلاتة مش منفصلة', t, 97.65, 103.27);

    section(t, 'إزاي القصص بتربط ببعض', '');
    bug(t, 'الأسبوع على الخريطة | ١٠ ديسمبر ٢٠٢٦');
    attribution();
    return post;
  },
};
})();

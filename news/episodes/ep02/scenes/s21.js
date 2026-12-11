// الحلقة ٢ — المشهد ٢١: خاتمة الاشتراك (صوت منفصل: input/outro-subscribe.mpeg، ٩.٢ ث)
// التوقيتات من الصوت نفسه (silencedetect): «قبل ما تمشي» 0.32 · «اشترك في القناة» 1.46 · «وفعّل الجرس» ~2.45
// · «عشان حلقة الأسبوع الجاي…» 3.80 · «وشكرًا إنك كمّلت معايا…» 7.13 · نهاية الكلام 8.76
(() => {
const cam = camPath([
  { t: 0,  c: [35, 30], z: 4.0, p: 0, b: 0 },
  { t: 10, c: [35, 30], z: 4.0, p: 0, b: 0 },
]);
const ease = x => 1 - Math.pow(1 - clamp(x), 3);
const back = x => { x = clamp(x); const s = 1.7; return 1 + (s + 1) * Math.pow(x - 1, 3) + s * Math.pow(x - 1, 2); };

function centerText(c, text, y, wt, px, color, o) {
  if (o <= 0.01) return;
  c.save(); c.globalAlpha = o; font(c, wt, px); c.direction = 'rtl'; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillStyle = color; c.fillText(text, W / 2, y); c.restore();
}

// زرار الاشتراك: بيظهر، بيتداس، وبيتحول لـ«مشترك ✓»
function subscribeBtn(c, t) {
  if (t < 1.46) return;
  const cx = 860, cy = 540, w = 400, h = 104;
  const appear = back(seg(t, 1.46, 1.95));
  const press = t > 2.15 && t < 2.4 ? 1 - 0.08 * Math.sin(seg(t, 2.15, 2.4) * Math.PI) : 1;
  const done = seg(t, 2.3, 2.5);
  const s = appear * press;
  c.save(); c.translate(cx, cy); c.scale(s, s);
  c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 30; c.shadowOffsetY = 10;
  rrect(c, -w / 2, -h / 2, w, h, 52);
  const r = Math.round(220 - 160 * done), g = Math.round(38 + 22 * done), b = Math.round(38 + 30 * done);
  c.fillStyle = `rgb(${r},${g},${b})`; c.fill(); c.shadowColor = 'transparent';
  font(c, 900, 50); c.direction = 'rtl'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#fff';
  c.globalAlpha = 1 - done; c.fillText('اشترك', 0, 4);
  c.globalAlpha = done; c.fillText('مشترك ✓', 0, 4);
  c.restore();
}

// الجرس: بيظهر على «وفعّل الجرس» وبيرن، وعليه نقطة إشعار
function bell(c, t) {
  if (t < 2.45) return;
  const cx = 1180, cy = 540; // مسافة ٤٠ بكسل عن الزرار، والاتنين في النص
  const appear = back(seg(t, 2.45, 2.85));
  const ring = t > 2.7 && t < 4.2 ? Math.sin((t - 2.7) * 28) * 0.35 * (1 - seg(t, 2.7, 4.2)) : 0;
  c.save(); c.translate(cx, cy); c.scale(appear * 1.5, appear * 1.5);
  // دايرة خلفية
  c.beginPath(); c.arc(0, 0, 52, 0, 7); c.fillStyle = 'rgba(255,211,77,.14)'; c.fill();
  c.lineWidth = 2; c.strokeStyle = 'rgba(255,211,77,.55)'; c.stroke();
  c.save(); c.translate(0, -30); c.rotate(ring); c.translate(0, 30);
  c.fillStyle = '#ffd34d';
  c.beginPath(); c.moveTo(-24, 14); c.quadraticCurveTo(-24, -30, 0, -32); c.quadraticCurveTo(24, -30, 24, 14);
  c.lineTo(31, 22); c.lineTo(-31, 22); c.closePath(); c.fill();
  c.beginPath(); c.arc(0, -35, 5, 0, 7); c.fill();
  c.beginPath(); c.arc(0 + ring * 18, 29, 7, 0, 7); c.fill();
  c.restore();
  // نقطة الإشعار
  const dot = back(seg(t, 3.0, 3.3));
  if (dot > 0) { c.beginPath(); c.arc(24, -26, 11 * dot, 0, 7); c.fillStyle = '#ff3b3b'; c.fill(); c.lineWidth = 3; c.strokeStyle = '#0a101c'; c.stroke(); }
  // موجات الرنة
  if (t > 2.7 && t < 4.2) {
    const o = 1 - seg(t, 2.7, 4.2);
    c.strokeStyle = `rgba(255,211,77,${0.7 * o})`; c.lineWidth = 3;
    for (const sgn of [-1, 1]) for (const rr of [44, 58]) { c.beginPath(); c.arc(0, -6, rr, sgn > 0 ? -0.5 : Math.PI - 0.4, sgn > 0 ? 0.4 : Math.PI + 0.5); c.stroke(); }
  }
  c.restore();
}

window.SCENE = {
  duration: 10.0,
  camera: cam,
  draw(t) {
    const post = {};
    highlight([], 0, 0);
    const c = uctx;
    c.save();
    const g = c.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, '#0a101c'); g.addColorStop(0.5, '#060a12'); g.addColorStop(1, '#03060a');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.restore();

    // السطر الأول: «قبل ما تمشي» ← بيتبدل بالشكر على «وشكرًا» 7.13
    centerText(c, 'قبل ما تمشي', 330, 900, 64, '#ffffff', ease(seg(t, 0.32, 0.8)) * (1 - seg(t, 6.85, 7.13)));
    centerText(c, 'وشكرًا إنك كمّلت معايا لآخر الفيديو', 330, 900, 60, '#ffffff', ease(seg(t, 7.13, 7.6)));

    subscribeBtn(c, t);
    bell(c, t);

    // السطر التاني على «عشان» 3.80
    centerText(c, 'عشان حلقة الأسبوع الجاي توصلك أول ما تنزل', 735, 700, 42, '#ffd34d', ease(seg(t, 3.8, 4.3)));

    bug(t, 'الأسبوع على الخريطة | ١٠ ديسمبر ٢٠٢٦');

    // تعتيم للأسود في الآخر
    const fade = seg(t, 9.35, 10.0);
    if (fade > 0) { c.save(); c.globalAlpha = fade; c.fillStyle = '#000'; c.fillRect(0, 0, W, H); c.restore(); }
    return post;
  },
};
})();

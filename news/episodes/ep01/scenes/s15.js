// مشهد 15 — كارت الاشتراك (8.3ث). كتابة Claude: مسودة Nemotron كانت بترسم الكلام برّه الكارت (x=60 محاذاة يمين) وفيها «لايك» مش في النص
(() => {
const cam = camPath([
  { t: 0,   c: [20, 28], z: 1.9, p: 0, b: 0 },
  { t: 8.3, c: [34, 26], z: 1.8, p: 0, b: 0, ease: E.lin },
]);
window.SCENE = {
  duration: 8.3,
  async init() {},
  camera: cam,
  draw(t) {
    const post = {}, c = uctx;
    // تعتيم خفيف ورا الكارت
    const kd = seg(t, 0.2, 0.8) * (1 - seg(t, 7.7, 8.3));
    c.save(); c.globalAlpha = 0.45 * kd; c.fillStyle = '#05080f'; c.fillRect(0, 0, 1920, 1080); c.restore();
    const out = 1 - seg(t, 7.7, 8.3);
    chip(c, 'عايز تختار الملف الجاي بنفسك؟', 960, 290, { o: seg(t, 0.4, 0.9) * out, s: lerp(1.3, 1.45, E.outBack(seg(t, 0.4, 1.0))), color: '#fff', border: '#ffd93d' });
    const steps = [['① اشترك', 2.9, '#ff4d4d'], ['② فعّل الجرس 🔔', 3.6, '#ffd93d'], ['③ اكتب الملف في كومنت', 4.7, '#4ecdc4']];
    steps.forEach(([s, tin, col], i) => {
      const k = seg(t, tin, tin + 0.35);
      chip(c, s, 960, 440 + i * 100, { o: k * out, s: lerp(1.0, 1.3, E.outBack(k)) * (1 + 0.06 * Math.max(0, 1 - Math.abs(t - tin - 0.4) * 4)), color: col, border: col });
    });
    chip(c, 'وأنا هبدأ بيه على طول', 960, 780, { o: seg(t, 5.9, 6.4) * out, color: '#9cc2ff', border: '#4d8dff', s: 1.15 });
    bug(t, 'الأسبوع على الخريطة | ٥ ديسمبر ٢٠٢٦');
    attribution();
    return post;
  },
};
})();

// صورة الحلقة ٢ على يوتيوب (نفس ستايل الحلقة ١): خريطة + نبضات حمرا على أماكن الأسبوع + عنوان كبير + شارة الحلقة.
(() => {
const cam = camPath([
  { t: 0, c: [38, 22], z: 3.55, p: 0, b: 0 },
  { t: 1, c: [38, 22], z: 3.55, p: 0, b: 0 },
]);
window.SCENE = {
  duration: 1.0,
  camera: cam,
  draw(t) {
    const post = {};
    highlight([], 0, 0);
    const T = 0.55 + t * 0.3; // لحظة النبضات مفتوحة
    pulse([46.7, 24.7], T, { r: 46, rings: 3 });            // الرياض
    pulse([56.3, 26.6], T + 0.4, { r: 40, rings: 3 });      // هرمز
    pulse([35.2, 31.8], T + 0.8, { r: 34, rings: 2, color: '#ff5a2d' }); // القدس
    pulse([34.36, 11.79], T + 1.1, { r: 36, rings: 2, color: '#ff5a2d' }); // الدمازين
    const c = uctx;
    // تعتيم ناحية اليمين عشان الكلام يبان
    const g = c.createLinearGradient(W * 0.45, 0, W, 0);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.45, 'rgba(0,0,0,.55)'); g.addColorStop(1, 'rgba(0,0,0,.8)');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    const xr = W - 90;
    c.save(); c.shadowColor = 'rgba(0,0,0,.85)'; c.shadowBlur = 30;
    rtext(c, 'أسبوع', xr, 330, 900, 190, '#ffffff');
    rtext(c, 'التنفيذ', xr, 560, 900, 210, '#ffd34d');
    c.restore();
    c.fillStyle = '#e0242e'; c.fillRect(xr - 760, 620, 760, 10);
    c.save(); c.shadowColor = 'rgba(0,0,0,.85)'; c.shadowBlur = 20;
    rtext(c, 'اليمن · إسرائيل · إيران · السودان', xr, 735, 700, 62, '#ffffff');
    c.restore();
    // شارة الحلقة
    font(c, 900, 58); const bw = tw(c, 900, 58, 'الحلقة 2') + 90;
    rrect(c, xr - bw, 800, bw, 112, 18); c.fillStyle = '#e0242e'; c.fill();
    rtext(c, 'الحلقة 2', xr - 45, 878, 900, 58, '#ffffff');
    return post;
  },
};
})();

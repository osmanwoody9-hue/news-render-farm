// الحلقة ٣ — المشهد ٠٤: غزة — حصاد مؤكد وواقع مرير
(() => {
function counter(x, y, labelText, val, t, tin, tout, color) {
  if (t < tin || t > tout) return;
  const o = seg(t, tin, tin + 0.5) * (1 - seg(t, tout - 0.4, tout));
  const k = seg(t, tin + 0.2, tin + 1.8);
  const v = Math.floor(val * k);
  uctx.save(); uctx.globalAlpha = o; font(uctx, 800, 46); uctx.fillStyle = color || '#fff';
  uctx.textAlign = 'center'; uctx.textBaseline = 'middle'; uctx.fillText(toAr(String(v)), x, y);
  font(uctx, 600, 24); uctx.fillStyle = '#ddd'; uctx.fillText(labelText, x, y + 42);
  uctx.restore();
}

window.SCENE = {
  duration: 61.5,
  camera: CAM([
    { at: [34.40, 31.42], z: 9.6, from: 0.0, to: 61.5 },
  ]),
  cards: [
    { text: 'حصاد مؤكد', side: 'R', from: 0.98, to: 5.2, row: 0 },
    { text: 'وقف نار ولا النار لسه شغالة؟', side: 'R', from: 26.14, to: 33.0, row: 0, s: 0.75, color: '#ffd34d', border: 'rgba(255,211,77,.6)' },
    { text: 'الجيش الإسرائيلي: 5 جنود تأتلوا', side: 'L', from: 31.94, to: 38.2, row: 0, color: '#eee', border: 'rgba(200,200,200,.45)' },
    { text: 'مفيش جهة مستقلة اتأكدت من كل حالة', side: 'L', from: 39.34, to: 44.0, row: 1, color: '#ffd34d', border: 'rgba(255,211,77,.5)' },
    { text: 'ما اتأكدش', side: 'R', from: 40.4, to: 44.0, row: 1, kind: 'stamp' },
    { text: 'الشتاء والناس في خيام', side: 'R', from: 44.18, to: 50.0, row: 0, color: '#dff3ff', border: 'rgba(160,210,255,.5)' },
    { text: 'آخر وقود للمستشفيات: 2 ديسمبر', side: 'L', from: 48.62, to: 55.2, row: 0, color: '#ffd0a0', border: 'rgba(255,180,120,.55)' },
    { text: 'إسرائيل: دخلت خيام ومساعدات شتوية', side: 'L', from: 54.48, to: 60.0, row: 1, color: '#eee', border: 'rgba(200,200,200,.45)' },
    { text: 'روايتين... والبرد بيدرب الكل', side: 'R', from: 58.4, to: 61.4, row: 0 },
  ],
  draw(t) {
    const post = {};

    counter(1450, 360, 'ضحايا موثقين — وزارة غزة (15 ديسمبر)', 74903, t, 3.08, 18.0, '#ffb0b0');
    counter(1450, 360, 'قتلى بعد وقف النار', 1785, t, 20.52, 30.0, '#ff8a8a');

    if (t >= 44.18 && t < 58.2) {
      const o = seg(t, 44.18, 45.0) * (1 - seg(t, 57.6, 58.2));
      uctx.save(); uctx.globalAlpha = o * 0.22; uctx.strokeStyle = '#9fd3ff'; uctx.lineWidth = 1;
      for (let i = 0; i < 80; i++) { const x = (i * 29 + (t * 120) % 1920) % 1920; const y = ((i * 53 + t * 220) % 900) + 80; uctx.beginPath(); uctx.moveTo(x, y); uctx.lineTo(x - 6, y + 14); uctx.stroke(); }
      uctx.restore();
    }

    drawCards(t);
    section(t, 'غزة | حصاد مؤكد', '');
    bug(t, 'الأسبوع على الخريطة | 11–16 ديسمبر 2026');
    attribution();
    return post;
  },
};
})();

// الحلقة ٣ — المشهد ٠٤: غزة — أرقام ما بعد وقف النار والشتاء
(() => {
function counter(x, y, labelText, val, t, tin, tland, tout, color) {
  if (t < tin || t > tout) return;
  const o = seg(t, tin, tin + 0.5) * (1 - seg(t, tout - 0.4, tout));
  const k = seg(t, tin + 0.2, tland);
  const v = Math.floor(val * k);
  uctx.save(); uctx.globalAlpha = o; font(uctx, 800, 46); uctx.fillStyle = color || '#fff';
  uctx.textAlign = 'center'; uctx.textBaseline = 'middle'; uctx.fillText(toAr(String(v)), x, y);
  font(uctx, 600, 24); uctx.fillStyle = '#ddd'; uctx.fillText(labelText, x, y + 42);
  uctx.restore();
}

function tent(x, y, s, a) {
  uctx.save(); uctx.globalAlpha = a;
  uctx.fillStyle = '#d8c9a8'; uctx.strokeStyle = '#9a8b6a'; uctx.lineWidth = 2;
  uctx.beginPath(); uctx.moveTo(x - s, y + s * 0.55); uctx.lineTo(x, y - s * 0.55); uctx.lineTo(x + s, y + s * 0.55); uctx.closePath(); uctx.fill(); uctx.stroke();
  uctx.beginPath(); uctx.moveTo(x, y - s * 0.55); uctx.lineTo(x, y + s * 0.55); uctx.stroke();
  uctx.fillStyle = 'rgba(60,50,35,0.45)';
  uctx.beginPath(); uctx.moveTo(x - s * 0.18, y + s * 0.55); uctx.lineTo(x, y + s * 0.05); uctx.lineTo(x + s * 0.18, y + s * 0.55); uctx.closePath(); uctx.fill();
  uctx.restore();
}

window.SCENE = {
  duration: 61.5,
  camera: CAM([
    { at: [34.40, 31.42], z: 9.6, from: 0.0, to: 61.5 },
  ]),
  cards: [
    { text: 'أرقام غزة', side: 'R', from: 0.98, to: 4.8, row: 0 },
    { text: 'ما اتأكدش', side: 'R', from: 5.0, to: 18.0, row: 1, kind: 'stamp', s: 0.7 },
    { text: 'ما اتأكدش', side: 'R', from: 20.52, to: 29.6, row: 1, kind: 'stamp', s: 0.7 },
    { text: 'وقف نار ولا النار لسه شغالة؟', side: 'L', from: 26.14, to: 29.4, row: 0, color: '#ffd34d', border: 'rgba(255,211,77,.6)' },
    { text: 'الجيش الإسرائيلي: 5 جنود اتقتلوا', side: 'L', from: 31.94, to: 38.2, row: 0, color: '#eee', border: 'rgba(200,200,200,.45)' },
    { text: 'مفيش جهة مستقلة اتأكدت من كل حالة', side: 'L', from: 39.34, to: 44.0, row: 1, color: '#ffd34d', border: 'rgba(255,211,77,.5)' },
    { text: 'ما اتأكدش', side: 'R', from: 40.4, to: 44.0, row: 1, kind: 'stamp', s: 0.7 },
    { text: 'الشتاء والناس في خيام', side: 'R', from: 44.18, to: 50.0, row: 0, color: '#dff3ff', border: 'rgba(160,210,255,.5)' },
    { text: 'آخر وقود للمستشفيات: 2 ديسمبر', side: 'L', from: 48.62, to: 55.2, row: 0, color: '#ffd0a0', border: 'rgba(255,180,120,.55)' },
    { text: 'إسرائيل: دخلت خيام ومساعدات شتوية', side: 'L', from: 54.48, to: 60.0, row: 1, color: '#eee', border: 'rgba(200,200,200,.45)' },
    { text: 'روايتين... والبرد بيضرب الكل', side: 'R', from: 58.4, to: 61.4, row: 0 },
  ],
  draw(t) {
    const post = {};

    // العدّاد بيبدأ قبل الرقم بثانية ونص ويكتمل على كلمة 74903 عند 12.42 (مراجعة ميوز: كان بيكمل قبلها بـ7.5ث)
    counter(1450, 330, 'وزارة الصحة في غزة — 15 ديسمبر', 74903, t, 10.9, 12.42, 18.0, '#ffb0b0');
    counter(1450, 330, 'بعد وقف النار — وزارة الصحة في غزة', 1785, t, 20.52, 22.32, 29.6, '#ff8a8a');

    if (t >= 44.18 && t < 58.2) {
      const o = seg(t, 44.18, 45.0) * (1 - seg(t, 57.6, 58.2));
      // مطر واضح (طلب صاحب المشروع ١٨ ديسمبر): سما غامقة + ٣ طبقات قطرات بأحجام وسرعات مختلفة + لمعة برق خفيفة
      uctx.save(); uctx.globalAlpha = o * 0.38; uctx.fillStyle = '#0d1824'; uctx.fillRect(0, 0, 1920, 1080); uctx.restore();
      const layers = [[260, 1.4, 16, 900, 0.45], [200, 2.2, 26, 1300, 0.7], [120, 3.2, 40, 1800, 0.95]];
      layers.forEach(([n, lw, len, sp, a], L) => {
        uctx.save(); uctx.globalAlpha = o * a; uctx.strokeStyle = '#e6f4ff'; uctx.lineWidth = lw; uctx.lineCap = 'round';
        uctx.beginPath();
        for (let i = 0; i < n; i++) {
          const sx = ((i * 7919 + L * 131) % 1997) / 1997 * 2040 - 60, sy = ((i * 104729 + L * 977) % 1009) / 1009 * 1140;
          const y = (sy + t * sp) % 1140 - 60, x = (sx - (t * sp) * 0.25) % 2040; const xx = x < -60 ? x + 2040 : x;
          uctx.moveTo(xx, y); uctx.lineTo(xx - len * 0.25, y + len);
        }
        uctx.stroke(); uctx.restore();
      });
      const fl = (t > 46.0 && t < 46.12) || (t > 52.3 && t < 52.4) ? 0.18 : 0;
      if (fl) { uctx.save(); uctx.globalAlpha = o * fl; uctx.fillStyle = '#ffffff'; uctx.fillRect(0, 0, 1920, 1080); uctx.restore(); }
      const tx = [1080, 1170, 1260, 1350, 1440, 1530, 1620];
      for (let i = 0; i < tx.length; i++) tent(tx[i], 760, 34, o * 0.92);
      uctx.save(); uctx.globalAlpha = o * 0.35; uctx.fillStyle = '#cfeaff';
      for (let i = 0; i < 7; i++) { const gx = 1045 + i * 90; uctx.fillRect(gx, 800, 80, 3); }
      uctx.restore();
    }

    drawCards(t);
    section(t, 'غزة | أرقام ما بعد وقف النار', '');
    bug(t, 'الأسبوع على الخريطة | 11–16 ديسمبر 2026');
    attribution();
    return post;
  },
};
})();

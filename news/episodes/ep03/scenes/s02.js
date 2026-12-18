// الحلقة ٣ — المشهد ٠٢: غزة — طفل اتولد من رحم أمه بعد استشهادها (مواصي)
(() => {
const MAWASI = [34.275, 31.352];
const NASSER = [34.293, 31.346];

window.SCENE = {
  duration: 77.34,
  camera: CAM([
    { at: [38.0, 26.0], z: 4.2,  from: 0.0, to: 0.2 },
    { at: MAWASI,       z: 11.5, from: 2.2, to: 77.34 },
  ]),
  strikes: [
    { id: 'mawasi', unit: 'jet', side: 'israel', from: [34.05, 31.62], to: MAWASI, at: 8.64, fly: 1.6, scale: 1.2 },
    { id: 'ambu', unit: 'ambulance', side: 'neutral', from: MAWASI, to: NASSER, at: 24.36, fly: 6.8, boom: false, scale: 1.8 },
  ],
  cards: [
    { text: 'توفيق أبو موسى — 38 سنة', side: 'R', from: 14.16, to: 18.8, row: 0 },
    { text: 'راوية — شهر تاسع',         side: 'R', from: 19.72, to: 22.2, row: 0 },
    { text: 'نبض الجنين شغال',           side: 'L', from: 29.18, to: 35.2, row: 0, color: '#9ef5a8', border: 'rgba(120,255,140,.6)' },
    { text: 'ولد — عايش',                side: 'R', from: 35.54, to: 39.2, row: 0, color: '#b8f5c0', border: 'rgba(120,220,140,.7)' },
    { text: 'د. نبيل أبو غرارة',         side: 'L', from: 37.1, to: 39.8, row: 1, color: '#dff3ff', border: 'rgba(160,210,255,.5)' },
    { text: 'على جهاز تنفس',             side: 'R', from: 40.56, to: 44.2, row: 0, color: '#dff3ff', border: 'rgba(160,210,255,.6)' },
    { text: 'د. حيدر أبو سنيمة',         side: 'L', from: 44.48, to: 47.0, row: 1, color: '#dff3ff', border: 'rgba(160,210,255,.5)' },
    { text: 'محمد ساعر',                 side: 'L', from: 52.26, to: 54.0, row: 1, color: '#eee', border: 'rgba(200,200,200,.5)' },
    { text: 'فرصته 50 / 50',             side: 'R', from: 54.22, to: 58.2, row: 0, color: '#ffd34d', border: 'rgba(255,211,77,.6)' },
    { text: 'الجيش الإسرائيلي: كان بيستهدف عنصر عسكري', side: 'R', from: 56.96, to: 66.5, row: 1, s: 0.78, color: '#eee', border: 'rgba(200,200,200,.5)' },
    { text: 'ما اتأكدش',                 side: 'R', from: 59.42, to: 66.5, row: 2, kind: 'stamp', s: 0.7 },
    { text: 'عبد الرحمن أبو موسى — ساب ست إخوات', side: 'R', from: 68.34, to: 74.0, row: 0, s: 0.84 },
    { text: 'هل دي حادثة لوحدها؟',        side: 'L', from: 75.14, to: 77.2, row: 0, color: '#ffd34d', border: 'rgba(255,211,77,.7)' },
  ],
  draw(t) {
    const post = {};

    label('mawasi', MAWASI, 'المواصي — خان يونس', t, 2.2, 8.6, { dy: -95, color: '#fff', dot: true });
    label('nasser', NASSER, 'مستشفى ناصر', t, 24.36, 52.0, { dy: 95, color: '#dff3ff', dot: true });

    if (t >= 24.36 && t < 32.0) {
      const a = P(MAWASI), b = P(NASSER);
      const o = seg(t, 24.36, 25.0) * (1 - seg(t, 31.2, 32.0));
      uctx.save(); uctx.globalAlpha = o;
      uctx.strokeStyle = 'rgba(255,255,255,.45)'; uctx.lineWidth = 2; uctx.setLineDash([6,6]);
      uctx.beginPath(); uctx.moveTo(a[0], a[1]); uctx.lineTo(b[0], b[1]); uctx.stroke(); uctx.setLineDash([]);
      uctx.restore();
    }

    if (t >= 29.18 && t < 35.5) {
      const o = seg(t, 29.18, 29.8) * (1 - seg(t, 34.8, 35.5));
      const np = P(NASSER);
      const x = np[0] - 140, y = np[1] - 55, w = 280;
      uctx.save(); uctx.globalAlpha = o; uctx.strokeStyle = 'rgba(120,255,140,.9)'; uctx.lineWidth = 3;
      uctx.beginPath();
      for (let i = 0; i < w; i++) { const tt = (i / w) * 6 + t * 3; const spike = (Math.sin(tt * 2) > 0.92) ? -24 : 0; const yy = y + Math.sin(tt) * 4 + spike; if (i == 0) uctx.moveTo(x + i, yy); else uctx.lineTo(x + i, yy); }
      uctx.stroke(); uctx.restore();
    }

    if (t >= 54.22 && t < 58.2) {
      const o = seg(t, 54.22, 54.7) * (1 - seg(t, 57.6, 58.2));
      const cx = 1200, cy = 260, r = 34;
      uctx.save(); uctx.globalAlpha = o;
      uctx.strokeStyle = 'rgba(255,211,77,.8)'; uctx.lineWidth = 2;
      uctx.beginPath(); uctx.moveTo(cx - 60, cy); uctx.lineTo(cx + 60, cy); uctx.stroke();
      uctx.beginPath(); uctx.moveTo(cx, cy); uctx.lineTo(cx, cy + 28); uctx.stroke();
      uctx.strokeStyle = 'rgba(255,255,255,.7)';
      uctx.beginPath(); uctx.arc(cx - 38, cy - 8, r * 0.55, 0, Math.PI * 2); uctx.stroke();
      uctx.beginPath(); uctx.arc(cx + 38, cy - 8, r * 0.55, 0, Math.PI * 2); uctx.stroke();
      uctx.fillStyle = '#ffd34d'; uctx.font = '700 18px "Noto Naskh Arabic",sans-serif'; uctx.textAlign = 'center'; uctx.textBaseline = 'middle';
      uctx.fillText('50', cx - 38, cy - 8); uctx.fillText('50', cx + 38, cy - 8);
      uctx.restore();
    }

    drawStrikes(t, post);
    drawCards(t);
    section(t, 'غزة | المواصي', '');
    bug(t, 'الأسبوع على الخريطة | 11–16 ديسمبر 2026');
    attribution();
    return post;
  },
};
})();

// الحلقة ٣ — المشهد ٠٢: غزة — طفل اتولد من رحم أمه بعد استشهادها (مواصي)
(() => {
const MAWASI = [34.261, 31.355];
const NASSER = [34.293, 31.346];

window.SCENE = {
  duration: 77.34,
  camera: CAM([
    { at: [38.0, 26.0], z: 4.2,  from: 0.0, to: 0.2 },
    { at: [36.2, 28.0], z: 4.8,  from: 0.6, to: 1.4 },
    { at: [34.5, 30.5], z: 5.2,  from: 1.4, to: 2.2 },
    { at: MAWASI,       z: 11.2, from: 2.2, to: 77.34 },
  ]),
  strikes: [
    { id: 'mawasi', unit: 'jet', side: 'israel', from: [34.62, 31.62], to: MAWASI, at: 8.64, fly: 1.5, scale: 0.55 },
    { id: 'ambu', unit: 'ambulance', side: 'neutral', from: MAWASI, to: NASSER, at: 31.5, fly: 7.2, boom: false },
  ],
  cards: [
    { text: 'توفيق أبو موسى — 38 سنة', side: 'R', from: 14.16, to: 18.8, row: 0 },
    { text: 'راوية — شهر تاسع',         side: 'R', from: 19.72, to: 25.5, row: 0 },
    { text: 'نبض الجنين شغال',           side: 'L', from: 29.18, to: 35.0, row: 0, color: '#9ef5a8', border: 'rgba(120,255,140,.6)' },
    { text: 'ولد — عايش',                side: 'R', from: 35.54, to: 40.4, row: 0, color: '#b8f5c0', border: 'rgba(120,220,140,.7)' },
    { text: 'على جهاز تنفس',             side: 'R', from: 40.68, to: 45.0, row: 1, color: '#dff3ff', border: 'rgba(160,210,255,.6)' },
    { text: 'فرصته 50 / 50',             side: 'L', from: 54.22, to: 59.8, row: 0, color: '#ffd34d', border: 'rgba(255,211,77,.6)' },
    { text: 'الجيش الإسرائيلي: كان بيستهدف عنصر عسكري', side: 'R', from: 58.5, to: 67.2, row: 1, s: 0.8, color: '#eee', border: 'rgba(200,200,200,.5)' },
    { text: 'ما اتأكدش',                 side: 'L', from: 59.56, to: 67.2, row: 1, kind: 'stamp' },
    { text: 'عبد الرحمن أبو موسى — 6 سنين', side: 'R', from: 68.34, to: 74.2, row: 0 },
    { text: 'هل دي حادثة لوحدها؟',        side: 'L', from: 75.3, to: 77.2, row: 0, color: '#ffd34d', border: 'rgba(255,211,77,.7)' },
  ],
  draw(t) {
    const post = {};

    label('mawasi', MAWASI, 'المواصي — خان يونس', t, 2.2, 7.9, { dy: -90, color: '#fff', dot: true });
    label('nasser', NASSER, 'مستشفى ناصر', t, 24.36, 35.5, { dy: 90, color: '#dff3ff', dot: true });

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
      const x = 270, y = 405, w = 360; // تحت كارت «نبض الجنين» مباشرة، مش فوقه
      uctx.save(); uctx.globalAlpha = o; uctx.strokeStyle = 'rgba(120,255,140,.9)'; uctx.lineWidth = 3;
      uctx.beginPath();
      for (let i = 0; i < w; i++) { const tt = (i / w) * 6 + t * 3; const spike = (Math.sin(tt * 2) > 0.92) ? -28 : 0; const yy = y + Math.sin(tt) * 4 + spike; if (i == 0) uctx.moveTo(x + i, yy); else uctx.lineTo(x + i, yy); }
      uctx.stroke(); uctx.restore();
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

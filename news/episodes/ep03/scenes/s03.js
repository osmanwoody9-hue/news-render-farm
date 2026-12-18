// الحلقة ٣ — المشهد ٠٣: غزة — الضربات متواصلة (غزة/خان يونس)
(() => {
const ZEITOUN = [34.465, 31.475];
const DARAJ = [34.465, 31.505];
const KHANYOUNIS = [34.306, 31.346];
const MAGHAZI = [34.385, 31.421];
const NUSEIRAT = [34.393, 31.448];
const JABALIA = [34.486, 31.528];
const BEITLAHIA = [34.500, 31.546];

function hit(ll, when, t) {
  if (t < when || t > when + 1.2) return;
  const p = P(ll); const k = seg(t, when, when + 1.2);
  ctx.save(); ctx.globalAlpha = (1 - k) * 0.8; ctx.fillStyle = '#ffb060';
  ctx.beginPath(); ctx.arc(p[0], p[1], 6 + 18 * k, 0, Math.PI * 2); ctx.fill(); ctx.restore();
}

window.SCENE = {
  duration: 50.18,
  camera: CAM([
    { at: [34.44, 31.47], z: 10.8, from: 0.0, to: 50.18 },
  ]),
  strikes: [
    { id: 'drone1', unit: 'drone', side: 'israel', from: [34.50, 31.42], to: ZEITOUN, at: 6.2, fly: 1.0, boom: false, scale: 2.0 },
    { id: 'drone2', unit: 'drone', side: 'israel', from: ZEITOUN, to: DARAJ, at: 6.6, fly: 0.8, boom: false, scale: 2.0 },
    { id: 'drone3', unit: 'drone', side: 'israel', from: DARAJ, to: KHANYOUNIS, at: 8.2, fly: 1.2, boom: false, scale: 2.0 },
    { id: 'drone4', unit: 'drone', side: 'israel', from: KHANYOUNIS, to: MAGHAZI, at: 9.8, fly: 1.2, boom: false, scale: 2.0 },
    { id: 'drone5', unit: 'drone', side: 'israel', from: MAGHAZI, to: NUSEIRAT, at: 10.8, fly: 1.0, boom: false, scale: 2.0 },
    { id: 'drone6', unit: 'drone', side: 'israel', from: NUSEIRAT, to: JABALIA, at: 12.4, fly: 1.0, boom: false, scale: 2.0 },
    { id: 'drone7', unit: 'drone', side: 'israel', from: JABALIA, to: BEITLAHIA, at: 12.8, fly: 0.8, boom: false, scale: 2.0 },
  ],
  cards: [
    { text: 'الضربات متواصلة — 11–15 ديسمبر', side: 'R', from: 3.0, to: 5.8, row: 0 },
    { text: 'موسى خالد موسى — لاعب كرة سلة', side: 'R', from: 20.2, to: 24.6, row: 0 },
    { text: 'الجيش الإسرائيلي: كان نائب قائد في الجهاد الإسلامي', side: 'R', from: 27.2, to: 30.8, row: 0, s: 0.8, color: '#eee', border: 'rgba(200,200,200,.45)' },
    { text: 'ما اتأكدش', side: 'R', from: 31.0, to: 33.0, row: 1, kind: 'stamp', s: 0.7 },
    { text: 'تسعة على الأقل ماتوا — مصادر طبية', side: 'L', from: 35.2, to: 39.0, row: 0, color: '#ffb0b0', border: 'rgba(255,120,120,.6)' },
    { text: 'الجيش الإسرائيلي: 8 من حماس', side: 'L', from: 41.3, to: 46.0, row: 0, color: '#eee', border: 'rgba(200,200,200,.45)' },
    { text: 'حماس: الضربات هي الخرق', side: 'L', from: 47.3, to: 50.0, row: 0, color: '#b8f5c0', border: 'rgba(120,220,140,.6)' },
  ],
  draw(t) {
    const post = {};

    if (t >= 6.02) { pulse(ZEITOUN, t, { color: [255,120,80], r: 14, alpha: 0.22, rings: 1 }); label('zeitoun', ZEITOUN, 'الزيتون/الدرج', t, 6.02, 8.3, { dy: -120, color: '#fff', dot: true }); }
    if (t >= 6.6)  { pulse(DARAJ, t, { color: [255,120,80], r: 10, alpha: 0.18, rings: 1 }); }
    if (t >= 8.04) { pulse(KHANYOUNIS, t, { color: [255,120,80], r: 14, alpha: 0.22, rings: 1 }); label('khan', KHANYOUNIS, 'خان يونس', t, 8.04, 9.5, { dy: -105, color: '#fff', dot: true }); }
    if (t >= 9.3)  { pulse(MAGHAZI, t, { color: [255,120,80], r: 12, alpha: 0.20, rings: 1 }); label('maghazi', MAGHAZI, 'المغازي', t, 9.3, 10.8, { dy: 70, color: '#fff', dot: true }); }
    if (t >= 10.56){ pulse(NUSEIRAT, t, { color: [255,120,80], r: 12, alpha: 0.20, rings: 1 }); label('nus', NUSEIRAT, 'النصيرات', t, 10.56, 12.0, { dy: -70, color: '#fff', dot: true }); }
    if (t >= 12.36){ pulse(BEITLAHIA, t, { color: [255,120,80], r: 12, alpha: 0.20, rings: 1 }); label('beit', BEITLAHIA, 'بيت لاهيا', t, 12.36, 14.5, { dy: -70, color: '#fff', dot: true }); }
    if (t >= 13.24){ pulse(JABALIA, t, { color: [255,120,80], r: 12, alpha: 0.20, rings: 1 }); label('jab', JABALIA, 'جباليا', t, 13.24, 14.5, { dy: 70, color: '#fff', dot: true }); }

    hit(ZEITOUN, 6.2, t); hit(DARAJ, 6.6, t); hit(KHANYOUNIS, 8.2, t); hit(MAGHAZI, 9.8, t); hit(NUSEIRAT, 10.8, t); hit(JABALIA, 12.4, t); hit(BEITLAHIA, 12.8, t);

    drawStrikes(t, post);
    drawCards(t);
    section(t, 'غزة | الضربات متواصلة', '');
    bug(t, 'الأسبوع على الخريطة | 11–16 ديسمبر 2026');
    attribution();
    return post;
  },
};
})();

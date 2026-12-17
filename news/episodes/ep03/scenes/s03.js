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
    { id: 'gazaDrone', unit: 'drone', side: 'israel', from: ZEITOUN, to: JABALIA, at: 12.0, fly: 6.5, boom: false, via: [KHANYOUNIS, MAGHAZI, NUSEIRAT] },
  ],
  cards: [
    { text: 'الضربات متواصلة — 11–15 ديسمبر', side: 'R', from: 3.2, to: 5.2, row: 0 },
    { text: 'موسى خالد موسى — لاعب كرة سلة', side: 'R', from: 19.58, to: 25.8, row: 0 },
    { text: 'الجيش الإسرائيلي: كان نايب قائد في الجهاد', side: 'R', from: 26.52, to: 33.8, row: 1, s: 0.8, color: '#eee', border: 'rgba(200,200,200,.45)' },
    { text: 'ما اتأكدش', side: 'L', from: 28.2, to: 33.8, row: 1, kind: 'stamp' },
    { text: '9+ قتلى — مصادر طبية', side: 'L', from: 33.28, to: 38.5, row: 0, color: '#ffb0b0', border: 'rgba(255,120,120,.6)' },
    { text: 'الجيش الإسرائيلي: 8 من حماس', side: 'L', from: 41.48, to: 46.5, row: 0, color: '#eee', border: 'rgba(200,200,200,.45)' },
    { text: 'حماس: الضربات هي الخرق', side: 'L', from: 47.34, to: 50.0, row: 1, color: '#b8f5c0', border: 'rgba(120,220,140,.6)' },
  ],
  draw(t) {
    const post = {};

    if (t >= 6.02) { pulse(ZEITOUN, t, { color: [255,120,80], r: 14, alpha: 0.22, rings: 1 }); label('zeitoun', ZEITOUN, 'الزيتون/الدرج', t, 6.02, 12.6, { dy: -120, color: '#fff', dot: true }); }
    if (t >= 6.6)  { pulse(DARAJ, t, { color: [255,120,80], r: 10, alpha: 0.18, rings: 1 }); }
    if (t >= 8.04) { pulse(KHANYOUNIS, t, { color: [255,120,80], r: 14, alpha: 0.22, rings: 1 }); label('khan', KHANYOUNIS, 'خان يونس', t, 8.04, 16.0, { dy: -105, color: '#fff', dot: true }); }
    if (t >= 9.3)  { pulse(MAGHAZI, t, { color: [255,120,80], r: 12, alpha: 0.20, rings: 1 }); label('maghazi', MAGHAZI, 'المغازي', t, 9.3, 16.5, { dy: -60, color: '#fff', dot: true }); }
    if (t >= 10.56){ pulse(NUSEIRAT, t, { color: [255,120,80], r: 12, alpha: 0.20, rings: 1 }); label('nus', NUSEIRAT, 'النصيرات', t, 10.56, 16.5, { dy: 70, color: '#fff', dot: true }); }
    if (t >= 12.36){ pulse(JABALIA, t, { color: [255,120,80], r: 12, alpha: 0.20, rings: 1 }); label('jab', JABALIA, 'جباليا', t, 12.36, 18.0, { dy: -60, color: '#fff', dot: true }); }
    if (t >= 12.36){ pulse(BEITLAHIA, t, { color: [255,120,80], r: 12, alpha: 0.20, rings: 1 }); label('beit', BEITLAHIA, 'بيت لاهيا', t, 13.0, 18.0, { dy: 70, color: '#fff', dot: true }); }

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

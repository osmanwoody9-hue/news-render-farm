// الحلقة ٣ — المشهد ١٨: السودان — خيط رابع على حدود إثيوبيا
(() => {
const BLUE_NILE = [34.36, 11.79];
const ETH_BORDER = [34.95, 11.75];
const GERD = [35.09, 11.21];
const DARFUR = [24.88, 12.05];

window.SCENE = {
  duration: 33.52,
  camera: CAM([
    { at: [49.0, 25.5], z: 4.8, from: 0.0, to: 0.8 },
    { at: [35.6, 12.0], z: 6.4, from: 2.4, to: 29.2 },
    { at: [32.5, 19.5], z: 4.6, from: 29.9, to: 33.52, focus: false },
  ]),
  strikes: [
    { id: 'drone_eth', unit: 'drone', side: 'rsf', from: [36.2, 11.8], to: BLUE_NILE, at: 17.18, fly: 2.5, boom: false, scale: 1.8 },
  ],
  cards: [
    { text: 'الخيط الرابع: السودان',           side: 'R', from: 3.94,  to: 5.8,   row: 0, color: '#dff3ff', border: 'rgba(120,180,255,.6)' },
    { text: 'الحرب وصلت للنيل الأزرق',          side: 'L', from: 5.96,  to: 10.5,  row: 0, color: '#ffd0a0', border: 'rgba(255,180,120,.5)' },
    { text: 'قرب حدود إثيوبيا',                side: 'R', from: 10.66, to: 13.0,  row: 0, s: 0.84, color: '#ffd0a0', border: 'rgba(255,180,120,.5)' },
    { text: 'اتهام: مسيرات من جوه إثيوبيا',     side: 'L', from: 13.94, to: 17.5,  row: 0, s: 0.84, color: '#ffd0a0', border: 'rgba(255,180,120,.5)' },
    { text: 'ما اتأكدش',                       side: 'L', from: 13.94, to: 17.5,  row: 1, kind: 'stamp', s: 0.7 },
    { text: 'إثيوبيا: نفي',                    side: 'R', from: 17.68, to: 20.8,  row: 0, s: 0.84, color: '#eee', border: 'rgba(200,200,200,.45)' },
    { text: 'خطر: جرّ دول الجوار',              side: 'L', from: 24.12, to: 26.8,  row: 0, color: '#ffd34d', border: 'rgba(255,211,77,.6)' },
    { text: 'منطقة النيل وسد النهضة',          side: 'R', from: 26.96, to: 29.5,  row: 0, s: 0.84, color: '#ffd0a0', border: 'rgba(255,180,120,.5)' },
    { text: 'مصر ضمن 8 دول',                   side: 'L', from: 29.80, to: 33.52, row: 0, s: 0.84, color: '#dff3ff', border: 'rgba(120,180,255,.6)' },
  ],
  draw(t) {
    const post = {};

    // مصر تنوّر مع كلمة «مصر» (29.80)
    if (t >= 29.8) {
      const o = Math.min(1, (t - 29.8) / 0.4);
      highlight(['Egypt'], 0.38 * o, 0.95 * o, '#ffd34d');
      label('egypt', [30.8, 26.8], 'مصر', t, 30.0, 33.52, { dy: -40, color: '#ffd34d', dot: false });
    } else highlight([], 0, 0);

    label('blueNile', BLUE_NILE, 'النيل الأزرق', t, 9.74, 33.52, { dy: -70, color: '#fff', dot: true });
    label('ethBorder', ETH_BORDER, 'حدود إثيوبيا', t, 10.66, 29.2, { dy: 45, color: '#ffd0a0', dot: true });
    label('gerd', GERD, 'سد النهضة', t, 26.96, 33.52, { dy: 35, color: '#7ec8ff', dot: true });
    label('darfur', DARFUR, 'دارفور', t, 7.76, 10.5, { dy: -60, color: '#aaa', dot: true });

    drawStrikes(t, post);
    drawCards(t);
    section(t, 'السودان | خيط رابع على حدود إثيوبيا', '');
    bug(t, 'الأسبوع على الخريطة | 11–16 ديسمبر 2026');
    attribution();
    return post;
  },
};
})();

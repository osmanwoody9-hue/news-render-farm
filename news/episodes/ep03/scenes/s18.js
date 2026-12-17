// الحلقة ٣ — المشهد ١٨: السودان — خيط رابع على حدود إثيوبيا
(() => {
const BLUE_NILE = [34.36, 11.79];
const ETH_BORDER = [34.95, 11.75];
const ADDIS = [38.746, 9.025];
const DARFUR = [24.88, 12.05];
const KHARTOUM = [32.532, 15.5];

window.SCENE = {
  duration: 33.52,
  camera: CAM([
    { at: [49.0, 25.5], z: 4.8, from: 0.0,  to: 0.8 },
    { at: [35.5, 12.5], z: 6.8, from: 2.4,  to: 20.5 },
    { at: [37.5, 12.0], z: 6.2, from: 22.2, to: 33.52 },
  ]),
  strikes: [
    { id: 'drone1', unit: 'drone', side: 'rsf', from: [36.2, 12.0], to: ETH_BORDER, at: 16.1, fly: 2.2 },
  ],
  cards: [
    { text: 'الخيط الرابع: السودان',                side: 'R', from: 3.44,  to: 5.8,  row: 0, color: '#dff3ff', border: 'rgba(120,180,255,.6)' },
    { text: 'الحرب وصلت للنيل الأزرق',               side: 'L', from: 5.96,  to: 10.5, row: 0, color: '#ffd0a0', border: 'rgba(255,180,120,.5)' },
    { text: 'قرب حدود إثيوبيا',                     side: 'R', from: 10.66, to: 13.0, row: 0, s: 0.84, color: '#ffd0a0', border: 'rgba(255,180,120,.5)' },
    { text: 'اتهام: مسيرات من جوه إثيوبيا',          side: 'L', from: 13.0,  to: 17.5, row: 0, s: 0.84, color: '#ffd0a0', border: 'rgba(255,180,120,.5)' },
    { text: 'إثيوبيا: نفي',                         side: 'R', from: 17.68, to: 20.8, row: 0, s: 0.84, color: '#eee', border: 'rgba(200,200,200,.45)' },
    { text: 'خطر: جرّ دول الجوار',                   side: 'L', from: 24.12, to: 28.2, row: 0, color: '#ffd34d', border: 'rgba(255,211,77,.6)' },
    { text: 'منطقة النيل وسد النهضة',               side: 'R', from: 26.96, to: 30.0, row: 0, s: 0.84, color: '#ffd0a0', border: 'rgba(255,180,120,.5)' },
    { text: 'مصر ضمن 8 دول — بيان قلق',              side: 'L', from: 32.32, to: 33.4, row: 0, s: 0.84, color: '#dff3ff', border: 'rgba(120,180,255,.6)' },
  ],
  draw(t) {
    const post = {};

    label('blueNile', BLUE_NILE, 'النيل الأزرق', t, 9.74, 33.52, { dy: -80, color: '#fff', dot: true });
    label('ethBorder', ETH_BORDER, 'حدود إثيوبيا', t, 10.66, 33.52, { dy: 40, color: '#ffd0a0', dot: true });
    label('addis', [38.746, 10.2], 'أديس أبابا', t, 16.1, 33.52, { dy: -80, color: '#eee', dot: true });
    label('darfur', DARFUR, 'دارفور', t, 7.76, 10.5, { dy: -80, color: '#eee', dot: true });

    drawStrikes(t, post);
    drawCards(t);
    section(t, 'السودان | خيط رابع على حدود إثيوبيا', '');
    bug(t, 'الأسبوع على الخريطة | 11–16 ديسمبر 2026');
    attribution();
    return post;
  },
};
})();

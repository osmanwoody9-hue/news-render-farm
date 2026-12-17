(() => {
const NILE = [34.2, 11.55];
const WIDE = [42.0, 26.0];

window.SCENE = {
  duration: 14.02,
  camera: CAM([
    { at: NILE, z: 6.5, from: 0.0, to: 0.2 },
    { at: WIDE, z: 4.2, from: 2.2, to: 14.02 },
  ]),
  cards: [
    { text: 'السؤال: الأحداث دي ماشية على فين؟', side: 'R', from: 6.94, to: 12.0 },
    { text: 'تعال نشوف الخريطة من فوق', side: 'L', from: 12.4, to: 14.02 },
  ],
  draw(t) {
    const post = {};
    drawCards(t);
    section(t, 'التحليل | تمهيد', '');
    bug(t, 'الأسبوع على الخريطة | 11–16 ديسمبر 2026');
    attribution();
    return post;
  },
};
})();

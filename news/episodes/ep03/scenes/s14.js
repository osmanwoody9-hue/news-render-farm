(() => {
const MID = [40.0, 26.0];
const WIDE = [42.0, 26.0];

window.SCENE = {
  duration: 14.02,
  camera: CAM([
    { at: MID, z: 5.0, from: 0.0, to: 10.0 },
    // زوم أوت واحد ناعم على نفس المكان، بيخلص مع «تعال نشوف الخريطة من فوق» (12.4)
    { at: MID, z: 4.2, from: 12.4, to: 14.02 },
  ]),
  cards: [
    { text: 'السؤال: الأحداث دي ماشية على فين؟', side: 'R', from: 6.94, to: 11.8 },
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

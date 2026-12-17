(() => {
const BAGHDAD = [44.366, 33.315];
window.SCENE = {
  duration: 33.54,
  camera: CAM([
    { at: [35.70, 33.85], z: 8.0, from: 0, to: 0.01 },
    { at: BAGHDAD, z: 10.5, from: 1.51, to: 33.54 },
  ]),
  cards: [
    { text: 'العراق — بغداد', side: 'R', from: 1.55, to: 5.0 },
    { text: 'قرار: حل ٣ ألوية — مرتبطة بكتائب حزب الله', side: 'L', from: 9.86, to: 14.2 },
    { text: 'دمج الأفراد في تشكيلات تانية', side: 'R', from: 14.22, to: 18.0 },
    { text: '٧٢ ساعة لتسليم المعسكرات والسلاح', side: 'L', from: 18.74, to: 24.5 },
    { text: 'اعتراض الكتائب', side: 'R', from: 24.68, to: 27.0, kind: 'stamp' },
    { text: 'التزام ولا ورق؟', side: 'L', from: 28.34, to: 32.5 },
  ],
  draw(t) {
    const post = {};
    label('baghdad', BAGHDAD, 'بغداد', t, 1.5, 33.2, { dy: -50 });
    drawCards(t);
    section(t, 'العراق | بغداد', '');
    bug(t, 'الأسبوع على الخريطة | 11–16 ديسمبر 2026');
    attribution();
    return post;
  },
};
})();

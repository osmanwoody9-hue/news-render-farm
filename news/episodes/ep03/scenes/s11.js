(() => {
const BAGHDAD = [44.366, 33.315];
window.SCENE = {
  duration: 33.54,
  camera: CAM([
    { at: [35.70, 33.85], z: 8.0, from: 0, to: 0.2 },
    { at: BAGHDAD, z: 10.2, from: 1.8, to: 33.54 },
  ]),
  strikes: [
    { id: 'b1', unit: 'soldier', side: 'neutral', from: [44.20, 33.45], to: BAGHDAD, at: 14.0, fly: 3.5, boom: false, scale: 2.0 },
    { id: 'b2', unit: 'soldier', side: 'neutral', from: [44.55, 33.42], to: BAGHDAD, at: 14.2, fly: 3.5, boom: false, scale: 2.0 },
    { id: 'b3', unit: 'soldier', side: 'neutral', from: [44.40, 33.15], to: BAGHDAD, at: 14.4, fly: 3.5, boom: false, scale: 2.0 },
  ],
  cards: [
    { text: 'العراق — بغداد', side: 'R', from: 1.16, to: 4.8 },
    { text: '١٥ ديسمبر', side: 'L', from: 5.0, to: 6.8 },
    { text: 'رئيس الوزراء علي الزيدي', side: 'R', from: 7.0, to: 9.5 },
    { text: 'قرار حل ٣ ألوية — مرتبطة بكتائب حزب الله', side: 'L', from: 9.86, to: 14.0 },
    { text: 'دمج الأفراد في تشكيلات تانية', side: 'R', from: 14.22, to: 17.8 },
    { text: '٧٢ ساعة لتسليم المعسكرات والسلاح', side: 'L', from: 18.74, to: 24.0 },
    { text: '٧٢:٠٠', side: 'R', from: 18.74, to: 24.0, kind: 'stamp', s: 0.8 },
    { text: 'اعتراض الكتائب', side: 'R', from: 26.18, to: 28.2, kind: 'stamp', s: 0.7 },
    { text: 'التزام ولا ورق؟', side: 'L', from: 28.34, to: 32.5 },
  ],
  draw(t) {
    const post = {};
    label('baghdad', BAGHDAD, 'بغداد', t, 1.8, 33.2, { dy: -50 });
    drawStrikes(t, post);
    drawCards(t);
    section(t, 'العراق | بغداد', '');
    bug(t, 'الأسبوع على الخريطة | 11–16 ديسمبر 2026');
    attribution();
    return post;
  },
};
})();

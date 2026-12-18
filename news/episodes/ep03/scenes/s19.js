// الحلقة ٣ — المشهد ١٩: ما الذي ينتظرنا — مواعيد وسيناريوهات
(() => {
const IRAQ = [44.36, 33.31];
const GOLAN = [35.80, 33.00];
const GAZA = [34.45, 31.50];
const RIYADH = [46.72, 24.71];

window.SCENE = {
  duration: 87.49,
  camera: CAM([
    { at: [35.5, 12.5], z: 5.2, from: 0.0,  to: 0.2 },
    { at: [42.0, 28.0], z: 4.2, from: 2.32, to: 87.49 },
  ]),
  strikes: [],
  cards: [
    { text: 'مهلة الـ ٣ أيام — العراق (حوالين ١٨ ديسمبر)', side: 'R', from: 5.13, to: 12.49, row: 0, s: 0.82, color: '#ffd0a0', border: 'rgba(255,180,120,.5)' },
    { text: 'الكتائب: تسليم السلاح ولا تحدي بغداد؟', side: 'L', from: 13.11, to: 17.01, row: 0, s: 0.80, color: '#dff3ff', border: 'rgba(120,180,255,.6)' },
    { text: '٣١ ديسمبر: تفويض قوة الأمم المتحدة — الجولان', side: 'R', from: 18.13, to: 21.41, row: 0, s: 0.82, color: '#ffd0a0', border: 'rgba(255,180,120,.5)' },
    { text: 'بعد أسبوعين: مقتل ٤ جنود بقذيفة إسرائيلية', side: 'L', from: 22.21, to: 26.79, row: 0, s: 0.82, color: '#eee', border: 'rgba(200,200,200,.45)' },
    { text: 'الجيش الإسرائيلي: طلعت عن هدفها', side: 'R', from: 25.05, to: 26.79, row: 1, s: 0.76, color: '#dff3ff', border: 'rgba(120,180,255,.5)' },
    { text: '١٠ يناير: الهدنة التجارية أمريكا–الصين', side: 'R', from: 28.19, to: 35.75, row: 0, s: 0.80, color: '#ffd34d', border: 'rgba(255,211,77,.6)' },
    { text: 'غزة: أول قرارات حكومة آيزنكوت', side: 'L', from: 36.99, to: 46.23, row: 0, s: 0.84, color: '#dff3ff', border: 'rgba(120,180,255,.6)' },
    { text: 'الأول: تهدئة — إشارة من إسرائيل وهدوء في هرمز', side: 'R', from: 49.03, to: 59.31, row: 0, s: 0.80, color: '#86efac', border: 'rgba(134,239,172,.5)' },
    { text: 'التاني: استنزاف — ضربات متقطعة على الجبهات', side: 'L', from: 59.57, to: 69.13, row: 0, s: 0.82, color: '#ffd0a0', border: 'rgba(255,180,120,.5)' },
    { text: 'التالت: انفجار — حادثة في هرمز أو صاروخ في الرياض', side: 'R', from: 69.59, to: 78.79, row: 0, s: 0.80, color: '#ff8a80', border: 'rgba(255,138,128,.6)' },
    { text: 'الوضع الحالي: استنزاف مع تزايد الشرارات', side: 'L', from: 80.95, to: 87.49, row: 0, s: 0.82, color: '#ffd34d', border: 'rgba(255,211,77,.6)' },
  ],
  draw(t) {
    const post = {};

    label('iraqTag', IRAQ, 'العراق', t, 6.55, 12.49, { dy: -80, dot: true });
    label('baghdadTag', IRAQ, 'بغداد', t, 13.11, 17.01, { dy: -80, dot: true });
    label('golanTag', GOLAN, 'الجولان', t, 19.85, 21.41, { dy: -80, dot: true });
    label('gazaTag', GAZA, 'غزة', t, 36.99, 39.43, { dy: -80, dot: true });
    label('riyadhTag', RIYADH, 'الرياض', t, 76.33, 78.79, { dy: -80, dot: true });

    drawStrikes(t, post);
    drawCards(t);
    section(t, 'ما الذي ينتظرنا — مواعيد وسيناريوهات', '');
    bug(t, 'الأسبوع على الخريطة | 11–16 ديسمبر 2026');
    attribution();
    return post;
  },
};
})();

(() => {
const BAGHDAD = [44.366, 33.315];
const MIAMI = [-80.325, 25.819];
const portraits = {};

window.SCENE = {
  duration: 96.1,
  async init() {
    portraits.trump = await loadPortrait('ترامب');
    portraits.xi = await loadPortrait('شي-جين-بينج');
    portraits.lavrov = await loadPortrait('سيرجي-لافروف');
    portraits.putin = await loadPortrait('فلاديمير-بوتين');
    portraits.lula = await loadPortrait('لولا-دا-سيلفا');
    portraits.khaled = await loadPortrait('خالد-بن-سلمان');
    portraits.lee = await loadPortrait('لي-جاي-ميونج');
  },
  camera: CAM([
    { at: BAGHDAD, z: 10.5, from: 0, to: 4.5 },
    { at: MIAMI, z: 10.0, from: 6.44, to: 96.1 },
  ]),
  strikes: [],
  cards: [
    { text: 'قمة مجموعة العشرين — منتجع دورال', side: 'R', from: 10.22, to: 12.4 },
    { text: 'منتجع ترامب دورال — فلوريدا', side: 'L', from: 12.62, to: 14.5 },
    { text: 'جنوب أفريقيا ما اتعزمتش', side: 'R', from: 14.56, to: 17.5 },
    { name: 'سيرجي لافروف', role: 'وزير خارجية روسيا', side: 'R', from: 19.88, to: 23.4, kind: 'portrait', img: () => portraits.lavrov },
    { name: 'فلاديمير بوتين', role: 'ظهر بالفيديو', side: 'L', from: 21.0, to: 23.4, kind: 'portrait', img: () => portraits.putin },
    { name: 'دونالد ترامب', role: 'الرئيس الأمريكي', side: 'L', from: 24.06, to: 26.0, kind: 'portrait', img: () => portraits.trump },
    { text: 'إعلان دورال', side: 'R', from: 26.28, to: 28.2 },
    { text: 'أمريكا رجعت محترمة', side: 'R', from: 28.44, to: 31.2 },
    { text: 'كل الأعضاء الحاضرين أيّدوه', side: 'L', from: 32.82, to: 35.5 },
    { name: 'لولا دا سيلفا', role: 'رئيس البرازيل', side: 'R', from: 35.66, to: 38.4, kind: 'portrait', img: () => portraits.lula },
    { text: 'البرازيل رفضت تمضي', side: 'L', from: 36.04, to: 38.0, kind: 'stamp' },
    { text: 'بيان رئاسة — مش إعلان مشترك', side: 'L', from: 38.62, to: 41.5 },
    { text: 'صفر كلمة عن المناخ', side: 'R', from: 42.02, to: 45.3 },
    { text: 'أول مرة منذ 2008', side: 'L', from: 48.32, to: 50.2 },
    { name: 'دونالد ترامب', role: 'دافع عن الجمارك', side: 'L', from: 52.9, to: 56.6, kind: 'portrait', img: () => portraits.trump },
    { name: 'شي جين بينج', role: 'الحل في التعاون', side: 'R', from: 56.82, to: 61.0, kind: 'portrait', img: () => portraits.xi },
    { name: 'دونالد ترامب', role: 'على العشا — آخر يوم', side: 'L', from: 62.94, to: 66.5, kind: 'portrait', img: () => portraits.trump },
    { name: 'شي جين بينج', role: 'على العشا — آخر يوم', side: 'R', from: 62.94, to: 66.5, kind: 'portrait', img: () => portraits.xi },
    { text: 'ما اتعلنش أي اتفاق', side: 'R', from: 67.28, to: 69.8 },
    { text: 'الهدنة التجارية بتخلص', side: 'L', from: 68.7, to: 71.2 },
    { text: '10 يناير', side: 'L', from: 71.44, to: 73.3 },
    { text: 'اليوم التاني اتقفل بدري', side: 'R', from: 74.4, to: 76.2 },
    { text: '8 رؤساء ما اتكلموش', side: 'L', from: 76.44, to: 80.4 },
    { name: 'لي جاي ميونج', role: 'رئيس كوريا الجنوبية — ما اتكلمش', side: 'R', from: 79.44, to: 83.6, kind: 'portrait', img: () => portraits.lee },
    { text: 'قبل القمة بيوم', side: 'R', from: 84.4, to: 85.8 },
    { name: 'دونالد ترامب', role: 'لقاء في دورال', side: 'L', from: 85.16, to: 90.2, kind: 'portrait', img: () => portraits.trump },
    { name: 'خالد بن سلمان', role: 'وزير الدفاع السعودي', side: 'R', from: 87.3, to: 90.2, kind: 'portrait', img: () => portraits.khaled },
    { text: 'الطاقة على أجندة القمة', side: 'L', from: 90.52, to: 93.8 },
    { text: 'بتتهدد في هرمز', side: 'R', from: 95.24, to: 96.0 },
  ],
  draw(t) {
    const post = {};
    label('miami', MIAMI, 'ميامي — فلوريدا', t, 6.44, 96.0, { dy: -50 });
    drawStrikes(t, post);
    drawCards(t);
    section(t, 'ميامي | قمة العشرين', '');
    bug(t, 'الأسبوع على الخريطة | 11–16 ديسمبر 2026');
    attribution();
    return post;
  },
};
})();

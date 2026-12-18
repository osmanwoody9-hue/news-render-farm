// الحلقة ٣ — المشهد ١٥: الخيط الأول — الوشوش اتغيرت والسياسة لأ
// تبديل الوشوش: بورتريه نتنياهو على اسمه وختم «مشي»، وبعدين بورتريه آيزنكوت بيحل مكانه في نفس الجنب (طلب صاحب المشروع ١٨ ديسمبر)
// لبنان: الضربات كانت في البقاع والجنوب، مش بيروت (مراجعة ميوز)، فالنبضة على البقاع
(() => {
const WIDE = [42.0, 26.0];
const LEVANT = [35.3, 32.6];
const GAZA = [34.45, 31.45];
const UN_SITE = [35.83, 33.28];
const BEKAA = [36.05, 33.85];
const portraits = {};

window.SCENE = {
  duration: 35.32,
  async init() {
    portraits.bibi = await loadPortrait('نتنياهو');
    portraits.eisenkot = await loadPortrait('غادي-آيزنكوت');
  },
  camera: CAM([
    { at: WIDE,   z: 4.2, from: 0.0, to: 0.2 },
    { at: LEVANT, z: 6.8, from: 2.2, to: 35.32 },
  ]),
  strikes: [],
  cards: [
    { text: 'الخيط الأول: الوشوش اتغيرت… والسياسة لأ', side: 'R', from: 2.3,  to: 6.0 },
    { text: 'إسرائيل غيرت رئيس وزرائها',             side: 'R', from: 6.4,  to: 8.5, row: 1 },
    { name: 'بنيامين نتنياهو', role: 'رئيس الوزراء السابق', side: 'L', from: 7.3, to: 9.0, kind: 'portrait', img: () => portraits.bibi },
    { text: 'مشي',                                   side: 'R', from: 8.76, to: 9.9, row: 1, kind: 'stamp', s: 0.7 },
    { name: 'غادي آيزنكوت', role: 'رئيس الوزراء الجديد', side: 'L', from: 9.06, to: 13.6, kind: 'portrait', img: () => portraits.eisenkot },
    { text: 'ناس كتير افتكرت إن ده هيغير شكل الحرب',  side: 'R', from: 10.3, to: 13.6, row: 1 },
    { text: 'أول أسبوع: غزة اتضربت',                 side: 'R', from: 14.92, to: 17.0 },
    { text: 'ولبنان اتضرب',                          side: 'L', from: 17.2,  to: 19.5 },
    { text: 'وموقع للأمم المتحدة في سوريا اتضرب',    side: 'R', from: 19.82, to: 22.8 },
    { text: 'الحرب مش قرار شخص واحد… دي سياسة دولة', side: 'L', from: 23.0,  to: 29.4 },
    { text: 'الاختبار الحقيقي لآيزنكوت… في غزة',      side: 'R', from: 31.02, to: 35.2 },
  ],
  draw(t) {
    const post = {};

    label('gaza', GAZA, 'غزة', t, 15.68, 34.5, { dy: 55 });
    label('leb', BEKAA, 'لبنان — البقاع والجنوب', t, 17.2, 34.5, { dy: -55 });
    label('un', UN_SITE, 'موقع الأمم المتحدة', t, 19.82, 34.5, { dy: 55 });

    // أماكن الضرب بدواير فسفوري، كل مكان على كلمته وبيفضل منور لآخر المشهد
    if (t >= 15.68) pulse(GAZA, t, { r: 22, rings: 2 });
    if (t >= 17.2) pulse(BEKAA, t, { r: 22, rings: 2 });
    if (t >= 19.82) pulse(UN_SITE, t, { r: 22, rings: 2 });

    drawStrikes(t, post);
    drawCards(t);
    section(t, 'التحليل | الخيط الأول', '');
    bug(t, 'الأسبوع على الخريطة | 11–16 ديسمبر 2026');
    attribution();
    return post;
  },
};
})();

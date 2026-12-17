(() => {
const WIDE = [42.0, 26.0];
const LEVANT = [35.2, 32.5];
const GAZA = [34.45, 31.5];
const HERMON = [35.858, 33.416];
const BEIRUT = [35.501, 33.893];

window.SCENE = {
  duration: 35.32,
  camera: CAM([
    { at: WIDE,   z: 4.2, from: 0.0, to: 0.2 },
    { at: LEVANT, z: 6.8, from: 2.2, to: 35.32 },
  ]),
  strikes: [],
  cards: [
    { text: 'الخيط الأول: الوشوش اتغيرت والسياسة لأ', side: 'R', from: 3.1,   to: 6.2 },
    { text: 'إسرائيل غيرت رئيس وزرائها',             side: 'L', from: 6.4,   to: 11.5 },
    { text: 'أول أسبوع: غزة اتضربت',                 side: 'R', from: 14.92, to: 17.0 },
    { text: 'لبنان اتضرب',                          side: 'L', from: 17.2,  to: 19.5 },
    { text: 'موقع للأمم المتحدة اتضرب',              side: 'R', from: 19.82, to: 22.8 },
    { text: 'الحرب مش قرار شخص — دي سياسة دولة',     side: 'L', from: 23.0,  to: 30.0 },
    { text: 'الاختبار الحقيقي في غزة',               side: 'R', from: 31.02, to: 35.2 },
  ],
  draw(t) {
    const post = {};

    label('gaza', GAZA, 'غزة', t, 14.92, 34.5, { dy: 50 });
    label('hermon', HERMON, 'جبل الشيخ', t, 19.82, 34.5, { dy: -50 });
    label('beirut', BEIRUT, 'بيروت', t, 17.2, 34.5, { dy: -50 });

    if (t >= 16.74 && t < 19.0) pulse(GAZA, t, { color: [255, 120, 80], r: 18, alpha: 0.22, rings: 2 });
    if (t >= 18.24 && t < 21.0) pulse(BEIRUT, t, { color: [255, 120, 80], r: 18, alpha: 0.20, rings: 2 });
    if (t >= 21.08 && t < 24.0) pulse(HERMON, t, { color: [255, 120, 80], r: 18, alpha: 0.20, rings: 2 });

    drawStrikes(t, post);
    drawCards(t);
    section(t, 'التحليل | الخيط الأول', '');
    bug(t, 'الأسبوع على الخريطة | 11–16 ديسمبر 2026');
    attribution();
    return post;
  },
};
})();

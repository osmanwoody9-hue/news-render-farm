// الحلقة ٣ — المشهد ٠٥: إسرائيل — حكومة آيزنكوت والشارع وكالاس
// التوقيتات من words/s05.json
(() => {
const TELAVIV = [34.781, 32.085];
const JERUSALEM = [35.22, 31.78];

window.SCENE = {
  duration: 50.02,
  camera: CAM([
    { at: TELAVIV,   z: 10.5, from: 0.0,  to: 15.8 },
    { at: JERUSALEM, z: 11.0, from: 17.8, to: 50.02 },
  ]),
  cards: [
    { text: 'غادي آيزنكوت — حلف اليمين 10 ديسمبر', side: 'R', from: 5.6,  to: 9.0,  row: 0, color: '#fff',   border: 'rgba(120,180,255,.7)' },
    { text: 'نتنياهو خرج',                          side: 'L', from: 9.1,  to: 11.8, row: 0, color: '#bbb',   border: 'rgba(180,180,180,.5)' },
    { text: 'احتجاجات يمينية 12 ديسمبر',             side: 'R', from: 12.8, to: 16.3, row: 0, color: '#ffd0a0', border: 'rgba(255,180,120,.5)' },
    { text: 'القدس — 15 ديسمبر',                     side: 'R', from: 17.5, to: 18.6, row: 0, color: '#fff',   border: 'rgba(120,180,255,.6)' },
    { text: 'هجمات على سواقين عرب',                  side: 'R', from: 18.7, to: 20.9, row: 0, color: '#ffb0b0', border: 'rgba(255,120,120,.55)' },
    { text: 'آيزنكوت: دي عنصرية… وده خط أحمر',       side: 'R', from: 24.0, to: 27.5, row: 0, color: '#fff',   border: 'rgba(255,120,120,.6)' },
    { text: 'كايا كالاس (الاتحاد الأوروبي)',         side: 'L', from: 28.4, to: 31.5, row: 0, color: '#dff3ff', border: 'rgba(120,180,255,.65)' },
    { text: 'أول مسؤول أجنبي كبير يزور', side: 'R', from: 32.5, to: 37.2, row: 1, s: 0.8, color: '#dff3ff', border: 'rgba(120,180,255,.5)' },
    { text: 'مساعدات أكتر لغزة + وقف عنف المستوطنين', side: 'L', from: 37.6, to: 40.5, row: 0, color: '#b8f5c0', border: 'rgba(120,220,140,.5)' },
    { text: 'لسه',                                   side: 'R', from: 48.5, to: 50.02, row: 0, color: '#ffd34d', border: 'rgba(255,211,77,.7)' },
  ],
  draw(t) {
    const post = {};

    label('tlv', TELAVIV, 'تل أبيب', t, 0.0, 15.8, { dy: -80, color: '#fff', dot: true });
    label('jrs', JERUSALEM, 'القدس', t, 17.8, 50.0, { dy: -80, color: '#fff', dot: true });

    if (t >= 12.8 && t < 15.5) pulse(TELAVIV, t, { color: [255,180,60], r: 20, alpha: 0.25, rings: 2 });
    if (t >= 18.7 && t < 20.9) pulse(JERUSALEM, t, { color: [255,100,100], r: 18, alpha: 0.22, rings: 2 });

    drawCards(t);
    section(t, 'إسرائيل | حكومة آيزنكوت', '');
    bug(t, 'الأسبوع على الخريطة | 11–16 ديسمبر 2026');
    attribution();
    return post;
  },
};
})();

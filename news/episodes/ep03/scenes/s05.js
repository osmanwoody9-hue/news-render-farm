// الحلقة ٣ — المشهد ٠٥: إسرائيل — حكومة آيزنكوت والشارع وكالاس
// التوقيتات من words/s05.json
(() => {
const TELAVIV = [34.781, 32.085];
const JERUSALEM = [35.22, 31.78];

window.SCENE = {
  duration: 50.02,
  camera: CAM([
    { at: [34.40, 31.42], z: 7.5,  from: 0.0,   to: 15.62 },
    { at: TELAVIV,        z: 10.5, from: 15.62, to: 17.8 },
    { at: JERUSALEM,      z: 11.0, from: 17.8,  to: 50.02 },
  ]),
  cards: [
    { text: 'غادي آيزنكوت — حلف اليمين 10 ديسمبر', side: 'R', from: 5.7,   to: 12.7,  row: 0, color: '#fff', border: 'rgba(120,180,255,.7)' },
    { text: 'نتنياهو خرج',                        side: 'L', from: 9.18,  to: 12.9,  row: 0, color: '#bbb', border: 'rgba(180,180,180,.5)' },
    { text: 'احتجاجات يمينية 12 ديسمبر',           side: 'R', from: 12.9,  to: 18.2,  row: 0, color: '#ffd0a0', border: 'rgba(255,180,120,.5)' },
    { text: 'القدس — 15 ديسمبر',                   side: 'R', from: 18.44, to: 28.3,  row: 0, color: '#fff', border: 'rgba(120,180,255,.6)' },
    { text: 'هجمات على سواقين عرب',                side: 'R', from: 28.5,  to: 35.2,  row: 0, color: '#ffb0b0', border: 'rgba(255,120,120,.55)' },
    { text: 'آيزنكوت: دي عنصرية… وده خط أحمر',     side: 'R', from: 35.4,  to: 42.0,  row: 0, color: '#fff', border: 'rgba(255,120,120,.6)' },
    { text: 'كايا كالاس (الاتحاد الأوروبي)',       side: 'L', from: 42.2,  to: 46.2,  row: 0, color: '#dff3ff', border: 'rgba(120,180,255,.65)' },
    { text: 'مساعدات أكتر لغزة + وقف عنف المستوطنين', side: 'L', from: 46.4, to: 50.0, row: 1, color: '#b8f5c0', border: 'rgba(120,220,140,.5)' },
    { text: 'لسه',                                 side: 'R', from: 48.6,  to: 50.02, row: 0, color: '#ffd34d', border: 'rgba(255,211,77,.7)' },
  ],
  draw(t) {
    const post = {};

    label('tlv', TELAVIV, 'تل أبيب', t, 15.62, 17.6, { dy: -80, color: '#fff', dot: true });
    label('jrs', JERUSALEM, 'القدس', t, 17.8, 50.0, { dy: -80, color: '#fff', dot: true });

    if (t >= 12.9 && t < 18.2) pulse(TELAVIV, t, { color: [255,180,60], r: 20, alpha: 0.25, rings: 2 });

    drawCards(t);
    section(t, 'إسرائيل | حكومة آيزنكوت', '');
    bug(t, 'الأسبوع على الخريطة | 11–16 ديسمبر 2026');
    attribution();
    return post;
  },
};
})();

// الحلقة ٣ — المشهد ٠٧: الضفة الغربية — اعتقالات واقتحام بالدبابات
(() => {
const SOMOUGH = [35.02, 31.53];
const HEBRON  = [35.10, 31.53];

window.SCENE = {
  duration: 30.36,
  camera: CAM([
    { at: [35.20, 31.90], z: 9.0,  from: 0.0,   to: 19.36 },
    { at: HEBRON,         z: 10.6, from: 19.36, to: 30.36 },
  ]),
  strikes: [
    { id: 'tank', unit: 'tank', side: 'israel', from: [35.00, 31.50], to: HEBRON, at: 25.6, fly: 3.5, boom: false },
  ],
  cards: [
    { text: '450 معتقل (منها 170 تعسفي) — 8–14 ديسمبر', side: 'R', from: 5.62,  to: 13.0,  row: 0, s: 0.82, color: '#ffb0b0', border: 'rgba(255,120,120,.6)' },
    { text: 'السموع قرب الخليل',                        side: 'L', from: 19.36, to: 19.9,  row: 0, color: '#fff', border: 'rgba(200,16,46,.6)' },
    { text: 'قوات إسرائيلية بالدبابات',                  side: 'R', from: 23.04, to: 27.0,  row: 0, s: 0.82, color: '#eee', border: 'rgba(200,200,200,.45)' },
    { text: 'أرقام فلسطينية: 49 استشهدوا / 320 اعتُقلوا', side: 'L', from: 28.0, to: 30.3, row: 0, s: 0.8, color: '#b8f5c0', border: 'rgba(120,220,140,.55)' },
  ],
  draw(t) {
    const post = {};

    label('somoogh', SOMOUGH, 'السموع', t, 19.36, 19.9, { dy: -80, color: '#fff', dot: true });
    label('hebron', HEBRON, 'الخليل', t, 19.96, 29.5, { dy: 80, color: '#fff', dot: true });

    drawStrikes(t, post);
    drawCards(t);
    section(t, 'الضفة الغربية', '');
    bug(t, 'الأسبوع على الخريطة | 11–16 ديسمبر 2026');
    attribution();
    return post;
  },
};
})();

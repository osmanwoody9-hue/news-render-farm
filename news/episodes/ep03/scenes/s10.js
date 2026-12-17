// الحلقة ٣ — المشهد ١٠: لبنان — ضربات إسرائيلية واعتصام بيروت
(() => {
const SHAMSTAR = [35.55, 33.55];
const BEIRUT   = [35.50, 33.89];

window.SCENE = {
  duration: 24.62,
  camera: CAM([
    { at: [35.0, 33.5], z: 7.0, from: 0.0,   to: 7.68 },
    { at: SHAMSTAR,     z: 8.8, from: 7.68,  to: 9.88 },
    { at: [35.35, 33.35], z: 8.4, from: 9.88, to: 19.92 },
    { at: BEIRUT,       z: 9.0, from: 19.92, to: 24.62 },
  ]),
  strikes: [
    { id: 'j1', unit: 'jet',     side: 'israel', from: [35.95, 33.10], to: SHAMSTAR,    at: 7.68,  fly: 1.52, boom: false },
    { id: 'm1', unit: 'missile', side: 'israel', from: [35.90, 33.12], to: SHAMSTAR,    at: 7.68,  fly: 0.78, size: 0.5 },
    { id: 'j2', unit: 'jet',     side: 'israel', from: [35.92, 33.40], to: [35.55, 33.45], at: 10.4, fly: 1.52, boom: false },
    { id: 'm2', unit: 'missile', side: 'israel', from: [35.88, 33.38], to: [35.45, 33.45], at: 11.42, fly: 2.02, size: 0.45 },
  ],
  cards: [
    { text: 'ضربات إسرائيلية — البقاع',        side: 'R', from: 6.94,  to: 10.15, row: 0, s: 0.86, color: '#ffd0a0', border: 'rgba(255,180,120,.5)' },
    { text: 'غارات على كفرتابرنيت',            side: 'R', from: 10.4,  to: 15.0,  row: 0, s: 0.82, color: '#ffd0a0', border: 'rgba(255,180,120,.5)' },
    { text: 'منشآت تحت الأرض — تصنيع صواريخ',  side: 'R', from: 15.26, to: 19.9,  row: 0, s: 0.84, color: '#eee', border: 'rgba(200,200,200,.45)' },
    { text: 'ما اتأكدش',                       side: 'L', from: 15.72, to: 19.2,  row: 1, kind: 'stamp' },
    { text: 'معتصمون في قصر العدل',            side: 'R', from: 21.52, to: 24.62, row: 0, s: 0.86, color: '#b8f5c0', border: 'rgba(120,220,140,.6)' },
  ],
  draw(t) {
    const post = {};

    label('shamstar', SHAMSTAR, 'شمستار — البقاع', t, 7.68, 14.8, { dy: -80, color: '#fff', dot: true });
    label('beirut', BEIRUT, 'بيروت', t, 19.92, 24.4, { dy: -80, color: '#fff', dot: true });

    drawStrikes(t, post);
    drawCards(t);
    section(t, 'لبنان | ضربات واعتصام', '');
    bug(t, 'الأسبوع على الخريطة | 11–16 ديسمبر 2026');
    attribution();
    return post;
  },
};
})();

// الحلقة ٣ — المشهد ١٠: لبنان — ضربات إسرائيلية واعتصام بيروت
(() => {
const SHAMSTAR   = [36.048, 33.968];
const KFARTEBNIT = [35.448, 33.347];
const SOUTH      = [35.400, 33.250];
const BEIRUT     = [35.501, 33.893];

window.SCENE = {
  duration: 24.62,
  camera: CAM([
    { at: [44.0, 33.0],   z: 6.2, from: 0.0, to: 1.9 },
    { at: [35.65, 33.62], z: 8.4, from: 1.9, to: 24.62 },
  ]),
  strikes: [
    { id: 'j1', unit: 'jet',       side: 'israel', from: [35.2, 33.2], to: [35.9, 33.85], at: 7.68,  fly: 1.52, boom: false },
    { id: 'm1', unit: 'missile',   side: 'israel', from: [35.5, 33.2], to: SHAMSTAR,       at: 7.68,  fly: 0.78, size: 0.55, scale: 2.0 },
    { id: 'a1', unit: 'artillery', side: 'israel', from: [35.1, 33.0], to: SOUTH,          at: 8.88,  fly: 1.0,  size: 0.45, scale: 2.0 },
    { id: 'j2', unit: 'jet',       side: 'israel', from: [35.0, 33.0], to: [35.7, 33.45],  at: 10.4,  fly: 1.52, boom: false },
    { id: 'm2', unit: 'missile',   side: 'israel', from: [35.1, 33.0], to: KFARTEBNIT,     at: 11.42, fly: 1.2,  size: 0.5,  scale: 2.0 },
  ],
  cards: [
    { text: 'ضربات إسرائيلية على شمسطار — البقاع',              side: 'R', from: 6.94,  to: 8.8,   row: 0, s: 0.84, color: '#ffd0a0', border: 'rgba(255,180,120,.5)' },
    { text: 'قصف على الجنوب وغارات على كفرتبنيت',                side: 'R', from: 8.88,  to: 12.2,  row: 0, s: 0.82, color: '#ffd0a0', border: 'rgba(255,180,120,.5)' },
    { text: 'إسرائيل قالت: منشآت تحت الأرض للسلاح وتصنيع صواريخ', side: 'R', from: 12.42, to: 18.8,  row: 0, s: 0.8,  color: '#eee',    border: 'rgba(200,200,200,.45)' },
    { text: 'ما اتأكدش',                                         side: 'R', from: 12.42, to: 18.8,  row: 1, s: 0.7,  kind: 'stamp' },
    { text: 'أنصار لحزب الله معتصمين قدام قصر العدل — خمستاشر يوم', side: 'R', from: 20.28, to: 24.62, row: 0, s: 0.8,  color: '#b8f5c0', border: 'rgba(120,220,140,.6)' },
  ],
  draw(t) {
    const post = {};

    label('shamstar', SHAMSTAR, 'شمسطار — البقاع', t, 7.68, 12.2, { dx: 70, dy: -70, color: '#fff', dot: true });
    label('south', SOUTH, 'الجنوب', t, 8.88, 12.2, { dx: -60, dy: 60, color: '#fff', dot: true });
    label('kfartebnit', KFARTEBNIT, 'كفرتبنيت', t, 10.4, 14.8, { dx: -70, dy: -20, color: '#fff', dot: true });
    label('beirut', BEIRUT, 'بيروت — قصر العدل', t, 19.92, 24.4, { dx: 80, dy: -70, color: '#fff', dot: true });

    drawStrikes(t, post);
    drawCards(t);
    section(t, 'لبنان | ضربات واعتصام', '');
    bug(t, 'الأسبوع على الخريطة | 11–16 ديسمبر 2026');
    attribution();
    return post;
  },
};
})();

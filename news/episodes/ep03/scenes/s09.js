// الحلقة ٣ — المشهد ٠٩: عُمان / الخليج — ناقلتان وجسم مجهول
(() => {
const KHASAB = [56.28, 26.06];
const HORMUZ = [56.25, 26.56];
const KHAR   = [58.0, 25.2];

window.SCENE = {
  duration: 61.25,
  camera: CAM([
    { at: [55.0, 25.0], z: 6.5, from: 0.0,   to: 6.62 },
    { at: KHASAB,       z: 8.4, from: 6.62,  to: 8.38 },
    { at: HORMUZ,       z: 8.0, from: 8.38,  to: 22.04 },
    { at: KHAR,         z: 8.0, from: 22.04, to: 30.02 },
    { at: [55.0, 25.0], z: 6.8, from: 30.02, to: 61.25 },
  ]),
  strikes: [
    { id: 't1', unit: 'tanker', side: '#9ca3af', from: [55.8, 26.2], to: [56.2, 26.5], at: 13.62, fly: 2.58, size: 0.5, scale: 1.0, symbolicMeters: 40 },
    { id: 't2', unit: 'tanker', side: '#9ca3af', from: [56.0, 26.0], to: [56.5, 26.6], at: 17.8,  fly: 4.5,  boom: false, scale: 1.0, symbolicMeters: 40 },
    { id: 't3', unit: 'tanker', side: '#9ca3af', from: [57.4, 25.6], to: [57.8, 25.3], at: 24.38, fly: 4.34, size: 0.5, scale: 1.0, symbolicMeters: 40 },
  ],
  cards: [
    { text: 'عمان: تحذير ملاحي — مضيق هرمز', side: 'R', from: 7.32,  to: 13.0,  row: 0, s: 0.86, color: '#ffd34d', border: 'rgba(255,211,77,.6)' },
    { text: 'ناقلتان تعرضتا لحادث',          side: 'R', from: 13.04, to: 22.0,  row: 0, s: 0.86, color: '#ffd34d', border: 'rgba(255,211,77,.6)' },
    { text: 'الخرساء: جسم مجهول؟',           side: 'R', from: 24.38, to: 30.0,  row: 0, s: 0.84, color: '#ffd34d', border: 'rgba(255,211,77,.6)' },
    { text: 'ما اتأكدش',                     side: 'L', from: 25.14, to: 29.5,  row: 1, kind: 'stamp' },
    { text: 'إيران: ألغام؟ (ما اتأكدش)',     side: 'L', from: 30.02, to: 38.0,  row: 0, s: 0.82, color: '#eee', border: 'rgba(200,200,200,.45)' },
    { text: 'جهة بريطانية: لا نتيجة مؤكدة بعد', side: 'L', from: 38.2, to: 44.0, row: 0, s: 0.78, color: '#dff3ff', border: 'rgba(120,180,255,.55)' },
    { text: 'روايتين متضاربتين — الخرساء',   side: 'R', from: 40.56, to: 48.0,  row: 2, color: '#ffd34d', border: 'rgba(255,211,77,.6)' },
    { text: 'رضائي/محسن: تصريح رسمي',        side: 'L', from: 44.2,  to: 51.0,  row: 0, s: 0.8, color: '#eee', border: 'rgba(200,200,200,.45)' },
    { text: 'لو هرمز اتقفل… سعر البنزين هيبقى كام؟', side: 'R', from: 57.33, to: 61.25, row: 2, s: 0.86, color: '#ffd34d', border: 'rgba(255,211,77,.6)' },
  ],
  draw(t) {
    const post = {};

    label('khasab', KHASAB, 'خصب', t, 6.62, 7.8, { dy: -80, color: '#fff', dot: true });
    label('hormuz', HORMUZ, 'مضيق هرمز', t, 8.38, 13.0, { dy: 80, color: '#dff3ff', dot: true });
    label('khar', KHAR, 'الخرساء', t, 22.04, 29.5, { dy: -80, color: '#fff', dot: true });

    drawStrikes(t, post);
    drawCards(t);
    section(t, 'الخليج | مضيق هرمز', '');
    bug(t, 'الأسبوع على الخريطة | 11–16 ديسمبر 2026');
    attribution();
    return post;
  },
};
})();

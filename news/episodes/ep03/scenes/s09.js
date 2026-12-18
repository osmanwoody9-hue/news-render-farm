// الحلقة ٣ — المشهد ٠٩: عُمان / الخليج — ناقلتان وجسم مجهول
(() => {
const KHASAB = [56.25, 26.18];
const HORMUZ = [56.45, 26.57];
const KHAR   = [58.0, 25.2];

window.SCENE = {
  duration: 61.25,
  camera: CAM([
    { at: [56.8, 25.9], z: 7.0, from: 0.0, to: 61.25 },
  ]),
  strikes: [
    { id: 't1', unit: 'tanker', side: 'neutral', from: [56.05, 26.35], to: [56.28, 26.38], at: 13.62, fly: 2.58, size: 0.55, scale: 2.2, symbolicMeters: 40 },
    { id: 't2', unit: 'tanker', side: 'neutral', from: [56.45, 26.30], to: [56.55, 26.20], at: 17.8,  fly: 2.8,  size: 0.55, scale: 2.2, symbolicMeters: 40 },
    { id: 't3', unit: 'tanker', side: 'neutral', from: [57.6, 25.45], to: [57.9, 25.25], at: 24.38, fly: 3.2,  size: 0.55, scale: 2.2, symbolicMeters: 40 },
    { id: 'b1', unit: 'speedboat', side: 'iran', from: [56.7, 26.4], to: [56.9, 26.2], at: 51.61, fly: 4.0, boom: false, scale: 2.0 },
    { id: 'b2', unit: 'speedboat', side: 'iran', from: [56.8, 26.5], to: [57.0, 26.25], at: 52.0, fly: 4.2, boom: false, scale: 2.0 },
    { id: 'b3', unit: 'speedboat', side: 'iran', from: [56.6, 26.55], to: [56.85, 26.35], at: 52.4, fly: 4.0, boom: false, scale: 2.0 },
  ],
  cards: [
    { text: 'جهة بريطانية بتراقب الملاحة',     side: 'R', from: 9.04,  to: 13.0,  row: 0, s: 0.84, color: '#dff3ff', border: 'rgba(120,180,255,.55)' },
    { text: 'ناقلتين اتضربوا بفرق دقايق',        side: 'R', from: 13.04, to: 18.5,  row: 1, s: 0.86, color: '#ffd34d', border: 'rgba(255,211,77,.6)' },
    { text: 'بلاغ: سفينة تالتة',                  side: 'R', from: 16.36, to: 20.0,  row: 2, s: 0.82, color: '#ffd34d', border: 'rgba(255,211,77,.6)' },
    { text: 'الخرساء — ناقلة غاز قطرية',         side: 'R', from: 20.04, to: 26.8,  row: 0, s: 0.84, color: '#ffd34d', border: 'rgba(255,211,77,.6)' },
    { text: 'جسم مجهول — من غير إصابات',         side: 'R', from: 24.38, to: 28.0,  row: 1, s: 0.82, color: '#ffd34d', border: 'rgba(255,211,77,.6)' },
    { text: 'ما اتأكدش',                          side: 'L', from: 25.14, to: 29.5,  row: 0, kind: 'stamp', s: 0.7 },
    { text: 'إيران: ألغام (ادعاء)',              side: 'L', from: 30.02, to: 36.0,  row: 0, s: 0.82, color: '#eee', border: 'rgba(200,200,200,.45)' },
    { text: 'إيران: مسارات مش مسموح بيها',       side: 'L', from: 32.5,  to: 36.0,  row: 1, s: 0.78, color: '#eee', border: 'rgba(200,200,200,.45)' },
    { text: 'الجهة البريطانية: ما قالتش كده',     side: 'R', from: 36.1,  to: 40.5,  row: 0, s: 0.8, color: '#dff3ff', border: 'rgba(120,180,255,.55)' },
    { text: 'الحادثة مؤكدة',                     side: 'R', from: 38.8,  to: 44.0,  row: 1, s: 0.84, color: '#ffd34d', border: 'rgba(255,211,77,.6)' },
    { text: 'السبب؟ روايتان',                     side: 'L', from: 40.56, to: 44.0,  row: 2, s: 0.82, color: '#ffd34d', border: 'rgba(255,211,77,.6)' },
    { text: 'رضائي: خطوات كسر الحصار البحري بدأت', side: 'L', from: 44.2,  to: 52.5,  row: 0, s: 0.8, color: '#eee', border: 'rgba(200,200,200,.45)' },
    { text: 'القوات المسلحة خدت أوامرها',          side: 'L', from: 52.45, to: 56.0,  row: 1, s: 0.78, color: '#eee', border: 'rgba(200,200,200,.45)' },
    { text: 'لو هرمز اتقفل… سعر البنزين هيبقى كام؟', side: 'R', from: 57.33, to: 61.25, row: 2, s: 0.86, color: '#ffd34d', border: 'rgba(255,211,77,.6)' },
  ],
  draw(t) {
    const post = {};

    label('khasab', KHASAB, 'خصب', t, 6.62, 14.5, { dy: -80, color: '#fff', dot: true });
    label('hormuz', HORMUZ, 'مضيق هرمز', t, 8.38, 18.5, { dy: 80, color: '#dff3ff', dot: true });
    label('khar', KHAR, 'الخرساء', t, 20.04, 29.5, { dy: -80, color: '#fff', dot: true });

    drawStrikes(t, post);
    drawCards(t);
    section(t, 'الخليج | مضيق هرمز', '');
    bug(t, 'الأسبوع على الخريطة | 11–16 ديسمبر 2026');
    attribution();
    return post;
  },
};
})();

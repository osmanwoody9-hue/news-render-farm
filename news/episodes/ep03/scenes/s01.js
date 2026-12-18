// الحلقة ٣ — المشهد ٠١: العنوان — ٦ أحداث (خريطة صامتة/سريعة)
(() => {
const MAWASI = [34.29, 31.34];
const HERMON = [35.85, 33.41];
const RIYADH = [46.72, 24.71];
const HORMUZ = [56.25, 26.56];
const MIAMI  = [-80.29, 25.81];
const NYALA  = [24.88, 12.05];

window.SCENE = {
  duration: 65.12,
  camera: CAM([
    { at: MAWASI, z: 9.8, from: 0.0,  to: 14.8 },
    { at: HERMON, z: 9.8, from: 14.8, to: 22.4 },
    { at: RIYADH, z: 8.6, from: 22.4, to: 26.4 },
    { at: HORMUZ, z: 8.2, from: 26.4, to: 34.4 },
    { at: MIAMI,  z: 6.2, from: 34.4, to: 42.8 },
    { at: NYALA,  z: 8.2, from: 42.8, to: 51.0 },
    { at: [38.0, 26.0], z: 4.6, from: 51.0, to: 65.12 },
  ]),
  strikes: [
    { id: 'hermonShell',  unit: 'artillery',      side: 'israel',  from: [35.9, 33.1], to: HERMON,         at: 17.41, fly: 1.5, scale: 2.0 },
    { id: 'riyadh1',      unit: 'cruise-missile', side: 'houthi',  from: [44.2, 15.3], to: RIYADH,         at: 24.66, fly: 1.6, scale: 2.0 },
    { id: 'riyadh2',      unit: 'drone',          side: 'houthi',  from: [44.8, 16.0], to: [46.4, 24.5],   at: 25.14, fly: 1.6, scale: 2.0, boom: false },
    { id: 'riyadh3',      unit: 'missile',        side: 'houthi',  from: [43.8, 14.8], to: [47.0, 24.3],   at: 25.3,  fly: 1.6, scale: 2.0, intercept: true },
    { id: 'saudiAirDef',  unit: 'air-defense',    side: 'saudi',   from: [46.9, 24.5], to: [46.9, 24.5],   at: 24.9,  fly: 0.01, boom: false, scale: 2.0 },
    { id: 'hormuzHit',    unit: 'tanker',         side: 'neutral', from: [55.5, 26.45], to: [56.2, 26.52], at: 27.46, fly: 2.5, scale: 1.2 },
  ],
  cards: [
    { text: '4 من حفظة السلام',  side: 'R', from: 21.15, to: 22.6, row: 0, kind: 'stamp' },
    { text: 'السبب: ما اتأكدش',  side: 'R', from: 27.46, to: 31.2, row: 0, kind: 'stamp' },
    { text: 'لغم؟ جسم مجهول؟',   side: 'L', from: 28.4,  to: 31.2, row: 0, color: '#ffd34d', border: 'rgba(255,211,77,.6)' },
    { text: 'G20',              side: 'R', from: 35.08, to: 41.0, row: 0, color: '#ffd34d', border: 'rgba(255,211,77,.7)' },
    { text: 'حصيلة: ما اتأكدتش', side: 'R', from: 44.2,  to: 50.5, row: 0, kind: 'stamp' },
    { text: '11–16 ديسمبر 2026', side: 'R', from: 51.8,  to: 56.5, row: 0 },
    { text: 'مؤكد',             side: 'L', from: 56.76, to: 62.2, row: 0, color: '#9be28a', border: 'rgba(120,220,120,.7)' },
    { text: 'ما اتأكدش',        side: 'R', from: 58.6,  to: 62.2, row: 0, color: '#ffd34d', border: 'rgba(255,211,77,.7)' },
  ],
  draw(t) {
    const post = {};
    if (t >= 0.0 && t < 14.8) {
      pulse(MAWASI, t, { color: [255, 70, 70], r: 40, alpha: 0.55, rings: 3 });
    }
    if (t >= 14.8 && t < 22.8) {
      pulse(HERMON, t, { color: [120, 200, 255], r: 26, alpha: 0.3, rings: 2 });
      label('hermon', HERMON, 'موقع للأمم المتحدة', t, 18.35, 21.0, { dy: -80, color: '#dff3ff', dot: true });
    }
    if (t >= 22.8 && t < 26.4) {
      label('riyadh', RIYADH, 'الرياض', t, 23.2, 26.2, { dy: -80, color: '#fff', dot: true });
    }
    if (t >= 26.4 && t < 34.4) {
      label('hormuz', HORMUZ, 'مضيق هرمز', t, 28.4, 33.8, { dy: -90, color: '#fff', dot: true });
      pulse(HORMUZ, t, { color: [255, 160, 60], r: 30, alpha: 0.24, rings: 2 });
    }
    if (t >= 34.4 && t < 42.8) {
      label('miami', MIAMI, 'ميامي — دورال', t, 34.8, 42.0, { dy: -80, color: '#fff', dot: true });
    }
    if (t >= 42.8 && t < 51.0) {
      pulse(NYALA, t, { color: [255, 60, 60], r: 30, alpha: 0.32, rings: 3 });
      label('nyala', NYALA, 'نيالا — دارفور', t, 43.76, 50.5, { dy: -90, color: '#fff', dot: true });
    }
    drawStrikes(t, post);
    drawCards(t);
    section(t, 'خريطة الأسبوع', '');
    bug(t, 'الأسبوع على الخريطة | 11–16 ديسمبر 2026');
    attribution();
    return post;
  },
};
})();

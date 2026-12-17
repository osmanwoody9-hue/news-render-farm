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
  // القطعات (cut) هنا مقصودة: مونتاج الهوك بتاع الافتتاحية بس، وده الاستثناء الوحيد المسموح بيه من قاعدة الكاميرا
  camera: CAM([
    { at: [35.1, 31.6], z: 7.2, from: 0.0,   to: 6.9,   cut: true },
    { at: HERMON,       z: 8.4, from: 6.9,   to: 16.55, cut: true },
    { at: [45.5, 20.5], z: 5.8, from: 16.55, to: 22.63, cut: true },
    { at: HORMUZ,       z: 7.2, from: 22.63, to: 34.66, cut: true },
    { at: MIAMI,        z: 5.0, from: 34.66, to: 43.2,  cut: true },
    { at: NYALA,        z: 6.2, from: 43.2,  to: 51.5,  cut: true },
    { at: [35.1, 31.5], z: 4.8, from: 51.5,  to: 65.12, cut: true },
  ]),
  strikes: [
    { id: 'hermonShell', unit: 'artillery',     side: 'israel',  from: [35.9, 33.1], to: HERMON,       at: 16.55, fly: 1.5 },
    { id: 'riyadh1',     unit: 'cruise-missile', side: 'houthi', from: [44.2, 15.3], to: RIYADH,       at: 23.92, fly: 1.6 },
    { id: 'riyadh2',     unit: 'drone',          side: 'houthi', from: [44.8, 16.0], to: [46.2, 24.2], at: 24.66, fly: 1.6, boom: false },
    { id: 'riyadh3',     unit: 'missile',        side: 'houthi', from: [43.8, 14.8], to: [47.0, 24.0], at: 25.3,  fly: 1.6, intercept: true },
    { id: 'hormuzHit',   unit: 'tanker',         side: 'neutral', from: [55.6, 26.3], to: [56.2, 26.5], at: 27.46, fly: 2.5 },
  ],
  cards: [
    { text: '11–16 ديسمبر 2026', side: 'R', from: 52.4,  to: 56.5, row: 0 },
    { text: '4 من حفظة السلام',  side: 'R', from: 21.7,  to: 26.5, row: 0, kind: 'stamp' },
    { text: 'السبب: ما اتأكدش',  side: 'R', from: 27.46, to: 31.2, row: 0, kind: 'stamp' },
    { text: 'لغم؟ جسم مجهول؟',   side: 'L', from: 28.4,  to: 31.2, row: 0, color: '#ffd34d', border: 'rgba(255,211,77,.6)' },
    { text: 'G20',              side: 'R', from: 35.08, to: 41.0, row: 0, color: '#ffd34d', border: 'rgba(255,211,77,.7)' },
    { text: 'حصيلة: ما اتأكدتش', side: 'R', from: 44.2,  to: 50.5, row: 0, kind: 'stamp' },
    { text: 'مؤكد',             side: 'L', from: 56.76, to: 62.2, row: 0, color: '#9be28a', border: 'rgba(120,220,120,.7)' },
    { text: 'ما اتأكدش',        side: 'R', from: 58.6,  to: 62.2, row: 0, color: '#ffd34d', border: 'rgba(255,211,77,.7)' },
  ],
  draw(t) {
    const post = {};
    if (t >= 0.0 && t < 6.9) {
      pulse(MAWASI, t, { color: [255,70,70], r: 40, alpha: 0.7, rings: 3 });
      label('mawasi', MAWASI, 'المواصي — خان يونس', t, 3.1, 6.6, { dy: -80, color: '#fff', dot: true });
    }
    if (t >= 6.9 && t < 16.55) {
      pulse(HERMON, t, { color: [120,200,255], r: 26, alpha: 0.3, rings: 2 });
      label('hermon', HERMON, 'جبل الشيخ — موقع أوندوف', t, 8.6, 15.8, { dy: -80, color: '#dff3ff', dot: true });
    }
    if (t >= 16.55 && t < 22.63) {
      label('riyadh', RIYADH, 'الرياض', t, 17.6, 22.2, { dy: -80, color: '#fff', dot: true });
    }
    if (t >= 22.63 && t < 34.66) {
      label('hormuz', HORMUZ, 'مضيق هرمز', t, 26.58, 33.8, { dy: -90, color: '#fff', dot: true });
      pulse(HORMUZ, t, { color: [255,160,60], r: 30, alpha: 0.28, rings: 2 });
    }
    if (t >= 34.66 && t < 43.2) {
      label('miami', MIAMI, 'ميامي — دورال', t, 34.66, 42.5, { dy: -80, color: '#fff', dot: true });
    }
    if (t >= 43.2 && t < 51.5) {
      pulse(NYALA, t, { color:[255,60,60], r:30, alpha:0.32, rings:3 });
      label('nyala', NYALA, 'نيالا — دارفور', t, 43.76, 50.5, { dy:-90, color:'#fff', dot:true });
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

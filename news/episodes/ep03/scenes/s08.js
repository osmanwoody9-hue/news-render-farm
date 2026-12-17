// الحلقة ٣ — المشهد ٠٨: السعودية — اعتراضات التحالف
(() => {
const RIYADH = [46.72, 24.71];
const JEDDAH = [39.19, 21.54];
const SADARA = [49.65, 27.02];
const YEMEN = [44.20, 15.35];

window.SCENE = {
  duration: 52.48,
  camera: CAM([
    { at: [43.0, 23.0], z: 6.0, from: 0.0,   to: 5.18 },
    { at: RIYADH,       z: 8.2, from: 5.18,  to: 32.6 },
    // جدة والجبيل في جملة واحدة، فالكاميرا بتعمل انتقال واحد للقطة واسعة بتبيّن المكانين، وبتفضل ثابتة (مراجعة ميوز 002)
    { at: [45.5, 25.0], z: 5.9, from: 34.6, to: 47.9 },
    { at: [43.0, 21.0], z: 5.6, from: 49.52, to: 52.48 },
  ]),
  strikes: [
    { id: 'cm1', unit: 'cruise-missile', side: 'houthi', from: [44.8, 18.0], to: RIYADH, at: 9.54,  fly: 2.0,  intercept: true },
    { id: 'cm2', unit: 'cruise-missile', side: 'houthi', from: [45.2, 19.4], to: RIYADH, at: 9.8,   fly: 2.0,  boom: false },
    { id: 'dr1', unit: 'drone',          side: 'houthi', from: [45.8, 21.0], to: RIYADH, at: 13.68, fly: 3.8,  boom: false },
    { id: 'ad',  unit: 'air-defense',    side: 'saudi',  from: [46.5, 24.4], to: [46.6, 24.7], at: 14.0, fly: 5.4, boom: false },
    { id: 'bm',  unit: 'missile',        side: 'houthi', from: [45.0, 19.0], to: [46.6, 24.6], at: 20.4, fly: 3.7, boom: false },
    { id: 'cm3', unit: 'cruise-missile', side: 'houthi', from: [44.6, 18.4], to: [46.6, 24.6], at: 25.2, fly: 4.0, boom: false },
    { id: 'dr2', unit: 'drone',          side: 'houthi', from: [41.2, 18.8], to: JEDDAH, at: 34.82, fly: 2.28, scale: 2.0 },
    { id: 'cm4', unit: 'cruise-missile', side: 'houthi', from: [48.2, 24.0], to: SADARA, at: 38.8, fly: 2.62, boom: false, scale: 2.2 },
  ],
  cards: [
    { text: 'التحالف اعترض صاروخين + مسيرة', side: 'R', from: 8.4,   to: 15.0,  row: 0, s: 0.84, color: '#dff3ff', border: 'rgba(120,180,255,.6)' },
    { text: '15 ديسمبر: صاروخ',              side: 'L', from: 16.7,  to: 21.0,  row: 0, s: 0.84, color: '#ffd0a0', border: 'rgba(255,180,120,.5)' },
    { text: '16 ديسمبر: صاروخ كروز',          side: 'L', from: 21.2,  to: 26.5,  row: 0, s: 0.84, color: '#ffd0a0', border: 'rgba(255,180,120,.5)' },
    { text: '4 أيام من الأسبوع',                 side: 'R', from: 24.98, to: 31.0,  row: 2, color: '#ffd34d', border: 'rgba(255,211,77,.6)' },
    { text: 'مينا جدة + برج الفيصلية',       side: 'R', from: 34.82, to: 35.95, row: 0, s: 0.82, color: '#ffd0a0', border: 'rgba(255,180,120,.5)' },
    { text: 'مجمع صدارة — الجبيل',            side: 'R', from: 36.18, to: 42.0,  row: 0, s: 0.82, color: '#ffd0a0', border: 'rgba(255,180,120,.5)' },
    { text: 'الحوثيون ادعوا استهداف مطارات/سفارات', side: 'L', from: 42.2, to: 47.0, row: 0, s: 0.78, color: '#eee', border: 'rgba(200,200,200,.45)' },
    { text: 'ما اتأكدش',                      side: 'R', from: 42.2,  to: 47.0,  row: 1, kind: 'stamp' },
    { text: 'السعودية ما أرجعتش تفاصيل',      side: 'R', from: 50.9,  to: 52.48, row: 2, s: 0.82, color: '#ffd34d', border: 'rgba(255,211,77,.6)' },
  ],
  draw(t) {
    const post = {};

    label('riyadh', RIYADH, 'الرياض', t, 5.18, 15.0, { dy: -80, color: '#fff', dot: true });
    label('jeddah', JEDDAH, 'جدة', t, 34.82, 48.0, { dy: -80, color: '#fff', dot: true });
    label('sadara', SADARA, 'الجبيل', t, 36.98, 48.0, { dy: -80, color: '#fff', dot: true });
    label('yemen', YEMEN, 'اليمن', t, 49.52, 52.4, { dy: -80, color: '#dff3ff', dot: true });

    drawStrikes(t, post);
    drawCards(t);
    section(t, 'السعودية | اعتراضات التحالف', '');
    bug(t, 'الأسبوع على الخريطة | 11–16 ديسمبر 2026');
    attribution();
    return post;
  },
};
})();

// الحلقة ٣ — المشهد ١٦: إيران — أربع ساحات في أسبوع واحد
(() => {
const TEHRAN = [51.389, 35.689];
const HORMUZ = [56.450, 26.570];
const SANAA = [44.206, 15.354];
const BAGHDAD = [44.366, 33.315];
const BEIRUT = [35.700, 33.850];
const RIYADH = [46.72, 24.71];

window.SCENE = {
  duration: 50.86,
  camera: CAM([
    { at: [35.2, 32.5], z: 5.5, from: 0.0, to: 0.5 },
    { at: [46.0, 26.0], z: 4.5, from: 2.3, to: 50.86 },
  ]),
  strikes: [
    { id: 'hrm1', unit: 'speedboat', side: 'iran', from: [54.5, 25.8], to: HORMUZ, at: 10.14, fly: 2.0, boom: false, scale: 2.4 },
    { id: 'hth1', unit: 'missile', side: 'houthi', from: [44.8, 16.5], to: RIYADH, at: 15.14, fly: 1.8, intercept: true, scale: 2.2 },
    { id: 'hth2', unit: 'drone', side: 'houthi', from: [45.2, 17.0], to: [46.2, 24.2], at: 16.1, fly: 1.8, intercept: true, scale: 2.0 },
    { id: 'isr1', unit: 'jet', side: 'israel', from: [34.8, 31.5], to: BEIRUT, at: 26.5, fly: 1.6, scale: 2.2 },
    { id: 'isr2', unit: 'jet', side: 'israel', from: [35.0, 31.8], to: [35.8, 33.6], at: 27.32, fly: 1.8, scale: 2.2 },
    { id: 'hrm_voice', unit: 'speedboat', side: 'iran', from: [55.0, 26.0], to: HORMUZ, at: 37.24, fly: 2.4, boom: false, scale: 2.4 },
    { id: 'hrm2', unit: 'speedboat', side: 'iran', from: [56.8, 26.8], to: HORMUZ, at: 43.84, fly: 1.8, boom: false, scale: 2.4 },
  ],
  cards: [
    { text: 'إيران — أربع ساحات في أسبوع واحد', side: 'R', from: 3.38, to: 7.9, row: 0, s: 0.82, color: '#ffd0a0', border: 'rgba(255,180,120,.5)' },
    { text: 'طهران: بدأت تكسر الحصار الأمريكي', side: 'L', from: 8.44, to: 12.6, row: 0, s: 0.8, color: '#dff3ff', border: 'rgba(120,180,255,.6)' },
    { text: 'الحوثيون: ضربات باتجاه الرياض في 4 أيام', side: 'R', from: 15.14, to: 17.5, row: 0, s: 0.82, color: '#ffd0a0', border: 'rgba(255,180,120,.5)' },
    { text: 'العراق: بغداد تحل ألوية مرتبطة بكتائب حزب الله', side: 'R', from: 18.32, to: 24.5, row: 0, s: 0.78, color: '#ffd34d', border: 'rgba(255,211,77,.6)' },
    { text: 'لبنان: إسرائيل تضرب مخازن بتقول إنها تبع حزب الله', side: 'L', from: 25.3, to: 29.5, row: 0, s: 0.82, color: '#eee', border: 'rgba(200,200,200,.45)' },
    { text: 'حلفاء إيران تحت ضغط من كذا اتجاه', side: 'R', from: 32.08, to: 34.2, row: 0, s: 0.82, color: '#ffd34d', border: 'rgba(255,211,77,.6)' },
    { text: 'طهران: رفع النبرة في ملف البحر وكسر الحصار', side: 'R', from: 34.28, to: 39.5, row: 0, s: 0.8, color: '#ffd0a0', border: 'rgba(255,180,120,.5)' },
    { text: 'مفيش دليل معلن على تنسيق', side: 'L', from: 40.54, to: 45.3, row: 0, s: 0.82, color: '#dff3ff', border: 'rgba(120,180,255,.6)' },
    { text: 'الاحتمال الأقرب: مسارات منفصلة… نفس الضغط', side: 'R', from: 45.58, to: 50.86, row: 0, s: 0.78, color: '#eee', border: 'rgba(200,200,200,.45)' },
  ],
  draw(t) {
    const post = {};

    label('tehran', TEHRAN, 'طهران', t, 3.38, 12.6, { dy: 24, color: '#fff', dot: true });
    label('hormuz', HORMUZ, 'مضيق هرمز', t, 8.08, 12.6, { dy: -45, color: '#dff3ff', dot: true });
    label('sanaa', SANAA, 'اليمن', t, 12.78, 17.5, { dy: -45, color: '#ffd0a0', dot: true });
    label('riyadh', RIYADH, 'الرياض', t, 15.14, 17.5, { dy: -45, color: '#fff', dot: true });
    label('baghdad', BAGHDAD, 'بغداد', t, 17.98, 24.5, { dy: -45, color: '#fff', dot: true });
    label('lebanon', [35.95, 33.75], 'لبنان — البقاع والجنوب', t, 25.3, 29.5, { dy: -45, color: '#eee', dot: true });
    label('hormuz_sea', HORMUZ, 'مضيق هرمز', t, 34.28, 39.5, { dy: -45, color: '#dff3ff', dot: true });
    label('tehran_sea', TEHRAN, 'طهران', t, 34.28, 39.5, { dy: 24, color: '#fff', dot: true });
    label('hormuz2', HORMUZ, 'مضيق هرمز', t, 43.84, 47.0, { dy: -45, color: '#dff3ff', dot: true });

    drawStrikes(t, post);
    drawCards(t);
    section(t, 'إيران | أربع ساحات في أسبوع', '');
    bug(t, 'الأسبوع على الخريطة | 11–16 ديسمبر 2026');
    attribution();
    return post;
  },
};
})();

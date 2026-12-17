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
    { at: [35.2, 32.5], z: 5.5, from: 0.0,   to: 0.6 },
    { at: [46.0, 29.0], z: 4.6, from: 2.3,   to: 50.86 },
  ]),
  strikes: [
    { id: 'hrm1', unit: 'speedboat',      side: 'iran',    from: [54.8, 26.0], to: HORMUZ,  at: 9.46,  fly: 2.4, boom: false },
    { id: 'hth1', unit: 'missile',        side: 'houthi',  from: [44.6, 17.0], to: RIYADH,  at: 14.4,  fly: 2.6, intercept: true },
    { id: 'hth2', unit: 'cruise-missile', side: 'houthi',  from: [45.0, 18.2], to: RIYADH,  at: 15.14, fly: 2.8, boom: false },
    { id: 'isr1', unit: 'jet',            side: 'israel',  from: [35.2, 32.0], to: BEIRUT,  at: 26.5,  fly: 2.0 },
    { id: 'isr2', unit: 'jet',            side: 'israel',  from: [35.4, 31.8], to: [35.5, 33.7], at: 27.32, fly: 2.2, boom: false },
    { id: 'hrm2', unit: 'speedboat',      side: 'neutral', from: [56.0, 25.8], to: HORMUZ,  at: 43.84, fly: 2.0, boom: false },
  ],
  cards: [
    { text: 'إيران — أربع ساحات في أسبوع واحد', side: 'R', from: 3.38, to: 8.0, row: 0, s: 0.82, color: '#ffd0a0', border: 'rgba(255,180,120,.5)' },
    { text: 'طهران: بتقول كسرت الحصار الأمريكي', side: 'L', from: 8.08, to: 12.9, row: 0, s: 0.8, color: '#dff3ff', border: 'rgba(120,180,255,.6)' },
    { text: 'الحوثيون: 4 أيام ضرب', side: 'R', from: 16.1, to: 17.98, row: 0, s: 0.82, color: '#ffd0a0', border: 'rgba(255,180,120,.5)' },
    { text: 'ادعاء — ما اتأكدش', side: 'L', from: 13.2, to: 17.98, row: 1, s: 0.82, color: '#eee', border: 'rgba(200,200,200,.45)' },
    { text: 'العراق: بغداد بتحل ألوية مرتبطة بحزب الله', side: 'R', from: 18.32, to: 24.88, row: 0, s: 0.78, color: '#ffd34d', border: 'rgba(255,211,77,.6)' },
    { text: 'لبنان: إسرائيل بتضرب مخازن سلاح', side: 'L', from: 25.3, to: 29.5, row: 0, s: 0.82, color: '#eee', border: 'rgba(200,200,200,.45)' },
    { text: 'حلفاء إيران تحت ضغط من كذا تجاه', side: 'R', from: 32.08, to: 38.8, row: 0, s: 0.82, color: '#ffd34d', border: 'rgba(255,211,77,.6)' },
    { text: 'مفيش دليل معلن على تنسيق', side: 'L', from: 40.54, to: 45.3, row: 0, s: 0.82, color: '#dff3ff', border: 'rgba(120,180,255,.6)' },
    { text: 'الاحتمال الأقرب: مصارات منفصلة… نفس الضغط', side: 'R', from: 45.58, to: 50.86, row: 0, s: 0.78, color: '#eee', border: 'rgba(200,200,200,.45)' },
  ],
  draw(t) {
    const post = {};

    label('tehran', TEHRAN, 'طهران', t, 3.38, 17.98, { dy: -80, color: '#fff', dot: true });
    label('hormuz', HORMUZ, 'هرموز', t, 8.08, 12.9, { dy: -80, color: '#dff3ff', dot: true });
    label('sanaa', SANAA, 'اليمن', t, 12.78, 17.98, { dy: -200, color: '#ffd0a0', dot: true });
    label('riyadh', RIYADH, 'الرياض', t, 14.4, 17.98, { dy: -80, color: '#fff', dot: true });
    label('baghdad', BAGHDAD, 'بغداد', t, 18.32, 24.88, { dy: -80, color: '#fff', dot: true });
    label('beirut', BEIRUT, 'بيروت', t, 25.3, 29.5, { dy: -80, color: '#eee', dot: true });
    label('hormuz2', HORMUZ, 'هرموز', t, 43.84, 46.74, { dy: -80, color: '#dff3ff', dot: true });

    drawStrikes(t, post);
    drawCards(t);
    section(t, 'إيران | أربع ساحات في أسبوع', '');
    bug(t, 'الأسبوع على الخريطة | 11–16 ديسمبر 2026');
    attribution();
    return post;
  },
};
})();

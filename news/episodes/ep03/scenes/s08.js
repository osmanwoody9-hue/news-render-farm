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
    { at: [46.2, 23.2], z: 6.8, from: 5.18,  to: 32.6 },  // أوسع شوية عشان مسارات اليمن تبان
    // جدة والجبيل في جملة واحدة: لقطة واسعة تبيّن المكانين، ثابتة وقت الكلام
    { at: [44.8, 24.2], z: 5.6, from: 34.6,  to: 39.5 },
    { at: [45.8, 22.5], z: 4.5, from: 41.0,  to: 47.9 },  // أوت وقت كلام الاعتراضات عشان الختم يبعد عن نقطة المكان
    { at: [44.8, 20.5], z: 5.4, from: 49.52, to: 52.48 },  // أوسع لجنوب عشان اليمن تبان فوق منطقة القاع
  ]),
  strikes: [
    // 12 ديسمبر: صاروخين باليستيين ومسيرتين (من اليمن/جنوب نحو الرياض)
    { id: 'bm12a', unit: 'missile',        side: 'houthi', from: [45.2, 20.2], to: RIYADH,          at: 9.54,  fly: 2.2, intercept: true,  scale: 1.8 },
    { id: 'bm12b', unit: 'missile',        side: 'houthi', from: [45.8, 20.6], to: [46.5, 24.6],    at: 10.2,  fly: 2.0, intercept: true,  scale: 1.8 },
    { id: 'dr12a', unit: 'drone',          side: 'houthi', from: [44.6, 20.8], to: [46.8, 24.8],    at: 11.0,  fly: 2.4, intercept: true,  scale: 1.8 },
    { id: 'dr12b', unit: 'drone',          side: 'houthi', from: [46.4, 20.4], to: [46.9, 24.5],    at: 11.8,  fly: 2.2, intercept: true,  scale: 1.8 },
    { id: 'ad12',  unit: 'air-defense',    side: 'saudi',  from: [46.6, 24.2], to: [46.6, 24.2],    at: 9.2,   fly: 4.5, boom: false,      scale: 1.8 },

    // 14 ديسمبر: مسيرة كمان
    { id: 'dr14',  unit: 'drone',          side: 'houthi', from: [45.0, 20.5], to: [46.7, 24.7],    at: 13.98, fly: 2.6, intercept: true,  scale: 1.8 },

    // 15 ديسمبر: صاروخ باليستي وست مسيرات
    { id: 'bm15',  unit: 'missile',        side: 'houthi', from: [45.6, 20.0], to: [46.6, 24.8],    at: 17.8,  fly: 2.4, intercept: true,  scale: 1.8 },
    { id: 'dr15a', unit: 'drone',          side: 'houthi', from: [44.8, 20.6], to: [46.4, 24.6],    at: 18.4,  fly: 2.8, intercept: true,  scale: 1.6 },
    { id: 'dr15b', unit: 'drone',          side: 'houthi', from: [45.0, 21.0], to: [46.5, 24.9],    at: 18.7,  fly: 2.8, intercept: true,  scale: 1.6 },
    { id: 'dr15c', unit: 'drone',          side: 'houthi', from: [45.4, 20.8], to: [46.8, 24.5],    at: 19.0,  fly: 2.8, intercept: true,  scale: 1.6 },
    { id: 'dr15d', unit: 'drone',          side: 'houthi', from: [46.0, 20.4], to: [47.0, 24.7],    at: 19.2,  fly: 2.8, intercept: true,  scale: 1.6 },
    { id: 'dr15e', unit: 'drone',          side: 'houthi', from: [46.2, 21.2], to: [46.9, 24.9],    at: 19.5,  fly: 2.6, intercept: true,  scale: 1.6 },
    { id: 'dr15f', unit: 'drone',          side: 'houthi', from: [44.4, 21.4], to: [46.3, 24.4],    at: 19.8,  fly: 2.6, intercept: true,  scale: 1.6 },

    // 16 ديسمبر: صاروخ كروز رايح على منطقة الرياض
    { id: 'cm16',  unit: 'cruise-missile', side: 'houthi', from: [45.4, 20.2], to: [46.7, 24.6],   at: 23.0,  fly: 2.8, intercept: true,  scale: 1.8 },

    // أهداف اتقال إنها استُهدفت (ادعاء حوثي): جدة والجبيل
    { id: 'drJ',   unit: 'drone',          side: 'houthi', from: [41.5, 19.0], to: JEDDAH,          at: 34.2,  fly: 2.6, boom: false,      scale: 1.8 },
    { id: 'cmS',   unit: 'cruise-missile', side: 'houthi', from: [47.2, 23.0], to: SADARA,          at: 36.5,  fly: 2.2, boom: false,      scale: 1.8 },
  ],
  cards: [
    { text: 'التحالف اعترض صاروخين باليستيين ومسيرتين', side: 'R', from: 8.4,  to: 12.2,  row: 0, s: 0.8,  color: '#dff3ff', border: 'rgba(120,180,255,.6)' },
    { text: '12 ديسمبر',                                 side: 'L', from: 7.54, to: 12.2,  row: 0, s: 0.84, color: '#ffd0a0', border: 'rgba(255,180,120,.5)' },

    { text: '14 ديسمبر: مسيرة',                          side: 'L', from: 13.68, to: 16.2, row: 0, s: 0.84, color: '#ffd0a0', border: 'rgba(255,180,120,.5)' },

    { text: '15 ديسمبر: صاروخ باليستي وست مسيرات',       side: 'L', from: 16.7,  to: 20.8, row: 0, s: 0.8,  color: '#ffd0a0', border: 'rgba(255,180,120,.5)' },

    { text: '16 ديسمبر: صاروخ كروز',                     side: 'L', from: 21.2,  to: 24.5, row: 0, s: 0.84, color: '#ffd0a0', border: 'rgba(255,180,120,.5)' },

    { text: 'أربع أيام، أربع هجمات',                     side: 'R', from: 24.98, to: 27.5, row: 0, color: '#ffd34d', border: 'rgba(255,211,77,.6)' },

    { text: 'ادعاء حوثي: برج الفيصلية وميناء جدة ومجمع صدارة في الجبيل', side: 'L', from: 32.54, to: 37.2, row: 0, s: 0.74, color: '#eee', border: 'rgba(200,200,200,.45)' },
    { text: 'ما اتأكدش',                                 side: 'L', from: 32.54, to: 37.2, row: 1, kind: 'stamp', s: 0.7 },

    { text: 'ادعاءات حوثية — السعودية: اعترضت',          side: 'R', from: 40.02, to: 45.5, row: 0, s: 0.78, color: '#eee', border: 'rgba(200,200,200,.45)' },
    { text: 'ما اتأكدش',                                 side: 'R', from: 44.52, to: 45.5, row: 2, kind: 'stamp', s: 0.7 },

    { text: 'جبهة اليمن والسعودية رجعت تشتغل',           side: 'R', from: 49.52, to: 52.48, row: 0, s: 0.82, color: '#ffd34d', border: 'rgba(255,211,77,.6)' },
  ],
  draw(t) {
    const post = {};

    label('riyadh', RIYADH, 'الرياض', t, 5.18, 33.0, { dy: -80, color: '#fff', dot: true });
    label('jeddah', JEDDAH, 'جدة', t, 34.6, 40.5, { dy: -80, color: '#fff', dot: true });
    label('sadara', SADARA, 'الجبيل', t, 34.6, 40.5, { dy: -80, color: '#fff', dot: true });
    label('yemen',  YEMEN,  'اليمن', t, 49.52, 52.4, { dy: -80, color: '#dff3ff', dot: true });

    drawStrikes(t, post);
    drawCards(t);
    section(t, 'السعودية | اعتراضات التحالف', '');
    bug(t, 'الأسبوع على الخريطة | 11–16 ديسمبر 2026');
    attribution();
    return post;
  },
};
})();

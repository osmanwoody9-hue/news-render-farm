// الحلقة ٣ — المشهد ٠٧: الضفة الغربية — اعتقالات واقتحام بالدبابات
(() => {
const SOMOUGH = [35.067, 31.400];
const HEBRON  = [35.099, 31.532];
const MASAFER = [35.133, 31.373];

window.SCENE = {
  duration: 30.36,
  camera: CAM([
    { at: [35.858, 33.416], z: 9.0,  from: 0.0, to: 0.2 },
    { at: [35.10, 31.45],   z: 10.6, from: 2.2, to: 30.36 },
  ]),
  strikes: [
    { id: 'tank', unit: 'tank', side: 'israel', from: [35.02, 31.32], to: MASAFER, at: 24.14, fly: 0.5, boom: false, scale: 2.2 },
  ],
  cards: [
    { text: '450 معتقلًا — منهم ستات وأطفال وصحفيون', side: 'R', from: 8.54,  to: 13.0, row: 0, s: 0.82, color: '#ffb0b0', border: 'rgba(255,120,120,.6)' },
    { text: 'أغلبهم خرجوا بعد ساعات',                  side: 'L', from: 13.0,  to: 14.2, row: 0, s: 0.8,  color: '#eee',    border: 'rgba(200,200,200,.45)' },
    { text: 'السموع — حُرق باب بيت',                   side: 'L', from: 19.36, to: 21.0, row: 0, s: 0.82, color: '#fff',    border: 'rgba(200,16,46,.6)' },
    { text: 'مسافر يطا — قوات إسرائيلية دخلت بالدبابات', side: 'R', from: 22.1,  to: 26.5, row: 0, s: 0.8,  color: '#eee',    border: 'rgba(200,200,200,.45)' },
    { text: 'الأرقام من مصادر فلسطينية — ما فيش رد إسرائيلي منشور', side: 'L', from: 27.02, to: 30.2, row: 0, s: 0.72, color: '#b8f5c0', border: 'rgba(120,220,140,.55)' },
    { text: 'ما اتأكدش',                                side: 'L', from: 27.02, to: 30.2, row: 1, s: 0.7,  color: '#ffd7a0', border: 'rgba(255,180,80,.6)', kind: 'stamp' },
  ],
  draw(t) {
    const post = {};

    label('ramallah', [35.205, 31.903], 'رام الله', t, 5.0, 14.5, { dy: -60, color: '#ddd', dot: true, s: 0.75 });
    label('nablus',   [35.254, 32.221], 'نابلس',   t, 5.0, 14.5, { dy: -60, color: '#ddd', dot: true, s: 0.75 });

    label('somoogh', SOMOUGH, 'السموع', t, 19.36, 22.0, { dy: -80, color: '#fff', dot: true });
    if (t >= 19.36 && t < 21.0) pulse(SOMOUGH, t, { r: 20, rings: 2 });

    label('masafer', MASAFER, 'مسافر يطا', t, 21.36, 26.8, { dy: 70, color: '#fff', dot: true });
    label('hebron',  HEBRON,  'الخليل',   t, 19.82, 26.8, { dy: -70, color: '#ddd', dot: true, s: 0.78 });

    drawStrikes(t, post);
    drawCards(t);
    section(t, 'الضفة الغربية', '');
    bug(t, 'الأسبوع على الخريطة | 11–16 ديسمبر 2026');
    attribution();
    return post;
  },
};
})();

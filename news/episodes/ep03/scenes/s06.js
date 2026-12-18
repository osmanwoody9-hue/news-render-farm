// الحلقة ٣ — المشهد ٠٦: سوريا — قذيفة تصيب موقع أممي قرب جبل الشيخ
// التوقيتات من words/s06.json (بداية المشهد t=0 = أول كلمة "ودلوقتي")
(() => {
const HERMON = [35.858, 33.416];
const UN_SITE = [35.83, 33.28];
const ARTY_POS = [35.86, 33.18];

window.SCENE = {
  duration: 53.29,
  camera: CAM([
    { at: [35.22, 31.78], z: 8.5,  from: 0.0,  to: 6.08 },
    { at: [35.845, 33.27], z: 10.0, from: 6.08, to: 53.29 },
  ]),
  strikes: [
    { id: 'unpos', unit: 'truck',     side: 'un',     from: UN_SITE,         to: UN_SITE,           at: 10.0, fly: 0.1, boom: false, scale: 1.8 },
    { id: 'arty',  unit: 'artillery', side: 'israel', from: ARTY_POS,        to: [35.87, 33.20],    at: 7.4,  fly: 1.6, boom: false, scale: 1.8 },
    { id: 'shell', unit: 'missile',   side: 'israel', from: ARTY_POS,        to: UN_SITE,           at: 7.48, fly: 0.72, size: 0.55, scale: 1.8 },
    { id: 'patrol', unit: 'tank',     side: 'israel', from: [35.79, 33.20],  to: [35.90, 33.23],    at: 42.0, fly: 4.2, boom: false, scale: 1.8 },
  ],
  cards: [
    { text: '2 قتلى / 12 مصاب',             side: 'R', from: 14.7,  to: 21.0,  row: 0, color: '#ffb0b0', border: 'rgba(255,120,120,.6)' },
    { text: 'تحديث: 4 قتلى',                 side: 'R', from: 21.9,  to: 23.2,  row: 0, color: '#ff8a8a', border: 'rgba(255,90,90,.7)' },
    { text: 'حفظة سلام — نيبال',             side: 'L', from: 23.4,  to: 25.1,  row: 0, color: '#dff3ff', border: 'rgba(120,180,255,.6)' },
    { text: 'إسرائيل: طلعت عن هدفها — أسف',  side: 'R', from: 23.8,  to: 29.3,  row: 0, s: 0.82, color: '#eee', border: 'rgba(200,200,200,.45)' },
    { text: 'ما اتأكدش',                     side: 'R', from: 26.4,  to: 29.2,  row: 1, kind: 'stamp', s: 0.7 },
    { text: 'الجيش الإسرائيلي: هيفتح تحقيق', side: 'R', from: 32.36, to: 34.0,  row: 0, color: '#fff', border: 'rgba(120,180,255,.6)' },
    { text: 'سوريا: خرق للقانون الدولي',     side: 'L', from: 34.18, to: 37.2,  row: 0, color: '#ffd0a0', border: 'rgba(255,180,120,.55)' },
    { text: 'شريط مسيطر عليه — جنوب سوريا',  side: 'L', from: 41.01, to: 45.8,  row: 0, s: 0.78, color: '#cfe3ff', border: 'rgba(120,160,255,.5)' },
    { text: 'لو طرف محايد اتضرب… مين في أمان؟', side: 'R', from: 47.19, to: 52.7, row: 0, s: 0.86, color: '#ffd34d', border: 'rgba(255,211,77,.7)' },
  ],
  draw(t) {
    const post = {};

    label('hermon', HERMON, 'جبل الشيخ — جنوب سوريا', t, 6.08, 14.0, { dy: -90, color: '#dff3ff', dot: true });
    label('unsite', UN_SITE, 'موقع أوندوف', t, 10.86, 16.0, { dy: 70, color: '#dff3ff', dot: true });

    if (t >= 7.48 && t < 11.5) pulse(UN_SITE, t, { color: [120,200,255], r: 22, alpha: 0.35, rings: 2 });
    if (t >= 8.2 && t < 10.5) {
      const o = seg(t, 8.2, 8.6) * (1 - seg(t, 10.0, 10.5));
      const p = P(UN_SITE);
      uctx.save(); uctx.globalAlpha = o * 0.45; uctx.fillStyle = '#ff6a5a';
      uctx.beginPath(); uctx.arc(p[0], p[1], 10, 0, Math.PI * 2); uctx.fill(); uctx.restore();
    }

    if (t >= 41.0 && t < 47.0) {
      const o = seg(t, 41.0, 41.8) * (1 - seg(t, 46.2, 47.0));
      const a = P([35.72, 33.16]), b = P([35.96, 33.30]);
      uctx.save(); uctx.globalAlpha = o * 0.16; uctx.fillStyle = '#3b82f6';
      uctx.fillRect(a[0], b[1], (b[0] - a[0]), (a[1] - b[1])); uctx.restore();
      uctx.save(); uctx.globalAlpha = o * 0.35; uctx.strokeStyle = '#7fb2ff'; uctx.lineWidth = 1.5; uctx.setLineDash([6, 4]);
      uctx.strokeRect(a[0], b[1], (b[0] - a[0]), (a[1] - b[1])); uctx.restore();
    }

    drawStrikes(t, post);
    drawCards(t);
    section(t, 'سوريا | جبل الشيخ', '');
    bug(t, 'الأسبوع على الخريطة | 11–16 ديسمبر 2026');
    attribution();
    return post;
  },
};
})();

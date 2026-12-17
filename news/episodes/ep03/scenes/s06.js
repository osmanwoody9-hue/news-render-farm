// الحلقة ٣ — المشهد ٠٦: سوريا — قذيفة تصيب موقع أممي قرب جبل الشيخ
// التوقيتات من words/s06.json (بداية المشهد t=0 = أول كلمة "ودلوقتي")
(() => {
const HERMON = [35.858, 33.416];
const UN_SITE = [35.750, 33.100];
const ARTY_POS = [35.86, 33.10];

window.SCENE = {
  duration: 52.89,
  camera: CAM([
    { at: [35.22, 31.78], z: 8.5,  from: 0.0,   to: 6.08 },
    { at: HERMON,         z: 11.0, from: 6.08,  to: 52.89 },
  ]),
  strikes: [
    { id: 'arty', unit: 'artillery', side: 'israel', from: ARTY_POS, to: [35.88, 33.12], at: 7.4,  fly: 1.6, boom: false },
    { id: 'shell', unit: 'missile',  side: 'israel', from: ARTY_POS, to: UN_SITE,         at: 7.48, fly: 0.68, size: 0.5 },
    { id: 'patrol', unit: 'tank',    side: 'israel', from: [35.78, 33.05], to: [35.90, 33.16], at: 48.5, fly: 5.7, boom: false },
  ],
  cards: [
    { text: '2 قتلى / 12 مصاب',            side: 'R', from: 14.7,  to: 21.0,  row: 0, color: '#ffb0b0', border: 'rgba(255,120,120,.6)' },
    { text: 'تحديث: 4 قتلى',                side: 'R', from: 22.5,  to: 28.5,  row: 0, color: '#ff8a8a', border: 'rgba(255,90,90,.7)' },
    { text: 'حفظة سلام — نيبال',            side: 'L', from: 28.7,  to: 29.3,  row: 0, color: '#dff3ff', border: 'rgba(120,180,255,.6)' },
    { text: 'إسرائيل: طلعت عن هدفها — أسف', side: 'L', from: 29.5,  to: 36.0,  row: 0, s: 0.78, color: '#eee', border: 'rgba(200,200,200,.45)' },
    { text: 'ما اتأكدش',                    side: 'R', from: 29.5,  to: 31.8,  row: 1, kind: 'stamp' },
    { text: 'آيزنكوت: تحقيق شامل',          side: 'R', from: 32.36, to: 37.8,  row: 0, color: '#fff', border: 'rgba(120,180,255,.6)' },
    { text: 'سوريا: خرق للقانون الدولي',    side: 'R', from: 38.0,  to: 44.0,  row: 0, color: '#ffd0a0', border: 'rgba(255,180,120,.55)' },
    { text: 'لو طرف محايد اتضرب… مين في أمان؟', side: 'R', from: 47.19, to: 52.7, row: 2, s: 0.86, color: '#ffd34d', border: 'rgba(255,211,77,.7)' },
  ],
  draw(t) {
    const post = {};

    label('hermon', HERMON, 'جبل الشيخ — جنوب سوريا', t, 6.08, 14.0, { dy: -90, color: '#dff3ff', dot: true });
    label('unsite', UN_SITE, 'موقع أوندوف', t, 10.86, 16.0, { dy: 80, color: '#dff3ff', dot: true });

    if (t >= 7.48 && t < 10.5) pulse(UN_SITE, t, { color: [120,200,255], r: 20, alpha: 0.35, rings: 2 });

    if (t >= 42.5 && t < 50.0) {
      const o = seg(t, 42.5, 43.2) * (1 - seg(t, 49.2, 50.0));
      const a = P([35.70, 33.00]), b = P([35.95, 33.18]);
      uctx.save(); uctx.globalAlpha = o * 0.18; uctx.fillStyle = '#3b82f6';
      uctx.fillRect(a[0] - 10, b[1] - 10, (b[0] - a[0]) + 20, (a[1] - b[1]) + 20); uctx.restore();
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

// الحلقة ٣ — المشهد ١٩: الأسبوع الجاي — السيناريوهات التلاتة
(() => {
const RIYADH = [46.72, 24.71];
const HORMUZ = [56.450, 26.570];
const IRAQ = [43.74, 33.31];
const BAGHDAD = [44.36, 33.31];
const GOLAN = [35.80, 33.00];
const GAZA = [34.45, 31.50];

window.SCENE = {
  duration: 87.49,
  camera: CAM([
    { at: [35.5, 12.5], z: 5.2, from: 0.0,  to: 0.2 },
    { at: [42.0, 28.0], z: 4.2, from: 2.32, to: 87.49 },
  ]),
  strikes: [],
  cards: [
    { text: 'مهلة التلت أيام — العراق', side: 'R', from: 5.13,  to: 9.50,  row: 0, s: 0.84, color: '#ffd0a0', border: 'rgba(255,180,120,.5)' },
    { text: 'الكتايب: تسليم السلاح ولا اتحاد مع بغداد', side: 'L', from: 9.61, to: 17.01, row: 0, s: 0.80, color: '#dff3ff', border: 'rgba(120,180,255,.6)' },
    { text: 'تفويت قوة الأمم المتحدة — الجولان', side: 'R', from: 18.57, to: 21.41, row: 0, s: 0.84, color: '#ffd0a0', border: 'rgba(255,180,120,.5)' },
    { text: 'بعد أسبوعين: مقتل ٤ جنود بقذيفة إسرائيلية', side: 'L', from: 22.21, to: 26.79, row: 0, s: 0.82, color: '#eee', border: 'rgba(200,200,200,.45)' },
    { text: '١٠ يناير: نهاية الهدنة التجارية أمريكا–الصين', side: 'R', from: 28.19, to: 35.75, row: 0, s: 0.80, color: '#ffd34d', border: 'rgba(255,211,77,.6)' },
    { text: 'غزة: أول قرارات حكومة آيزنكوت', side: 'L', from: 36.99, to: 46.23, row: 0, s: 0.84, color: '#dff3ff', border: 'rgba(120,180,255,.6)' },
    { text: 'الأول: تهدئة — إشارة حقيقية من إسرائيل', side: 'R', from: 49.03, to: 59.31, row: 0, s: 0.82, color: '#86efac', border: 'rgba(134,239,172,.5)' },
    { text: 'التاني: استنزاف — ضربات متقطعة على كل الجبهات', side: 'L', from: 59.57, to: 69.13, row: 0, s: 0.82, color: '#ffd0a0', border: 'rgba(255,180,120,.5)' },
    { text: 'التالت: انفجار أو صاروخ كبير في الرياض', side: 'R', from: 69.59, to: 78.79, row: 0, s: 0.82, color: '#ff8a80', border: 'rgba(255,138,128,.6)' },
  ],
  draw(t) {
    const post = {};

    label('iraqTag', IRAQ, 'العراق', t, 6.55, 9.61, { dy: -80, dot: true });
    label('baghdadTag', BAGHDAD, 'بغداد', t, 13.11, 17.01, { dy: -80, dot: true });
    label('golanTag', GOLAN, 'الجولان', t, 19.85, 21.41, { dy: -80, dot: true });
    label('gazaTag', GAZA, 'غزة', t, 36.99, 39.43, { dy: -80, dot: true });
    label('riyadhTag', RIYADH, 'الرياض', t, 76.33, 78.79, { dy: -80, dot: true });

    // "هرمز" اتقالت في الكلام: الكاميرا بعيدة، فنحط إشارة عند الحافة الشرقية ناحية هرمز
    {
      const o = seg(t, 73.57, 74.2) * (1 - seg(t, 76.0, 76.5));
      if (o > 0.001) {
        const p = P(HORMUZ);
        const edgeX = W - 140;
        const edgeY = Math.max(180, Math.min(H - 220, p[1]));
        const inwardX = edgeX - 120;
        const inwardY = edgeY;
        uctx.save();
        uctx.globalAlpha = o;
        uctx.strokeStyle = 'rgba(255,211,77,.95)';
        uctx.fillStyle = 'rgba(255,211,77,.95)';
        uctx.lineWidth = 3;
        uctx.beginPath();
        uctx.moveTo(edgeX, edgeY);
        uctx.lineTo(inwardX, inwardY);
        uctx.stroke();
        const ang = Math.atan2(inwardY - edgeY, inwardX - edgeX);
        const head = 14;
        uctx.beginPath();
        uctx.moveTo(inwardX, inwardY);
        uctx.lineTo(inwardX - head * Math.cos(ang - Math.PI / 7), inwardY - head * Math.sin(ang - Math.PI / 7));
        uctx.lineTo(inwardX - head * Math.cos(ang + Math.PI / 7), inwardY - head * Math.sin(ang + Math.PI / 7));
        uctx.closePath();
        uctx.fill();
        font(uctx, 800, 34);
        uctx.textAlign = 'right';
        uctx.textBaseline = 'middle';
        uctx.fillText('مضيق هرمز →', edgeX - 10, edgeY - 34);
        uctx.restore();
      }
    }

    drawStrikes(t, post);
    drawCards(t);
    section(t, 'الأسبوع الجاي | السيناريوهات التلاتة', '');
    bug(t, 'الأسبوع على الخريطة | 11–16 ديسمبر 2026');
    attribution();
    return post;
  },
};
})();

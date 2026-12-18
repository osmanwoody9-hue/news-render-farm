// الحلقة ٣ — المشهد ١٧: تحليل — الخيط الثالث: ميامي والسعودية وهرمز
(() => {
const RIYADH = [46.675, 24.713];
const HORMUZ = [56.450, 26.570];
const MIAMI = [-80.325, 25.819];
const SANAA = [44.20, 15.35];

window.SCENE = {
  duration: 55.0,
  camera: CAM([
    { at: MIAMI,        z: 6.8, from: 0.0,  to: 4.5 },
    { at: [49.0, 25.5], z: 5.8, from: 7.0,  to: 55.0 },
  ]),
  strikes: [
    // إطلاق الصاروخ مع كلمة «صواريخ» 29.58 والوصول عند «الرياض» 31.78
    { id: 'h1', unit: 'cruise-missile', side: 'houthi',  from: SANAA,          to: RIYADH,         at: 31.78, fly: 2.2, intercept: true, scale: 1.5 },
    // الناقلة تبدأ مع «الطاقة» 42.1 وتصل مع «هرمز» 44.9 في مياه المضيق دون ملامسة اليابسة
    { id: 'tk', unit: 'tanker',         side: 'neutral', from: [55.85, 26.65], to: [56.75, 26.45], at: 44.90, fly: 2.8, boom: false,     scale: 1.0 },
  ],
  cards: [
    { text: 'تالت خيط: ميامي مش بعيدة عننا',    side: 'R', from: 0.0,   to: 4.5,   row: 0, s: 0.84, color: '#dff3ff', border: 'rgba(120,180,255,.6)' },
    { text: 'ترامب قابل وزير الدفاع السعودي',    side: 'L', from: 6.26,  to: 10.5,  row: 0, s: 0.82, color: '#ffd0a0', border: 'rgba(255,180,120,.5)' },
    { text: 'ترامب: حكومة آيزنكوت بتزود فرص التطبيع', side: 'R', from: 10.84, to: 16.0, row: 0, s: 0.82, color: '#ffd34d', border: 'rgba(255,211,77,.6)' },
    { text: 'تقارير: واشنطن رابطة اتفاق نووي مدني بالتطبيع', side: 'L', from: 16.60, to: 21.0, row: 0, s: 0.78, color: '#eee',    border: 'rgba(200,200,200,.45)' },
    { text: 'شرط السعودية: طريق لدولة فلسطينية', side: 'R', from: 21.62, to: 24.5, row: 0, s: 0.8,  color: '#86efac', border: 'rgba(134,239,172,.55)' },
    { text: 'آيزنكوت كان رافض ده في حملته',     side: 'L', from: 24.60, to: 28.5,  row: 0, s: 0.8,  color: '#ffd34d', border: 'rgba(255,211,77,.6)' },
    { text: 'صواريخ الحوثيين رايحة على الرياض',   side: 'R', from: 29.58, to: 32.0,  row: 0, s: 0.82, color: '#ffd0a0', border: 'rgba(255,180,120,.5)' },
    { text: 'السعودية في نص معادلة صعبة',       side: 'L', from: 32.12, to: 34.8,  row: 0, s: 0.82, color: '#dff3ff', border: 'rgba(120,180,255,.6)' },
    { text: 'واشنطن بتشدها لناحية',              side: 'R', from: 35.02, to: 36.8,  row: 0, s: 0.8,  color: '#eee',    border: 'rgba(200,200,200,.45)' },
    { text: 'والنار بتيجي من ناحية تانية',        side: 'L', from: 36.96, to: 40.2,  row: 0, s: 0.8,  color: '#ffd0a0', border: 'rgba(255,180,120,.5)' },
    { text: 'أجندة القمة: الطاقة من هرمز',      side: 'L', from: 40.64, to: 46.5,  row: 0, s: 0.82, color: '#ffd34d', border: 'rgba(255,211,77,.6)' },
    { text: 'لو هرمز ولّع: كلام ميامي عن الطاقة هيبقى على الورق', side: 'R', from: 46.94, to: 51.2,  row: 0, s: 0.8,  color: '#dff3ff', border: 'rgba(120,180,255,.6)' },
    { text: 'سعر البنزين وكل حاجة بتتنقل',      side: 'L', from: 51.78, to: 55.0,  row: 0, s: 0.8,  color: '#ffd34d', border: 'rgba(255,211,77,.6)' },
  ],
  draw(t) {
    const post = {};

    label('miami',  MIAMI,  'ميامي — فلوريدا', t, 0.0,   4.5,  { dy: -60, color: '#fff',    dot: true });
    label('riyadh', RIYADH, 'الرياض',           t, 29.58, 39.5, { dy: -60, color: '#fff',    dot: true });
    label('hormuz', HORMUZ, 'مضيق هرمز',        t, 44.56, 46.7, { dy: -60, color: '#ffd34d', dot: true });

    // سهمان لشد الحبل: واضحان ومميزان بليبل، داخل المنطقة الوسطى بعيدًا عن الكروت
    {
      const o = seg(t, 35.02, 35.6) * (1 - seg(t, 39.2, 39.8));
      if (o > 0.001) {
        const to = P(RIYADH);
        const arrows = [
          { fromCoord: [41.5, 27.5], color: '#60a5fa', text: 'واشنطن' },
          { fromCoord: [51.5, 22.8], color: '#f97316', text: 'النار' },
        ];
        uctx.save();
        uctx.globalAlpha = o;
        for (const ar of arrows) {
          const from = P(ar.fromCoord);
          const ang = Math.atan2(to[1] - from[1], to[0] - from[0]);
          const head = 18;

          // رسم السهم
          uctx.strokeStyle = ar.color;
          uctx.fillStyle = ar.color;
          uctx.lineWidth = 5;
          uctx.setLineDash([12, 8]);
          uctx.beginPath();
          uctx.moveTo(from[0], from[1]);
          uctx.lineTo(to[0], to[1]);
          uctx.stroke();

          // رأس السهم
          uctx.setLineDash([]);
          uctx.beginPath();
          uctx.moveTo(to[0], to[1]);
          uctx.lineTo(to[0] - head * Math.cos(ang - Math.PI / 6), to[1] - head * Math.sin(ang - Math.PI / 6));
          uctx.lineTo(to[0] - head * Math.cos(ang + Math.PI / 6), to[1] - head * Math.sin(ang + Math.PI / 6));
          uctx.closePath();
          uctx.fill();

          // شارة الليبل فوق نقطة انطلاق السهم
          uctx.font = 'bold 20px "Cairo", sans-serif';
          uctx.textAlign = 'center';
          uctx.textBaseline = 'middle';
          const tw = uctx.measureText(ar.text).width;
          const bx = from[0], by = from[1] - 22;
          uctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
          uctx.strokeStyle = ar.color;
          uctx.lineWidth = 2;
          uctx.beginPath();
          uctx.roundRect(bx - tw / 2 - 12, by - 14, tw + 24, 28, 6);
          uctx.fill();
          uctx.stroke();

          uctx.fillStyle = '#ffffff';
          uctx.fillText(ar.text, bx, by);
        }
        uctx.restore();
      }
    }

    drawStrikes(t, post);
    drawCards(t);
    section(t, 'ميامي | التطبيع وهرمز', '');
    bug(t, 'الأسبوع على الخريطة | 11–16 ديسمبر 2026');
    attribution();
    return post;
  },
};
})();

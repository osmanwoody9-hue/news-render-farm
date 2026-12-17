// الحلقة ٣ — المشهد ١٧: ميامي، التطبيع، وهرمز
(() => {
const RIYADH = [46.675, 24.713];
const HORMUZ = [56.450, 26.570];
const MIAMI = [-80.325, 25.819];
const SANAA = [44.20, 15.35];

window.SCENE = {
  duration: 55.0,
  camera: CAM([
    { at: [49.0, 25.5], z: 5.8, from: 0.0,  to: 2.2 },
    { at: [49.0, 25.5], z: 5.8, from: 2.2,  to: 55.0 },
  ]),
  strikes: [
    { id: 'h1', unit: 'cruise-missile', side: 'houthi', from: SANAA, to: RIYADH, at: 31.28, fly: 2.5, intercept: true },
    { id: 'h2', unit: 'missile',        side: 'houthi', from: [45.0, 19.0], to: RIYADH, at: 31.78, fly: 2.4, boom: false },
    { id: 'tk', unit: 'tanker',         side: 'neutral', from: [55.5, 26.0], to: [57.5, 26.8], at: 44.56, fly: 5.0, boom: false },
  ],
  cards: [
    { text: 'تالت خيط: ميامي مش بعيدة عننا', side: 'R', from: 0.0,   to: 5.0,   row: 0, s: 0.84, color: '#dff3ff', border: 'rgba(120,180,255,.6)' },
    { text: 'ترامب + وزير الدفاع السعودي',    side: 'L', from: 6.26,  to: 9.96,  row: 0, s: 0.82, color: '#ffd0a0', border: 'rgba(255,180,120,.5)' },
    { text: 'آيزنكوت: بتزود فرص التطبيع',     side: 'R', from: 10.84, to: 15.0,  row: 0, s: 0.82, color: '#ffd34d', border: 'rgba(255,211,77,.6)' },
    { text: 'واشنطن: اتفاق نووي مدني مقابل التطبيع', side: 'L', from: 16.60, to: 20.34, row: 0, s: 0.78, color: '#eee', border: 'rgba(200,200,200,.45)' },
    { text: 'شرط السعودية: طريق لدولة فلسطينية', side: 'R', from: 21.62, to: 24.6, row: 0, s: 0.8, color: '#86efac', border: 'rgba(134,239,172,.55)' },
    { text: 'آيزنكوت كان رافد ده في حملته',  side: 'L', from: 24.60, to: 28.0,  row: 0, s: 0.8, color: '#ffd34d', border: 'rgba(255,211,77,.6)' },
    { text: 'صواريخ الحوثيين نزلت على الرياض', side: 'R', from: 29.58, to: 32.12, row: 0, s: 0.82, color: '#ffd0a0', border: 'rgba(255,180,120,.5)' },
    { text: 'السعودية في نص معادلة صعبة',    side: 'L', from: 32.12, to: 35.02, row: 0, s: 0.82, color: '#dff3ff', border: 'rgba(120,180,255,.6)' },
    { text: 'واشنطن بتشدها لنحية',           side: 'R', from: 35.02, to: 37.84, row: 1, s: 0.8, color: '#eee', border: 'rgba(200,200,200,.45)' },
    { text: 'النار بتيجي من نحية تانية',     side: 'L', from: 37.84, to: 39.34, row: 0, s: 0.8, color: '#ffd0a0', border: 'rgba(255,180,120,.5)' },
    { text: 'أجندة القمة: الطاقة من هرمز',   side: 'R', from: 43.2, to: 44.36, row: 0, s: 0.82, color: '#ffd34d', border: 'rgba(255,211,77,.6)' },
    { text: 'كل اللي تقال في ميامي على الورق', side: 'L', from: 46.94, to: 50.26, row: 0, s: 0.8, color: '#dff3ff', border: 'rgba(120,180,255,.6)' },
    { text: 'سعر البنزين وكل حاجة بتتنقل',   side: 'R', from: 51.78, to: 55.0,  row: 0, s: 0.8, color: '#ffd34d', border: 'rgba(255,211,77,.6)' },
  ],
  draw(t) {
    const post = {};

    label('riyadh', RIYADH, 'الرياض', t, 31.78, 39.34, { dy: -80, color: '#fff', dot: true });
    label('hormuz', HORMUZ, 'هرمز', t, 44.90, 48.0, { dy: -80, color: '#ffd34d', dot: true });
    label('miami', MIAMI, 'ميامي', t, 0.0, 3.0, { dy: -80, color: '#fff', dot: true });

    // شدّ الحبل الرمزي: سهمان متقابلان يلتقيان عند الرياض (من غير انفجار)
    {
      const o = seg(t, 35.02, 35.8) * (1 - seg(t, 39.0, 39.6));
      if (o > 0.001) {
        const to = P(RIYADH);
        const arrows = [
          { from: P([38.0, 31.5]), color: 'rgba(120,190,255,.95)', label: '' }, // واشنطن/الغرب
          { from: P([55.0, 28.5]), color: 'rgba(255,165,80,.95)',  label: '' }, // طهران/الشرق
        ];
        uctx.save();
        uctx.globalAlpha = o;
        uctx.lineWidth = 3;
        uctx.setLineDash([10, 7]);
        for (const ar of arrows) {
          uctx.strokeStyle = ar.color;
          uctx.fillStyle = ar.color;
          uctx.beginPath();
          uctx.moveTo(ar.from[0], ar.from[1]);
          uctx.lineTo(to[0], to[1]);
          uctx.stroke();
          const ang = Math.atan2(to[1] - ar.from[1], to[0] - ar.from[0]);
          const head = 14;
          uctx.setLineDash([]);
          uctx.beginPath();
          uctx.moveTo(to[0], to[1]);
          uctx.lineTo(to[0] - head * Math.cos(ang - Math.PI / 7), to[1] - head * Math.sin(ang - Math.PI / 7));
          uctx.lineTo(to[0] - head * Math.cos(ang + Math.PI / 7), to[1] - head * Math.sin(ang + Math.PI / 7));
          uctx.closePath();
          uctx.fill();
          uctx.setLineDash([10, 7]);
        }
        uctx.setLineDash([]);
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

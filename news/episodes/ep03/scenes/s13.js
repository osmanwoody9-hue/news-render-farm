(() => {
const NYALA = [24.88, 12.05];
const KHARTOUM = [32.532, 15.5];
const ARKWEET = [32.55, 15.6];
const NILE = [34.2, 11.55];
const ETHIOPIA = [38.5, 12.8];
const SUDAN_WIDE = [30.5, 13.2];
const NYALA_VIEW = [24.88, 12.4];
const KHARTOUM_VIEW = [33.8, 14.0];
const NILE_VIEW = [34.2, 11.8];

window.SCENE = {
  duration: 68.26,
  camera: CAM([
    { at: [-80.325, 25.819], z: 10.0, from: 0, to: 0.2 }, // بيبدأ من نهاية s12 (ميامي)
    { at: SUDAN_WIDE,   z: 5.6, from: 1.94,  to: 8.0 },
    { at: NYALA_VIEW,   z: 8.5, from: 10.04, to: 34.2, focus: NYALA },
    { at: KHARTOUM_VIEW,z: 7.2, from: 36.1,  to: 53.3, focus: KHARTOUM },
    { at: NILE_VIEW,    z: 8.4, from: 55.0,  to: 57.0, focus: NILE },
    // «تمن دول، منهم مصر والسعودية وقطر وتركيا»: لقطة واسعة للمنطقة والدول بتنوّر واحدة واحدة على اسمها (طلب صاحب المشروع)
    { at: [38.0, 25.5], z: 3.9, from: 60.0, to: 68.26 },
  ]),
  strikes: [
    { id: 'nyala',   unit: 'drone', side: 'saf', from: [28.5, 14.5], to: NYALA,   at: 10.68, fly: 2.0, scale: 2.2 },
    { id: 'arkweet', unit: 'drone', side: 'rsf', from: [36.8, 13.2], to: ARKWEET, at: 40.7,  fly: 2.2, scale: 2.0 },
  ],
  cards: [
    { text: 'السودان — الجرح مفتوح',                             side: 'R', from: 1.94,  to: 5.5 },
    { text: 'مصدر عسكري سوداني — للجزيرة (١٥ ديسمبر)',          side: 'L', from: 5.88,  to: 9.8 },
    { text: 'الجيش ضرب موقع الدعم السريع — نيالا',               side: 'L', from: 10.04, to: 13.8 },
    { text: 'أسوشيتد برس — مصادر متحالفة مع الدعم السريع',       side: 'R', from: 14.9,  to: 18.9 },
    { text: '١٦٠+ قتيل',                              side: 'L', from: 19.12, to: 21.4, row: 0 },
    { text: '١٦٠+ قتيل — وحوالي ٢٠٠ مصاب',                       side: 'L', from: 21.54, to: 24.6, row: 0 },
    { text: 'ما اتأكدش',                                         side: 'L', from: 19.6,  to: 24.6, row: 1, kind: 'stamp', s: 0.7 },
    { text: 'قال: في مدنيين بينهم',                              side: 'R', from: 25.6,  to: 27.0 },
    { text: 'مصادر ما ذكرتش أساميها — والتوقيت مختلف عليه',      side: 'L', from: 28.54, to: 34.2 },
    { text: 'الخرطوم اتضربت — مسيرات على أركويت',                side: 'R', from: 36.1,  to: 41.0 },
    { text: 'اتهام: المسيرات اتطلقت من جوه إثيوبيا',             side: 'L', from: 46.82, to: 50.0, row: 0 },
    { text: 'ما اتأكدش',                                         side: 'L', from: 47.2,  to: 50.0, row: 1, kind: 'stamp', s: 0.7 },
    { text: 'إثيوبيا نفت اتهامات زي دي قبل كده',                 side: 'R', from: 50.36, to: 54.2 },
    { text: 'حوالي مية ألف شخص سابوا بيوتهم',                    side: 'L', from: 55.8,  to: 59.0 },
    { text: '٨ دول — بيان مشترك (١٥ ديسمبر): قلقانين',           side: 'L', from: 59.72, to: 67.5, row: 2 },
  ],
  draw(t) {
    const post = {};

    label('nyala', NYALA, 'نيالا', t, 10.04, 14.5, { dy: -55 });
    label('khartoum', KHARTOUM, 'الخرطوم', t, 35.5, 40.2, { dy: 70 });
    label('arkweet', ARKWEET, 'أركويت', t, 41.5, 45.0, { dy: -65 });
    label('nile', NILE, 'النيل الأزرق', t, 54.5, 56.9, { dy: -70 });

    if (t >= 45.58 && t <= 54.0) {
      const a = seg(t, 45.58, 46.2) * (1 - seg(t, 53.2, 54.0));
      const c = uctx;
      const p1 = P(ETHIOPIA), p2 = P(KHARTOUM);
      const mx = (p1[0] + p2[0]) / 2;
      const my = Math.min(p1[1], p2[1]) - 90;
      c.save();
      c.globalAlpha = a * 0.9;
      c.setLineDash([12, 10]);
      c.lineWidth = 3;
      c.strokeStyle = 'rgba(255,211,77,.95)';
      c.beginPath();
      c.moveTo(p1[0], p1[1]);
      c.quadraticCurveTo(mx, my, p2[0], p2[1]);
      c.stroke();
      c.setLineDash([]);
      const qx = 0.25 * p1[0] + 0.5 * mx + 0.25 * p2[0];
      const qy = 0.25 * p1[1] + 0.5 * my + 0.25 * p2[1];
      font(c, 800, 34);
      c.fillStyle = '#ffd34d';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText('؟', qx, qy - 18);
      c.restore();
    }

    // الدول اللي أصدرت البيان — كل دولة تنوّر على كلمتها
    if (t >= 61.0 && t < 68.2) {
      const on = [['Egypt', 61.18], ['Saudi Arabia', 61.62], ['Qatar', 62.2], ['Turkey', 62.88]].filter(c => t >= c[1]).map(c => c[0]);
      const o = seg(t, 61.0, 61.5) * (1 - seg(t, 67.6, 68.2));
      highlight(on, 0.38 * o, 0.95 * o, '#ffd34d');
      label('eg', [30.8, 26.8], 'مصر', t, 61.18, 67.6, { dy: -30 });
      label('sa', [44.5, 23.8], 'السعودية', t, 61.62, 67.6, { dy: -30 });
      label('qa', [51.2, 25.3], 'قطر', t, 62.2, 67.6, { dy: 40 });
      label('tr', [35.0, 39.0], 'تركيا', t, 62.88, 67.6, { dy: -30 });
    } else highlight([], 0, 0);

    drawStrikes(t, post);
    drawCards(t);

    section(t, 'السودان | نيالا والخرطوم والنيل الأزرق', '');
    bug(t, 'الأسبوع على الخريطة | 11–16 ديسمبر 2026');
    attribution();

    return post;
  },
};
})();

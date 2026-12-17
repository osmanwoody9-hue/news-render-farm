(() => {
const NYALA = [24.88, 12.05];
const KHARTOUM = [32.532, 15.5];
const ARKWEET = [32.55, 15.6];
const NILE = [34.2, 11.55];
const ETHIOPIA = [38.5, 12.8];
const WIDE = [31.5, 13.2];

window.SCENE = {
  duration: 68.26,
  camera: CAM([
    { at: [-80.325, 25.819], z: 10.0, from: 0, to: 0.2 }, // بيبدأ من نهاية s12 (ميامي)
    { at: WIDE,          z: 5.8, from: 1.94, to: 68.26 },
  ]),
  strikes: [
    { id: 'nyala',   unit: 'drone', side: 'saf', from: [28.5, 14.5], to: NYALA,   at: 10.68, fly: 2.0 },
    { id: 'arkweet', unit: 'drone', side: 'rsf', from: [36.5, 14.0], to: ARKWEET, at: 40.7,  fly: 2.2 },
  ],
  cards: [
    { text: 'السودان — الجرح مفتوح',                 side: 'R', from: 1.94,  to: 5.8 },
    { text: 'الجيش ضرب موقع الدعم السريع — نيالا',   side: 'L', from: 10.04, to: 14.5 },
    { text: '160 قتيل',                              side: 'L', from: 19.12, to: 27.0 },
    { text: 'ما اتأكدش',                             side: 'R', from: 19.12, to: 27.0, kind: 'stamp' },
    { text: 'مصادر مجهولة — والتوقيت مختلف عليه',    side: 'L', from: 28.54, to: 34.5 },
    { text: 'الخرطوم اتضربت — مسيرات على أركويت',    side: 'R', from: 36.1,  to: 42.0 },
    { text: 'اتهام: مسيرات من إثيوبيا',              side: 'R', from: 45.58, to: 50.0 },
    { text: 'ما اتأكدش',                             side: 'L', from: 45.58, to: 50.0, kind: 'stamp' },
    { text: 'إثيوبيا نفت اتهامات زي دي قبل كده',     side: 'R', from: 50.36, to: 54.3 },
    { text: 'النيل الأزرق: ~١٠٠ ألف نزحوا',          side: 'L', from: 55.18, to: 59.0 },
    { text: 'بيان ٨ دول — ١٥ ديسمبر: قلقانين',       side: 'R', from: 59.72, to: 67.5 },
  ],
  draw(t) {
    const post = {};

    label('nyala', NYALA, 'نيالا', t, 11.5, 19.0, { dy: -50 });
    label('khartoum', KHARTOUM, 'الخرطوم', t, 35.5, 45.0, { dy: 70 });
    label('arkweet', ARKWEET, 'أركويت', t, 39.5, 45.0, { dy: -60 });
    label('nile', NILE, 'النيل الأزرق', t, 54.5, 60.0, { dy: 70 });

    if (t >= 45.58 && t <= 54.0) {
      const a = seg(t, 45.58, 46.2) * (1 - seg(t, 53.2, 54.0));
      const c = uctx;
      const p1 = P(ETHIOPIA), p2 = P(KHARTOUM);
      c.save();
      c.globalAlpha = a * 0.9;
      c.setLineDash([12, 10]);
      c.lineWidth = 3;
      c.strokeStyle = 'rgba(255,211,77,.95)';
      c.beginPath();
      c.moveTo(p1[0], p1[1]);
      c.quadraticCurveTo((p1[0] + p2[0]) / 2 + 60, Math.min(p1[1], p2[1]) - 90, p2[0], p2[1]);
      c.stroke();
      c.setLineDash([]);
      font(c, 800, 34);
      c.fillStyle = '#ffd34d';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText('؟', (p1[0] + p2[0]) / 2 + 70, Math.min(p1[1], p2[1]) - 110);
      c.restore();
    }

    drawStrikes(t, post);
    drawCards(t);

    section(t, 'السودان | نيالا والخرطوم والنيل الأزرق', '');
    bug(t, 'الأسبوع على الخريطة | 11–16 ديسمبر 2026');
    attribution();

    return post;
  },
};
})();

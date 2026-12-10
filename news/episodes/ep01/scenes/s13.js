// مشهد 13 — أمريكا (21.5ث). كتابة Claude بعد مراجعة مسودة Nemotron (خط كارت لـ[0,0]، شرايح «تحليل» على الأسهم، إيران بتتلوّن وهي برّه الكادر)
(() => {
const REAGAN = [-118.82, 34.26], DC = [-77.04, 38.9], TEHRAN = [51.39, 35.69];
const P_ = {};
const cam = camPath([
  { t: 0,    c: [-18, 42], z: 2.7, p: 0, b: 0 },
  { t: 3.0,  c: [-116.5, 35.6], z: 6.6, p: 18, b: 4, ease: E.inOut },
  { t: 11.4, c: [-117.0, 35.4], z: 7.0, p: 22, b: 6, ease: E.lin },
  { t: 14.6, c: [-97, 38.5], z: 3.7, p: 4, b: 0, ease: E.inOut },
  { t: 18.0, c: [-13, 40], z: 2.4, p: 0, b: 0, ease: E.inOut },
  { t: 21.5, c: [-9, 40], z: 2.45, p: 0, b: 0, ease: E.lin },
]);
window.SCENE = {
  duration: 21.5,
  async init() { P_.t = await loadPortrait('ترامب'); },
  camera: cam,
  draw(t) {
    const post = {};
    const kU = seg(t, 1.0, 2.0) * (1 - seg(t, 17.2, 18.2));
    const kI = seg(t, 18.0, 18.8);
    if (t < 17.9) highlight(['United States of America'], 0.06 * kU, 0.6 * kU, '#4d8dff');
    else highlight(['Iran'], 0.18 * kI, 0.9 * kI, '#ff6b6b');

    if (t > 1.8 && t < 12.4) pulse(REAGAN, t, { r: 22, color: '#ffd93d', alpha: seg(t, 1.8, 2.4) * (1 - seg(t, 11.6, 12.4)), rings: 2 });
    label('reagan', REAGAN, 'مكتبة ريجان — كاليفورنيا', t, 2.0, 11.6, { dy: -40, color: '#ffd93d' });

    // رفض الانتقادات: شرايح ثابتة فوق شمال
    [['رفض انتقادات حرب إيران', 4.4], ['والرسوم الجمركية', 5.4]].forEach(([s, tin], i) => {
      if (t > tin && t < 7.6) chip(uctx, s, 560, 330 + i * 86, { o: seg(t, tin, tin + 0.4) * (1 - seg(t, 7.0, 7.6)), color: '#ffaaaa', border: '#ff3333', s: 0.9 });
    });
    portrait('trump', { x: 1380, y: 560, t, tin: 7.2, tout: 11.4, name: 'دونالد ترامب', role: 'الرئيس الأمريكي', img: P_.t, acc: '#ffd93d' });
    if (t > 8.0 && t < 11.8) chip(uctx, '«نهضة وطنية أكبر من نهضة ريجان»', 640, 330, { o: seg(t, 8.0, 8.5) * (1 - seg(t, 11.2, 11.8)), s: lerp(1.1, 1, E.outBack(seg(t, 8.0, 8.7))), color: '#ffd93d', border: '#ffd93d' });

    if (t > 11.9 && t < 15.2) chip(uctx, 'بعد هزيمة حزبه في انتخابات التجديد النصفي', 960, 330, { o: seg(t, 11.9, 12.4) * (1 - seg(t, 14.6, 15.2)), color: '#fff', border: '#ff3333' });

    // واشنطن المحرك الخفي -> حرب إيران
    if (t > 14.9) pulse(DC, t, { r: 26, color: '#4d8dff', alpha: seg(t, 14.9, 15.5), rings: 2 });
    label('dc', DC, 'واشنطن', t, 15.0, 21.5, { dy: -36, color: '#9cc2ff' });
    if (t > 16.1 && t < 19.6) chip(uctx, 'المحرك الخفي', 960, 300, { o: seg(t, 16.1, 16.6) * (1 - seg(t, 19.0, 19.6)), s: 1.1, color: '#9cc2ff', border: '#4d8dff' });
    if (t > 17.9) arc(DC, TEHRAN, E.inOut(seg(t, 17.9, 19.4)), { color: '#ff3333', width: 4, dash: [12, 9], lift: 0.22, head: true });
    label('tehran', TEHRAN, 'إيران', t, 18.3, 21.5, { dy: -36, color: '#ff8a8a' });
    if (t > 19.4) chip(uctx, 'أخدت انتباهها وفلوسها', 960, 830, { o: seg(t, 19.4, 19.9), color: '#ffaaaa', border: '#ff3333', s: 1.05 });

    lower('l1', 'خبر', 'ترامب في مكتبة ريجان يرفض انتقادات حرب إيران والرسوم الجمركية', t, 1.3, 11.6);
    lower('l2', 'خبر', 'بعد هزيمة حزبه في انتخابات التجديد النصفي', t, 11.9, 14.9);
    lower('l3', 'تحليل', 'واشنطن المحرك الخفي.. وحرب إيران أخدت انتباهها وفلوسها', t, 15.1, 21.5);
    section(t, 'أمريكا', '');
    bug(t, 'الأسبوع على الخريطة | ٥ ديسمبر ٢٠٢٦');
    attribution();
    return post;
  },
};
})();

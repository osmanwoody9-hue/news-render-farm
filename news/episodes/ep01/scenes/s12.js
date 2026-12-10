// مشهد 12 — روسيا وأوكرانيا (24ث). كتابة Claude بعد مراجعة مسودة Nemotron: الكادر كان بيقص لندن/باريس،
// والكروت كانت مربوطة بموسكو غلط (الاجتماع مش في موسكو)، والخمس دول مش متسمّية في النص فمش هنخمّنها.
(() => {
const KYIV = [30.52, 50.45], MOSCOW = [37.62, 55.75], BRUSSELS = [4.35, 50.85];
const EU = ['France', 'Germany', 'Poland', 'Italy', 'Spain', 'Belgium', 'Netherlands', 'Austria', 'Czechia', 'Romania', 'Sweden', 'Finland', 'Denmark', 'Portugal', 'Greece'];
const P_ = {};
const cam = camPath([
  { t: 0,    c: [17, 47], z: 3.6, p: 0, b: 0 },
  { t: 3.0,  c: [20, 49], z: 4.3, p: 8, b: 0, ease: E.inOut },
  { t: 16.4, c: [21, 49.5], z: 4.4, p: 10, b: 0, ease: E.lin },
  { t: 20.0, c: [22, 46], z: 3.8, p: 6, b: 0, ease: E.inOut },
  { t: 24.0, c: [-18, 42], z: 2.7, p: 0, b: 0, ease: E.in },
]);
window.SCENE = {
  duration: 24.0,
  async init() { P_.k = await loadPortrait('كوشنر'); P_.w = await loadPortrait('ويتكوف'); },
  camera: cam,
  draw(t) {
    const post = {};
    // أوكرانيا + أوروبا ملونين، وروسيا بتنور على «روسيا»
    const kE = seg(t, 0.6, 1.6) * (1 - seg(t, 21.5, 22.6));
    // highlight واحدة بس في الكادر (آخر نداء بيكسب)
    const kR = seg(t, 6.1, 7.0) * (1 - seg(t, 21.5, 22.6));
    if (t < 6.1) highlight(['Ukraine', ...EU], 0.1 * kE, 0.6 * kE, '#4d8dff');
    else highlight(['Russia'], 0.14 * kR, 0.8 * kR, '#cc3333');

    label('kyiv', KYIV, 'أوكرانيا', t, 0.7, 14.6, { dy: -36, color: '#3ddc84' });
    label('bru', BRUSSELS, 'الاتحاد الأوروبي والناتو', t, 1.2, 14.6, { dy: -36, color: '#9cc2ff' });
    if (t > 3.3 && t < 15) chip(uctx, '+ ٥ دول أوروبية', 560, 300, { o: seg(t, 3.3, 3.8) * (1 - seg(t, 14.2, 15)), color: '#9cc2ff', border: '#4d8dff', s: 0.9 });

    // الطلب لموسكو
    if (t > 6.0 && t < 12.5) {
      const out = 1 - seg(t, 11.5, 12.5);
      arc(KYIV, MOSCOW, E.inOut(seg(t, 6.0, 7.4)), { color: '#3ddc84', width: 4, lift: 0.18, alpha: out, head: true });
      arc(BRUSSELS, MOSCOW, E.inOut(seg(t, 6.3, 7.8)), { color: '#4d8dff', width: 4, lift: 0.14, alpha: out, head: true });
    }
    if (t > 6.2 && t < 14.6) pulse(MOSCOW, t, { r: 34, color: '#cc3333', alpha: seg(t, 6.2, 7) * (1 - seg(t, 14.0, 14.6)), rings: 2 });
    label('moscow', MOSCOW, 'موسكو', t, 6.3, 14.6, { dy: -36, color: '#ff8a8a' });
    if (t > 7.5 && t < 11.6) chip(uctx, 'موعد لمفاوضات سلام.. من غير تأخير', 960, 720, { o: seg(t, 7.5, 8.0) * (1 - seg(t, 11.0, 11.6)), s: lerp(1.1, 1, E.outBack(seg(t, 7.5, 8.2))), color: '#fff', border: '#cc3333' });

    // اجتماع التنسيق مع المبعوثين (كروت ثابتة، مش مربوطة بمكان)
    if (t > 11.5 && t < 16.6) chip(uctx, 'اجتماع تنسيق — يوم الجمعة', 960, 300, { o: seg(t, 11.5, 12) * (1 - seg(t, 16.0, 16.6)), color: '#ffd93d', border: '#ffd93d' });
    portrait('kushner', { x: 640, y: 560, t, tin: 14.9, tout: 16.3, name: 'جاريد كوشنر', role: 'مبعوث أمريكي', img: P_.k, acc: '#4d8dff' });
    portrait('witkoff', { x: 1290, y: 560, t, tin: 15.7, tout: 16.3, name: 'ستيف ويتكوف', role: 'مبعوث أمريكي', img: P_.w, acc: '#4d8dff' });

    // التحليل
    if (t > 16.7 && t < 20.2) chip(uctx, 'أوروبا بتحاول تدخل الطاولة', 960, 300, { o: seg(t, 16.7, 17.2) * (1 - seg(t, 19.6, 20.2)), color: '#9cc2ff', border: '#4d8dff', s: 1.05 });
    if (t > 20.0 && t < 23.4) chip(uctx, 'وأمريكا مشغولة بحرب تانية', 960, 300, { o: seg(t, 20.0, 20.5) * (1 - seg(t, 22.8, 23.4)), color: '#ffaaaa', border: '#ff3333', s: 1.05 });

    lower('l1', 'خبر', 'أوكرانيا وأوروبا والناتو يطلبون من روسيا موعداً لمفاوضات سلام', t, 0.6, 11.2);
    lower('l2', 'خبر', 'بعد اجتماع تنسيق يوم الجمعة مع المبعوثين كوشنر وويتكوف', t, 11.4, 16.4);
    lower('l3', 'تحليل', 'أوروبا بتحاول تدخل الطاولة.. وأمريكا مشغولة بحرب تانية', t, 16.6, 24.0);
    section(t, 'روسيا وأوكرانيا', '');
    bug(t, 'الأسبوع على الخريطة | ٥ ديسمبر ٢٠٢٦');
    attribution();
    return post;
  },
};
})();

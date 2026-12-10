// مشهد 10 — اليمن والسعودية. t محلي = الصوت - 555.6 (حدود Whisper/Gemini الجديدة). مدة 41.9
// إصلاحات 9 ديسمبر: (1) صنعاء والرياض في الكادر طول التهديدات (كادر عريض ثابت بدل الطيران بينهم)
// (2) كروت التهديد أماكنها ثابتة فوق على الشمال بعيد عن الشريط (3) الكادر الأخير أعلى فـ صنعاء وباب المندب فوق الشريط
// (4) باب المندب لافتته تحت النقطة ومفيش تداخل مع صنعاء؛ فرسان بتختفي قبل الكادر العريض
(() => {
const FARASAN = [41.95, 16.7], SANAA = [44.21, 15.35], RIYADH = [46.68, 24.71];
const BAB_MANDAB = [43.3, 12.6], SUEZ = [32.55, 29.97], ARAMCO = [46.9, 24.5];
const S = 5.42; // «باليستي»
const WIDE = { c: [45.2, 19.6], z: 5.3, p: 8, b: 0 };   // فرسان + صنعاء + الرياض
const END = { c: [38.5, 21.0], z: 4.3, p: 6, b: 0 };    // السويس + باب المندب + صنعاء + الرياض

const cam = camPath([
  { t: 0,    c: [39.5, 19.5], z: 4.6, p: 0, b: 0 },
  { t: 2.4,  c: [41.6, 16.9], z: 8.5, p: 20, b: -5, ease: E.inOut },
  { t: 4.0,  c: FARASAN, z: 11.5, p: 35, b: -10, ease: E.out },
  { t: 5.6,  c: FARASAN, z: 11.8, p: 36, b: -11, ease: E.inOut },
  { t: 7.4,  c: [42.9, 17.6], z: 7.6, p: 20, b: -4, ease: E.in },
  { t: 11.4, ...WIDE, ease: E.out },
  { t: 27.9, ...WIDE, ease: E.inOut },
  { t: 33.0, ...END, ease: E.inOut },
  { t: 41.9, c: [38.9, 20.8], z: 4.4, p: 6, b: 0, ease: E.lin },
]);

window.SCENE = {
  duration: 41.9,
  async init() {},
  camera: cam,
  draw(t) {
    const post = {};

    // ---------- تمييز الدول ----------
    if (t < 7.2) { const k = seg(t, 0.5, 1.5) * (1 - seg(t, 6.4, 7.2)); highlight(['Yemen', 'Saudi Arabia'], 0.12 * k, 0.8 * k, '#ff6b6b'); }
    else if (t < 22) { const k = seg(t, 7.6, 8.6) * (1 - seg(t, 21.2, 22)); highlight(['Yemen', 'Saudi Arabia'], 0.1 * k, 0.7 * k, '#ff6b6b'); }
    else if (t < 28.3) { const k = seg(t, 22.2, 23) * (1 - seg(t, 27.6, 28.3)); highlight(['Saudi Arabia'], 0.15 * k, 0.8 * k, '#4ecdc4'); }
    else { const k = seg(t, 33.4, 34.4); highlight(['Yemen', 'Saudi Arabia', 'Egypt', 'Eritrea', 'Djibouti', 'Sudan'], 0.08 * k, 0.55 * k, '#ffd93d'); }

    // ---------- الصاروخ: من «ضربوا» لـ «باليستي» ----------
    if (t > 1.2 && t <= S) arc(SANAA, FARASAN, E.inOut(seg(t, 1.2, S)), { color: '#ff3333', width: 5, dash: [8, 6], lift: 0.18, head: true, glow: 12 });

    // ---------- الضربة ----------
    if (t >= S && t < S + 1 / 30) post.flash = 1;
    else if (t >= S && t < S + 0.3) post.flash = 0.7 * (1 - seg(t, S, S + 0.3));
    if (t >= S && t < S + 0.55) { const a = 18 * (1 - seg(t, S, S + 0.55)); post.shake = [noise1(t * 45, 3) * a, noise1(t * 45, 9) * a]; }
    if (t > S && t < 12) {
      const [fx, fy] = P(FARASAN);
      explosion(fx, fy, t - S, 1.2, 13);
      if (t > S + 0.5) fire(fx, fy, t, 1.0, seg(t, S + 0.5, S + 1.5) * (1 - seg(t, S + 4, S + 5.5)));
    }

    // فرسان: النبضة واللافتة بيختفوا قبل الكادر العريض (عشان ميزاحموش صنعاء)
    if (t > 1.2 && t < 13) pulse(FARASAN, t, { r: t < S ? 40 : 60, color: '#ff3333', alpha: seg(t, 1.2, 2) * (1 - seg(t, 11.5, 12.6)), rings: t < S ? 2 : 3 });
    label('farasan', FARASAN, 'رصيف جزر فرسان', t, 2.0, 11.6, { dy: -46, color: '#ff6b6b' });

    // ---------- «الضرر محدود | مفيش إصابات» ----------
    if (t > 8.8 && t < 12.2) chip(uctx, 'الضرر محدود  |  مفيش إصابات', 960, 330, { ax: 0.5, o: seg(t, 8.8, 9.4) * (1 - seg(t, 11.4, 12.2)), color: '#4ecdc4', border: '#4ecdc4', s: 0.95 });

    // ---------- رد التحالف: سهم أخضر الرياض -> صنعاء + اقتباس ----------
    if (t > 12.8 && t < 18.6) arc(RIYADH, SANAA, E.inOut(seg(t, 13.2, 15.4)), { color: '#3ddc84', width: 5, lift: 0.15, alpha: 1 - seg(t, 17.6, 18.6), head: true });
    if (t > 13.3 && t < 18.2) chip(uctx, '«رداً عسكرياً حاسماً»', 560, 330, { ax: 0.5, o: seg(t, 13.3, 13.9) * (1 - seg(t, 17.4, 18.2)), s: lerp(1.12, 1, E.outBack(seg(t, 13.3, 14.1))), color: '#3ddc84', border: '#3ddc84' });

    // ---------- الرياض وصنعاء ثابتين في الكادر العريض ----------
    label('riyadh', RIYADH, 'الرياض', t, 12.8, 41.9, { dy: -36 });
    label('sanaa', SANAA, 'صنعاء', t, 12.8, 41.9, { dy: -36 });

    // مستودع الوقود في صنعاء: نبضة من أصفر لأحمر + كارت على شمال النقطة
    if (t > 17.6) {
      const ev = seg(t, 18.82, 20.2), col = lerp('#ffd93d', '#ff3333', E.inOut(ev));
      pulse(SANAA, t, { r: 34, color: col, alpha: seg(t, 17.6, 18.4) * (1 - seg(t, 40.6, 41.9)), rings: 2 });
      if (t > 18.6 && t < 22.4) { const [sx, sy] = P(SANAA); chip(uctx, '⚠ إخلاء مستودع وقود', sx - 300, sy - 10, { ax: 0.5, o: seg(t, 18.6, 19.2) * (1 - seg(t, 21.6, 22.4)), color: '#ffd93d', border: col, s: 0.9 }); }
    }

    // ---------- تهديدات الحوثيين: أسهم + كروت أماكنها ثابتة (فوق شمال) ----------
    if (t > 22.3 && t < 28.6) {
      const out = 1 - seg(t, 27.6, 28.6);
      arc(SANAA, RIYADH, E.inOut(seg(t, 22.6, 24.0)), { color: '#ff3333', width: 3, dash: [10, 8], lift: 0.2, alpha: out, head: true });
      arc(SANAA, ARAMCO, E.inOut(seg(t, 24.0, 25.2)), { color: '#ff3333', width: 3, dash: [10, 8], lift: 0.26, alpha: out, head: true });
      pulse(RIYADH, t, { r: 30, color: '#ff3333', alpha: seg(t, 23.2, 23.8) * out, rings: 2 });
      const th = [['تهديد: برج في الرياض', 22.98], ['تهديد: مقر أرامكو', 24.2], ['تحذير للطيران السعودي', 25.5]];
      th.forEach(([txt, tin], i) => { if (t > tin) chip(uctx, txt, 520, 330 + i * 86, { ax: 0.5, o: seg(t, tin, tin + 0.4) * out, s: lerp(0.85, 0.9, E.out(seg(t, tin, tin + 0.4))), color: '#ffaaaa', border: '#ff3333' }); });
    }

    // ---------- البحر الأحمر -> السويس ----------
    if (t > 33.2) {
      const k = seg(t, 34.6, 36.6);
      arc(BAB_MANDAB, SUEZ, E.inOut(k), { color: '#00bfff', width: 5, lift: 0.1, alpha: seg(t, 34.6, 35.0), head: true });
      label('bab', BAB_MANDAB, 'باب المندب', t, 33.6, 41.9, { dy: 34, color: '#00bfff' });
      label('suez', SUEZ, 'قناة السويس', t, 35.0, 41.9, { dy: -36, color: '#00bfff' });
    }

    // ---------- الشريط السفلي (واحد بس في كل لحظة) ----------
    lower('l1', 'خبر', 'الحوثيون يضربون رصيف جزر فرسان بصاروخ باليستي', t, 1.0, 6.8);
    lower('l2', 'خبر', 'التحالف: الضرر محدود ومفيش إصابات', t, 7.1, 11.6);
    lower('l3', 'خبر', 'التحالف يتوعد بـ«رد عسكري حاسم»', t, 11.9, 17.5);
    lower('l4', 'خبر', 'طلب إخلاء مستودع وقود في صنعاء', t, 17.8, 21.5);
    lower('l5', 'خبر', 'الحوثيون يهددون برج الرياض ومقر أرامكو والطيران السعودي', t, 21.8, 27.9);
    lower('l6', 'تحليل', 'تصعيد مباشر بين الحوثيين والرياض.. مش خناقة داخلية', t, 28.3, 33.1);
    lower('l7', 'تحليل', 'البحر الأحمر هو مدخل قناة السويس', t, 33.4, 39.0);
    lower('l8', 'تحليل', 'وورا الحوثيين.. فيه حد أكبر', t, 39.3, 41.9);

    section(t, 'اليمن والسعودية', '');
    bug(t, 'الأسبوع على الخريطة | ٥ ديسمبر ٢٠٢٦');
    attribution();
    return post;
  },
};
})();

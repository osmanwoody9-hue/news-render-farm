// الحلقة ١ — المشهد ٣: جنوب مصر والحدود السودانية
// t=0 هو الثانية 142.1 في التسجيل.
// ملاحظة توقيت: ملفا الكلمات يتداخلان عند 158-159.2 ثانية مطلقة بكلام مختلف؛
// هنا اعتمدت المقطع المتصل من words/s01.json (حتى "6000" عند 17.10) ثم أكملت
// من words/s03.json (من "لكن" عند 18.72)، وأسقطت أول 1.6 ثانية من s03
// ("والجيش قال إن المدنيين ما استهدفوش") لأنها تحتل نفس لحظة "6000".
// التوقيتات بعد 18.72 من words/s03.json.
(() => {
const ASWAN = [32.90, 24.09];
const HALAYEB = [36.65, 22.22];
const SHALATEEN = [35.36, 23.13];
const MARSA_ALAM = [34.89, 25.07];
const CAIRO = [31.24, 30.04];
const KHARTOUM = [32.53, 15.50];
const NUHUD = [28.43, 12.70];
const KHUY = [28.95, 13.00];
const NYALA = [24.88, 12.05];
const DAMAZIN = [34.36, 11.79];
// نقطة على خط الحدود المصرية السودانية (خط عرض 22)
const BORDER_EG_SD = [31.50, 22.00];

const S_DAY = 0.20;       // "يوم" (5 نوفمبر)
const S_ARMY = 2.08;      // "الجيش" (المصري)
const S_151 = 10.78;      // "151"
const S_540 = 13.12;      // "540"
const S_6000 = 17.10;     // "6000"
const S_BUT = 18.72;      // "لكن" (مش واضح لو كان بيقصد الغارة دي)
const S_STRIKE = 20.06;   // "الغرادي" (الغارة دي — مكتوبة كده في التفريغ)
const S_AFTER = 21.38;    // "وبعد" (الحملة)
const S_FRI = 22.74;      // "يوم" (الجمعة)
const S_13 = 23.32;       // "13" (نوفمبر)
const S_MEET = 25.08;     // "اتعقد" (اجتماع)
const S_ARJANI = 30.66;   // "إبراهيم" (العرجاني)
const S_ASWAN = 35.00;    // "أسوان"
const S_HALAYEB = 35.88;  // "حلايب"
const S_SHALATEEN = 36.36;// "وشلاتين"
const S_MARSA = 37.50;    // "مرسى" (علم)
const S_MEET2 = 41.46;    // "واجتماع" (ثاني)
const S_18 = 42.76;       // "18" (نوفمبر)
const S_ANALYSIS = 45.44; // "مصر" (ماسكة العصا والجزرة)
const S_STICK = 46.02;    // "العصا"
const S_CARROT = 46.40;   // "والجزرة"
const S_SMUGGLE = 56.10;  // "لتهريب"
const S_W = 56.58;        // "سلاح"
const S_D = 57.42;        // "مخدرات"
const S_H = 58.24;        // "بشر"
const S_SUDAN = 59.58;    // "ودخول" (السودان في الصورة)
const S_REPORT = 64.46;   // "وتقرير" (الأمم المتحدة)
const S_50 = 68.10;       // "50%"
const S_LAST = 72.66;     // "آخر" (تطور مؤكد)
const S_GULF = 77.06;     // "خبر" (سياسي من الخليج)

const portraits = {};

const cam = camPath([
  { t: 0,    c: [32, 26],     z: 5.0,  p: 0,  b: 0 },
  { t: 3.0,  c: [33.8, 23.8], z: 8.5,  p: 18, b: -4, ease: E.inOut },
  { t: 6.5,  c: [34.2, 23.4], z: 10.0, p: 28, b: -8, ease: E.out },
  { t: 12.0, c: [34.2, 23.4], z: 10.0, p: 28, b: -8, ease: E.lin },
  { t: 20.0, c: [34.0, 23.8], z: 9.0,  p: 22, b: -6, ease: E.lin },
  { t: 24.0, c: [33.5, 24.2], z: 8.0,  p: 18, b: -4, ease: E.inOut },
  { t: 35.0, c: [34.0, 23.5], z: 7.5,  p: 15, b: -2, ease: E.lin },
  { t: 45.0, c: [33.5, 23.8], z: 7.5,  p: 15, b: -2, ease: E.lin },
  { t: 55.0, c: [31.5, 19.5], z: 5.0,  p: 12, b: 0,  ease: E.inOut },
  { t: 60.0, c: [32.8, 17.5], z: 5.5,  p: 10, b: 0,  ease: E.out },
  { t: 72.0, c: [33, 21],     z: 6.0,  p: 12, b: 0,  ease: E.inOut },
  { t: 78.8, c: [33, 21],     z: 6.0,  p: 12, b: 0,  ease: E.lin },
]);

function screenOf(ll) { return P(ll); }

window.SCENE = {
  duration: 78.8,
  async init() {
    portraits.arjani = await loadPortrait('إبراهيم-العرجاني');
  },
  camera: cam,
  draw(t) {
    const post = {};

    // ---------- تمييز الدول: دولة واحدة في المرة ----------
    if (t < 20.5) highlight(['Egypt'], 0.12 * seg(t, 0.5, 2) * (1 - seg(t, 19, 20.5)), 0.8 * seg(t, 0.5, 2) * (1 - seg(t, 19, 20.5)), '#ff6b35');
    else if (t >= S_FRI && t < 45) highlight(['Egypt'], 0.12 * seg(t, S_FRI, S_FRI + 1.5) * (1 - seg(t, 43.5, 45)), 0.8 * seg(t, S_FRI, S_FRI + 1.5) * (1 - seg(t, 43.5, 45)), '#ff6b35');
    else if (t >= S_SUDAN) highlight(['Sudan'], 0.18 * seg(t, S_SUDAN, S_SUDAN + 1.5) * (1 - seg(t, 77, 78.8)), 0.9 * seg(t, S_SUDAN, S_SUDAN + 1.5) * (1 - seg(t, 77, 78.8)), '#c0392b');
    else highlight([], 0, 0);

    // ---------- خط الحدود المصرية السودانية بيلمع ----------
    if (t > S_ARMY && t < 20.5) drawBorder(borderBetween('Egypt', 'Sudan'), E.inOut(seg(t, S_ARMY, S_ARMY + 2)) * (1 - seg(t, 19, 20.5)), { color: '#ff3300', width: 5, dash: [18, 12], offset: -t * 30 });
    if (t > S_SUDAN) drawBorder(borderBetween('Egypt', 'Sudan'), E.inOut(seg(t, S_SUDAN, S_SUDAN + 1.5)) * (1 - seg(t, 77, 78.8)), { color: '#ff3300', width: 5, dash: [18, 12], offset: -t * 30 });

    // ---------- الشريط: أسوان ← حلايب ← شلاتين ← مرسى علم ----------
    // خط متصل بأسهم قصيرة بين الأماكن، كل مقطع بيظهر على كلمته
    if (t > S_ASWAN && t < 45) {
      const o = seg(t, S_ASWAN, S_ASWAN + 0.5) * (1 - seg(t, 44.5, 45));
      arc(ASWAN, HALAYEB, E.inOut(seg(t, S_ASWAN, S_HALAYEB)), { color: '#ffaa00', width: 5, lift: 0.05, alpha: o });
      arc(HALAYEB, SHALATEEN, E.inOut(seg(t, S_HALAYEB, S_SHALATEEN + 0.5)), { color: '#ffaa00', width: 5, lift: 0.05, alpha: o });
      arc(SHALATEEN, MARSA_ALAM, E.inOut(seg(t, S_SHALATEEN, S_MARSA + 0.5)), { color: '#ffaa00', width: 5, lift: 0.05, alpha: o });
      label('aswan', ASWAN, 'أسوان', t, S_ASWAN, 45, { dy: -28, color: '#ffdd88' });
      // شارة «حلايب» اتشالت: النقطة برّه الكادر يمين في لقطات الساحل (z7.5)
      // فالشارة مكانتش بتظهر أصلاً — القوس ناحيتها لسه ظاهر
      label('shalateen', SHALATEEN, 'شلاتين', t, S_SHALATEEN, 45, { dy: -28, color: '#ffdd88' });
      // شارة «مرسى علم» تحت نقطتها (مش فوقها): كانت بتلمس عنوان المشهد فوق يمين
      label('marsa', MARSA_ALAM, 'مرسى علم', t, S_MARSA, 48, { dy: 40, color: '#ffdd88' });
    }

    // ---------- أرقام ٥ نوفمبر: صف أفقي منظم في نص الشاشة ----------
    if (t > S_151 && t < 22.54) {
      const out = 1 - seg(t, 22.0, 22.54);
      chip(uctx, '١٥١ مصري', 660, 420, { ax: 0.5, ay: 0.5, o: seg(t, S_151, S_151 + 0.5) * out, s: 1.4, color: '#ffffff', border: '#ffaa00' });
      chip(uctx, '٥٤٠ أجنبي', 960, 420, { ax: 0.5, ay: 0.5, o: seg(t, S_540, S_540 + 0.5) * out, s: 1.4, color: '#ffffff', border: '#ffaa00' });
      chip(uctx, '٦٠٠٠+ سلّموا نفسهم', 1260, 420, { ax: 0.5, ay: 0.5, o: seg(t, S_6000, S_6000 + 0.5) * out, s: 1.2, color: '#ffdd88', border: '#ffaa00' });
      // أيقونة الضابطين وشيب ٧٢ قتيل: من وصف الجرافيك، مع كتلة الأرقام
      chip(uctx, 'ضابطين حرس حدود', 960, 520, { ax: 0.5, ay: 0.5, o: seg(t, 17.52, 18.0) * out, s: 0.9, color: '#ff6b35', border: '#ff6b35' });
      chip(uctx, '٧٢ قتيل | اتهام حقوقي', 960, 620, { ax: 0.5, ay: 0.5, o: seg(t, S_STRIKE, S_STRIKE + 0.5) * out, s: 0.85, color: '#9aa0aa', border: '#888888' });
      pulse(BORDER_EG_SD, t, { r: 30, color: '#9aa0aa', alpha: 0.5 * seg(t, S_STRIKE, S_STRIKE + 0.5) * out, rings: 1 });
    }

    // ---------- شريط زمني أفقي: ٥ نوفمبر | ٧ نوفمبر | ١٣ نوفمبر | ١٨ نوفمبر ----------
    if (t > S_FRI && t < 45) {
      const out = 1 - seg(t, 44.6, 45);
      chip(uctx, '٥ نوفمبر', 480, 790, { ax: 0.5, ay: 0.5, o: seg(t, S_FRI, S_FRI + 0.4) * out, s: 0.9, color: '#ffdd88', border: '#ffaa00' });
      chip(uctx, '٧ نوفمبر | درع الجنوب ٤', 800, 790, { ax: 0.5, ay: 0.5, o: seg(t, S_FRI + 0.15, S_FRI + 0.55) * out, s: 0.9, color: '#ffdd88', border: '#ffaa00' });
      chip(uctx, '١٣ نوفمبر', 1120, 790, { ax: 0.5, ay: 0.5, o: seg(t, S_13, S_13 + 0.4) * out, s: 0.9, color: '#ffdd88', border: '#ffaa00' });
      chip(uctx, '١٨ نوفمبر | مرسى علم', 1440, 790, { ax: 0.5, ay: 0.5, o: seg(t, S_18, S_18 + 0.4) * out, s: 0.9, color: '#ffdd88', border: '#ffaa00' });
    }

    // ---------- بورتريه إبراهيم العرجاني عند نقطة ١٣ نوفمبر ----------
    if (t > S_ARJANI && t < 45.24) {
      const [ax, ay] = screenOf(MARSA_ALAM);
      portrait('arjani', { x: 700, y: 560, t, tin: S_ARJANI, tout: 45.24, name: 'إبراهيم العرجاني', role: 'رئيس اتحاد القبائل والعائلات', tag: 'رعاية اجتماع تقنين الدّهّابة', img: portraits.arjani, acc: '#ffaa00', anchor: [ax, ay] });
    }

    // ---------- تحليل: العصا والجزرة — سهمان متقابلان بين القاهرة والحدود ----------
    if (t > S_ANALYSIS && t < 53.84) {
      const out = 1 - seg(t, 53.5, 53.84);
      const a1 = arc(CAIRO, BORDER_EG_SD, E.inOut(seg(t, S_STICK, S_STICK + 2)), { color: '#e74c3c', width: 6, lift: 0.15, alpha: seg(t, S_STICK, S_STICK + 0.5) * out, head: true });
      const a2 = arc(BORDER_EG_SD, CAIRO, E.inOut(seg(t, S_CARROT, S_CARROT + 2)), { color: '#2ecc71', width: 6, lift: -0.15, alpha: seg(t, S_CARROT, S_CARROT + 0.5) * out, head: true });
      if (a1 && t > S_STICK + 0.5) chip(uctx, 'العصا: حملة عسكرية', a1.mid[0], a1.mid[1] - 40, { o: seg(t, S_STICK + 0.5, S_STICK + 1.5) * out, color: '#e74c3c', border: '#e74c3c' });
      if (a2 && t > S_CARROT + 0.5) chip(uctx, 'الجزرة: ترخيص تحت إشراف الدولة', a2.mid[0], a2.mid[1] + 40, { o: seg(t, S_CARROT + 0.5, S_CARROT + 1.5) * out, color: '#2ecc71', border: '#2ecc71' });
    }

    // ---------- تهريب: سلاح، مخدرات، بشر — أسهم من السودان للجنوب ----------
    if (t > S_SMUGGLE && t < 59.38) {
      const out = 1 - seg(t, 59, 59.38);
      const a1 = arc(NUHUD, ASWAN, E.inOut(seg(t, S_W, S_W + 1.5)), { color: '#e74c3c', width: 3, dash: [10, 8], lift: 0.1, alpha: seg(t, S_W, S_W + 0.5) * out });
      const a2 = arc(KHUY, MARSA_ALAM, E.inOut(seg(t, S_D, S_D + 1.5)), { color: '#f39c12', width: 3, dash: [10, 8], lift: 0.1, alpha: seg(t, S_D, S_D + 0.5) * out });
      const a3 = arc(NYALA, HALAYEB, E.inOut(seg(t, S_H, S_H + 1.5)), { color: '#9b59b6', width: 3, dash: [10, 8], lift: 0.1, alpha: seg(t, S_H, S_H + 0.5) * out });
      if (a1 && t > S_W + 0.5) chip(uctx, 'تهريب سلاح', a1.mid[0], a1.mid[1] - 20, { o: seg(t, S_W + 0.5, S_W + 1) * out, color: '#e74c3c', border: '#e74c3c', s: 0.9 });
      if (a2 && t > S_D + 0.5) chip(uctx, 'تهريب مخدرات', a2.mid[0], a2.mid[1] - 20, { o: seg(t, S_D + 0.5, S_D + 1) * out, color: '#f39c12', border: '#f39c12', s: 0.9 });
      if (a3 && t > S_H + 0.5) chip(uctx, 'تهريب بشر', a3.mid[0], a3.mid[1] - 20, { o: seg(t, S_H + 0.5, S_H + 1) * out, color: '#9b59b6', border: '#9b59b6', s: 0.9 });
    }

    // ---------- السودان: ذهب يموّل الحرب، أكثر من ٥٠٪ مهرب ----------
    if (t > S_SUDAN && t < 72.5) {
      const o = seg(t, S_SUDAN, S_SUDAN + 1) * (1 - seg(t, 72, 72.5));
      pulse(KHARTOUM, t, { r: 30, color: '#c0392b', alpha: 0.4 * o, rings: 2 });
      // شارة «الخرطوم» بتنتهي قبل التراجع (t≈67): نقطة الخرطوم بتوصل لحافة الكادر
      // فالشارة بتتقص من تحت
      label('khartoum', KHARTOUM, 'الخرطوم', t, S_SUDAN + 1, 67, { dy: -30, color: '#ffaa00' });
      // الشارتان ثابتتان على الشاشة: النقطة بتنزل لتحت أثناء التراجع
      // فشارتا «تقرير الأمم المتحدة» و«أكثر من ٥٠٪» كانوا بيختفوا برّه الكادر
      if (t > S_REPORT) chip(uctx, 'تقرير الأمم المتحدة ٢٠٢٤', 960, 550, { ax: 0.5, ay: 0.5, o: seg(t, S_REPORT, S_REPORT + 0.5) * o, color: '#ffdd88', border: '#c0392b', s: 0.9 });
      if (t > S_50) chip(uctx, 'أكثر من ٥٠٪ من ذهب السودان يتهرّب', 960, 630, { ax: 0.5, ay: 0.5, o: seg(t, S_50, S_50 + 0.5) * o, color: '#ffffff', border: '#c0392b', s: 1.1 });
    }

    // ---------- آخر تطور مؤكد ١٨ نوفمبر ----------
    if (t > S_LAST) {
      stamp('last', 470, 330, '١٨ نوفمبر', t, S_LAST, 78.8, -7);
      chip(uctx, 'آخر تطور مؤكد', 470, 430, { ax: 0.5, ay: 0, o: seg(t, S_LAST, S_LAST + 0.5), color: '#ffffff', border: '#ffaa00', s: 0.9 });
    }

    // ---------- خبر سياسي من الخليج ----------
    if (t > S_GULF) chip(uctx, 'السودان: خبر سياسي من الخليج', 1500, 350, { ax: 0.5, ay: 0.5, o: seg(t, S_GULF, S_GULF + 0.5), color: '#ffffff', border: '#3498db', s: 1.0 });

    // ---------- شريط الخبر/التحليل: واحد بس في أي لحظة، أقل من ٤٥ حرف ----------
    lower('l1', 'خبر', '٥ نوفمبر | ١٥١ مصري و٥٤٠ أجنبي', t, S_DAY, 21.0);
    lower('l2', 'خبر', '١٣ نوفمبر: اجتماع تقنين الدّهّابة', t, S_FRI, 41.0);
    lower('l3', 'خبر', '١٨ نوفمبر: اجتماع ثانٍ في مرسى علم', t, S_MEET2, 45.1);
    lower('l4', 'تحليل', 'مصر ماسكة العصا والجزرة مع بعض', t, S_ANALYSIS, 53.5);
    lower('l5', 'تحليل', 'النشاط تحوّل لتهريب سلاح ومخدرات وبشر', t, 53.84, 59.2);
    lower('l6', 'تحليل', 'ذهب السودان يموّل الحرب | +٥٠٪ يتهرّب', t, S_SUDAN, 72.0);
    lower('l7', 'تحليل', 'آخر تطور مؤكد ١٨ نوفمبر | خبر من الخليج', t, S_LAST, 78.8);

    // ---------- عناوين ثابتة ----------
    section(t, 'جنوب مصر والحدود السودانية', '');
    bug(t, 'الأسبوع على الخريطة | ٥ ديسمبر ٢٠٢٦');
    attribution();
    return post;
  },
};
})();

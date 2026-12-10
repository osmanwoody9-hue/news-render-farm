// الحلقة ١ — المشهد ٢: السودان
// t=0 هو الثانية 66.6 في التسجيل. التوقيتات من تفريغ كلمة بكلمة (words/s01.json).
(() => {
const DAMAZIN = [34.36, 11.79];
const AL_NUHUD = [28.43, 12.70];
const AL_KHUWAY = [28.95, 13.00];
const NYALA = [24.88, 12.05];
const KHARTOUM = [32.53, 15.50];
const ADDIS = [38.75, 9.03];
const CAIRO = [31.24, 30.04];
// سهم الهجوم جاي من الجنوب: نقطة تخطيطية على نفس خط طول الدمازين، جنوبها
const FROM_SOUTH = [34.36, 10.50];

const S_BLUE_NILE = 10.24;  // "النيل" (الأزرق)
const S_35 = 14.24;         // "35"
const S_DAMAZIN = 16.48;    // "الدمازين"
const S_REINFORCE = 21.00;  // "الأكبر" (تعزيزات)
const S_WEST = 23.62;       // "وفي" (الغرب)
const S_KHUWAY = 28.14;     // "الخوي" — "استرد" 27.42
const S_ADVANCE = 28.84;    // "بيتقدم"
const S_NUHUD = 30.00;      // "النهود"
const S_MEDDEM = 32.60;     // "استرد" (مديم)
const S_CLAIM = 35.36;      // "رواية" (الجيش)
const S_TWO_FRONTS = 39.74; // "جبهتين"
const S_SUPPLY = 43.56;     // "طرق" (الإمداد)
const S_ETHIOPIA = 45.36;   // "حدود" (إثيوبيا)
const S_DEFECTOR = 48.98;   // "لواء" (منشق)
const S_EXPERTS = 52.06;    // "خبراء" (إسرائيليين)
const S_NYALA = 55.08;      // "نيالا"
const S_ADVISOR = 55.96;    // "مستشار"
const S_DARFUR = 61.48;     // "دارفور"
const S_NO_EVIDENCE = 65.02; // "من" (غير دليل)
const S_SILENT = 66.34;     // "وإسرائيل" (ما علقتش)
const S_UNVERIFIED = 69.56; // "الادعاءات"
const S_BORDERS = 72.52;    // "والحرب" (دي بتوصل لحدودنا)
const S_REACH = 73.88;      // "بتوصل"

const portraits = {};

const cam = camPath([
  { t: 0,    c: [32, 14],       z: 4.0,  p: 0,  b: 0 },
  { t: 3.0,  c: [33.5, 12.5],   z: 6.5,  p: 15, b: -5, ease: E.inOut },
  { t: 8.0,  c: [34.2, 11.9],   z: 9.5,  p: 30, b: -10, ease: E.out },
  { t: 18.0, c: [34.3, 11.8],   z: 10.5, p: 35, b: -12, ease: E.lin },
  { t: 21.0, c: [31.5, 12.3],   z: 6.5,  p: 20, b: -5, ease: E.inOut },
  { t: 24.5, c: [28.8, 12.8],   z: 10.0, p: 35, b: 8,  ease: E.out },
  { t: 38.0, c: [28.8, 12.8],   z: 10.0, p: 35, b: 8,  ease: E.lin },
  { t: 43.0, c: [32, 12],       z: 6.5,  p: 20, b: 0,  ease: E.inOut },
  { t: 47.5, c: [26, 12.5],     z: 7.5,  p: 20, b: 10, ease: E.inOut, dip: 0.4 },
  { t: 50.5, c: [24.88, 12.05], z: 9.5,  p: 35, b: 12, ease: E.out },
  { t: 64.0, c: [24.88, 12.05], z: 9.5,  p: 35, b: 12, ease: E.lin },
  { t: 70.0, c: [28, 14],       z: 5.5,  p: 15, b: 0,  ease: E.inOut },
  { t: 75.5, c: [30, 15],       z: 5.0,  p: 12, b: 0,  ease: E.lin },
]);

function screenOf(ll) { return P(ll); }

window.SCENE = {
  duration: 75.5,
  async init() {},
  camera: cam,
  draw(t) {
    const post = {};

    // ---------- تمييز السودان: دولة واحدة في المرة، ولون مختلف لكل جبهة ----------
    if (t < 23.3) highlight(['Sudan'], 0.12 * seg(t, 0.5, 2) * (1 - seg(t, 22, 23.3)), 0.8 * seg(t, 0.5, 2) * (1 - seg(t, 22, 23.3)), '#ff6b6b');
    else if (t >= S_WEST && t < 43) highlight(['Sudan'], 0.1 * seg(t, S_WEST, 25) * (1 - seg(t, 41.5, 43)), 0.7 * seg(t, S_WEST, 25) * (1 - seg(t, 41.5, 43)), '#4ecdc4');
    else if (t >= S_DEFECTOR && t < 70) highlight(['Sudan'], 0.1 * seg(t, S_DEFECTOR, 50.5) * (1 - seg(t, 68.5, 70)), 0.7 * seg(t, S_DEFECTOR, 50.5) * (1 - seg(t, 68.5, 70)), '#9aa0aa');
    else if (t >= 70) highlight(['Sudan'], 0.15 * seg(t, 70, 71.5), 0.9 * seg(t, 70, 71.5), '#ff6b6b');
    else highlight([], 0, 0);

    // ---------- النيل الأزرق: الدمازين والمسافة ----------
    if (t > S_BLUE_NILE && t < 23.3) {
      const o = seg(t, S_BLUE_NILE, S_BLUE_NILE + 0.8) * (1 - seg(t, 22.5, 23.3));
      pulse(DAMAZIN, t, { r: 40, color: '#ff4444', alpha: 0.6 * o, rings: 2 });
      const arr = arc(FROM_SOUTH, DAMAZIN, E.inOut(seg(t, S_BLUE_NILE, S_DAMAZIN)), { color: '#ff4444', width: 4, dash: [16, 12], lift: 0.15, alpha: o, head: true });
      // شارة ثابتة على الشاشة: منتصف السهم بيخرج برّه الكادر في لقطات الدمازين المقرّبة
      // فكانت الشارة مختفية لحد التراجع، وبعدين بتخبط في شارة «النيل الأزرق»
      if (arr && t > S_35) chip(uctx, '٣٥ ← ٤٠ كم', 960, 300, { ax: 0.5, ay: 0.5, o: seg(t, S_35, S_35 + 0.5) * (1 - seg(t, 22.5, 23)), color: '#ff4444', border: '#ff4444', s: 0.9 });
      label('damazin', DAMAZIN, 'الدمازين', t, S_DAMAZIN, 23.3, { dy: -50, color: '#ffffff' });
      label('bluenile', DAMAZIN, 'النيل الأزرق', t, S_BLUE_NILE, 23.3, { dy: 70, dot: false, color: '#ffb3b3' });
      // شارة ثابتة على الشاشة: نقطة الدمازين بتخرج برّه الكادر أثناء التراجع
      // فكانت الشارة بتنزلق وتتقص من تحت يمين
      if (t > S_REINFORCE) chip(uctx, 'أكبر تعزيزات من بداية الحرب', 960, 780, { ax: 0.5, ay: 0.5, o: seg(t, S_REINFORCE, S_REINFORCE + 1) * (1 - seg(t, 22.5, 23)), color: '#ffcc00', border: '#ffcc00', s: 0.85 });
    }

    // ---------- غرب كردفان: الخوي ثم التقدم للنهود ----------
    if (t > S_WEST && t < 43) {
      const o = seg(t, S_WEST, S_WEST + 1.5) * (1 - seg(t, 42, 43));
      pulse(AL_KHUWAY, t, { r: 25, color: '#3ddc84', alpha: 0.7 * seg(t, S_KHUWAY, S_KHUWAY + 0.6) * o, rings: 1 });
      label('khuway', AL_KHUWAY, 'الخوي', t, S_KHUWAY, 43, { dy: -40, color: '#3ddc84' });
      const arr = arc(AL_KHUWAY, AL_NUHUD, E.inOut(seg(t, S_ADVANCE, S_NUHUD + 1)), { color: '#3ddc84', width: 5, lift: 0.18, alpha: o, head: true });
      if (arr && t > S_NUHUD) chip(uctx, 'الجيش بيتقدّم', arr.mid[0] + 30, arr.mid[1] - 20, { o: seg(t, S_NUHUD, S_NUHUD + 1) * (1 - seg(t, 41.5, 43)), color: '#3ddc84', border: '#3ddc84', s: 0.85 });
      label('nuhud', AL_NUHUD, 'النهود', t, S_NUHUD, 43, { dy: -40, color: '#3ddc84' });
    }

    // ---------- مديم: رواية جيش من غير تأكيد — شارة رمادية على الشاشة ----------
    // مديم ملهاش إحداثيات في places.json، فالشارة على الشاشة مش على نقطة مخترعة
    if (t > S_MEDDEM && t < 37.5) chip(uctx, 'مديم: رواية الجيش | ما اتأكدتش', 960, 300, { ax: 0.5, ay: 0.5, o: seg(t, S_MEDDEM, S_MEDDEM + 0.5) * (1 - seg(t, 37, 37.5)), s: 0.9, color: '#c9ced6', border: '#888888' });

    // ---------- تحليل: جبهتين بعيدتين ----------
    if (t > S_TWO_FRONTS && t < 43) chip(uctx, 'الجيش ماسك جبهتين بعيد عن بعض', 960, 300, { ax: 0.5, ay: 0.5, o: seg(t, S_TWO_FRONTS, S_TWO_FRONTS + 0.5) * (1 - seg(t, 42.5, 43)), s: 1.0, color: '#ffffff', border: '#4ecdc4' });

    // ---------- طرق الإمداد بتعبر حدود إثيوبيا ----------
    if (t > S_SUPPLY && t < 47.5) {
      const arr = arc(DAMAZIN, ADDIS, E.inOut(seg(t, S_SUPPLY, S_ETHIOPIA + 1)), { color: '#ffcc00', width: 3, dash: [10, 8], lift: 0.2, alpha: seg(t, S_SUPPLY, S_SUPPLY + 0.5) * (1 - seg(t, 46.5, 47.5)), head: true });
      if (arr && t > S_ETHIOPIA) chip(uctx, 'طرق إمداد بتعبر حدود إثيوبيا', arr.mid[0], arr.mid[1] - 20, { o: seg(t, S_ETHIOPIA, S_ETHIOPIA + 0.5) * (1 - seg(t, 46.5, 47.5)), color: '#ffcc00', border: '#ffcc00', s: 0.8 });
    }

    // ---------- نيالا: ادعاء ما اتأكدش — دايرة رمادية متقطعة ----------
    if (t > S_DEFECTOR && t < 70) {
      const o = seg(t, S_DEFECTOR, S_DEFECTOR + 1) * (1 - seg(t, 69, 70));
      const [nx, ny] = screenOf(NYALA);
      pulse(NYALA, t, { r: 50, color: '#9aa0aa', alpha: 0.35 * o, rings: 2 });
      label('nyala', NYALA, 'نيالا', t, S_NYALA, 70, { dy: -40, color: '#ffd93d' });
      // كارتان جنب بعض: صاحب كل ادعاء، مش فوق بعض
      if (t > S_DEFECTOR) chip(uctx, 'لواء منشق عن الدعم السريع', nx - 260, ny - 120, { ax: 1, ay: 1, o: seg(t, S_DEFECTOR, S_DEFECTOR + 0.5) * (1 - seg(t, 69, 70)), color: '#cccccc', border: '#888888', s: 0.85 });
      if (t > S_ADVISOR) chip(uctx, 'مستشار حكومي سوداني', nx + 260, ny - 120, { ax: 0, ay: 1, o: seg(t, S_ADVISOR, S_ADVISOR + 0.5) * (1 - seg(t, 69, 70)), color: '#cccccc', border: '#888888', s: 0.85 });
      label('darfur', NYALA, 'دارفور', t, S_DARFUR, 70, { dy: 60, dot: false, color: '#ffd93d' });
      // ختم النفي، وتحته الشارة (مش فوقه) — الاتنين ثابتين على الشاشة:
      // نقطة نيالا بتنزل لتحت أثناء التراجع فكان الختم بيغطي شارة «دارفور»
      // والشارة التانية بتتقص من تحت
      if (t > S_NO_EVIDENCE) stamp('noev', 960, 300, 'من غير دليل', t, S_NO_EVIDENCE, 70, -8);
      if (t > S_SILENT) chip(uctx, 'إسرائيل ما علّقتش', 960, 420, { ax: 0.5, ay: 0.5, o: seg(t, S_SILENT, S_SILENT + 0.5) * (1 - seg(t, 69, 70)), color: '#c9ced6', border: '#888888', s: 0.85 });
    }

    // ---------- الختام: الحرب بتوصل لحدودنا ----------
    if (t > S_BORDERS) {
      drawBorder(borderBetween('Egypt', 'Sudan'), E.inOut(seg(t, S_REACH, S_REACH + 1.2)), { color: '#ff6b6b', width: 8, dash: [24, 12], offset: -t * 50 });
      label('wborder', [30, 22], 'الحرب بتوصل لحدودنا', t, S_REACH, 75.5, { dy: -20, dot: false, color: '#ff6b6b' });
      label('egypt', CAIRO, 'مصر', t, 74.44, 75.5, { dy: -30, color: '#ffd93d' });
    }

    // ---------- شريط الخبر/التحليل: واحد بس في أي لحظة، أقل من ٤٥ حرف ----------
    lower('l1', 'خبر', 'النيل الأزرق: ٣٥–٤٠ كم من الدمازين', t, S_BLUE_NILE, 23.3);
    lower('l2', 'خبر', 'غرب كردفان: الجيش بيتقدّم ناحية النهود', t, S_WEST, 30.5);
    lower('l3', 'تحليل', 'جبهتين بعيدتين.. والإمداد يعبر إثيوبيا', t, S_TWO_FRONTS, 46.0);
    lower('l4', 'خبر', 'ادعاء: خبراء إسرائيليين في نيالا', t, S_DEFECTOR, 55.5);
    lower('l5', 'خبر', 'مستشار حكومي: جنود إسرائيليين في دارفور', t, S_ADVISOR, 62.0);
    lower('l6', 'تحليل', 'ادعاءات من غير دليل.. إسرائيل ما علّقتش', t, 62.40, 69.0);
    lower('l7', 'تحليل', 'الحرب بتوصل لحدودنا', t, S_BORDERS, 75.5);

    // ---------- عناوين ثابتة ----------
    section(t, 'السودان', '');
    bug(t, 'الأسبوع على الخريطة | ٥ ديسمبر ٢٠٢٦');
    attribution();
    return post;
  },
};
})();

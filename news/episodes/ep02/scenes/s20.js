// الحلقة ٢ — المشهد ٢٠: قراءة الأسبوع + الختام
// t=0 هو الثانية 1641.60 في التسجيل («الأسبوع ده مش أسبوع أخبار، هو أسبوع تنفيذ...»). التوقيتات من words/s20.json.
// كروت الخلاصة والأسئلة من نص «قراءة الأسبوع» في السكريبت بس، وكل سطر على أول كلمة في جملته.
// كارت الكنيست (knesset-note.md حرفياً) في الختام فوق منطقة آخر ١٦٠ بكسل، على سؤال آيزنكوت.
(() => {
const cam = camPath([
  { t: 0,     c: [35, 30], z: 4.0, p: 0, b: 0 },
  { t: 98.84, c: [35, 30], z: 4.0, p: 0, b: 0 },
]);

function fitPx(c, wt, px, text, maxW) { while (px > 18 && tw(c, wt, px, text) > maxW) px -= 1; return px; }

// شارة «الملف»: بتوضح السطر ده راجع لأنهي خبر في الحلقة (بنفس اسم عنوان الخبر)
function filePill(c, text, cx, cy, o, rgb, align) {
  const label = 'الملف: ' + text, px = 22;
  const w = tw(c, 700, px, label) + 32, h = 38;
  const x = align === 'left' ? cx : cx - w / 2;
  c.save(); c.globalAlpha *= o;
  rrect(c, x, cy - h / 2, w, h, 19); c.fillStyle = `rgba(${rgb},.16)`; c.fill();
  c.lineWidth = 1.5; c.strokeStyle = `rgba(${rgb},.6)`; c.stroke();
  rtext(c, label, x + w - 16, cy + 8, 700, px, '#dfe6f0');
  c.restore();
}

// كارت خلاصة: عنوان + سطور بتظهر واحد ورا التاني على كلماتها [النص، الوقت]
function summaryCard(t, tin, tout, title, lines, acc, rgb) {
  if (t < tin || t > tout) return;
  const o = seg(t, tin, tin + 0.5) * (1 - seg(t, tout - 0.6, tout));
  if (o <= 0.02) return;
  const c = uctx, x = 260, y = 225, w = 1400, h = Math.max(395, 140 + lines.length * 62);
  c.save(); c.globalAlpha = o;
  c.shadowColor = 'rgba(0,0,0,.75)'; c.shadowBlur = 44; c.shadowOffsetY = 14;
  rrect(c, x, y, w, h, 20); c.fillStyle = 'rgba(8,13,22,.95)'; c.fill(); c.shadowColor = 'transparent';
  c.lineWidth = 2.5; c.strokeStyle = `rgba(${rgb},.65)`; c.stroke();
  rtext(c, title, x + w - 40, y + 72, 900, fitPx(c, 900, 46, title, w - 80), acc);
  c.strokeStyle = `rgba(${rgb},.35)`; c.lineWidth = 1.5;
  c.beginPath(); c.moveTo(x + 40, y + 100); c.lineTo(x + w - 40, y + 100); c.stroke();
  lines.forEach(([ln, t0, file], i) => {
    if (t < t0) return;
    const on = seg(t, t0, t0 + 0.45);
    c.save(); c.globalAlpha = o * on;
    c.beginPath(); c.arc(x + w - 58, y + 152 + i * 62, 7, 0, 7); c.fillStyle = acc; c.fill();
    rtext(c, ln, x + w - 82, y + 164 + i * 62, 700, fitPx(c, 700, file ? 32 : 34, ln, file ? 760 : w - 150), '#e6ebf3');
    if (file) filePill(c, file, x + 40, y + 152 + i * 62, 1, rgb, 'left');
    c.restore();
  });
  c.restore();
}

// كارت الكنيست الأخير — النص حرفياً من knesset-note.md، فوق منطقة آخر ١٦٠ بكسل
function knessetCard(t) {
  // «أول» from words/s20.json — s=78.89
  if (t < 78.89 || t > 90.90) return;
  const o = seg(t, 78.89, 79.45) * (1 - seg(t, 90.3, 90.90));
  if (o <= 0.02) return;
  const c = uctx, x = 260, y = 745, w = 1400, h = 140; // بيخلص عند 885 — فوق الشريط السفلي
  c.save(); c.globalAlpha = o;
  c.shadowColor = 'rgba(0,0,0,.7)'; c.shadowBlur = 36; c.shadowOffsetY = 12;
  rrect(c, x, y, w, h, 18); c.fillStyle = 'rgba(13,40,64,.96)'; c.fill(); c.shadowColor = 'transparent';
  c.lineWidth = 3; c.strokeStyle = '#1f6feb'; c.stroke();
  font(c, 900, 36); c.direction = 'rtl'; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillStyle = '#fff'; c.fillText('تحديث بعد التسجيل:', x + w / 2, y + 42);
  const ln = 'الكنيست وافق على حكومة آيزنكوت يوم ١٠ ديسمبر — ٥٨ مع، ٥٠ ضد، ١١ امتناع';
  font(c, 900, fitPx(c, 900, 40, ln, w - 80));
  c.fillStyle = '#ffd34d'; c.fillText(ln, x + w / 2, y + 98);
  c.restore();
}

window.SCENE = {
  duration: 98.84,
  camera: cam,
  draw(t) {
    const post = {};
    highlight([], 0, 0);

    // خلفية داكنة للختام
    const c = uctx;
    c.save();
    const g = c.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, '#0a101c'); g.addColorStop(0.5, '#060a12'); g.addColorStop(1, '#03060a');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.restore();

    // ============ خلاصة ١: أسبوع تنفيذ — اليمن ============
    // «تهديد» from words/s20.json — s=3.83
    summaryCard(t, 3.83, 27.57, 'أسبوع تنفيذ', [
      ['تهديد اتقال بالاسم يوم ٥ ديسمبر', 3.83, 'اليمن | التهديد اتنفّذ'],              // «تهديد» s=3.83
      ['برج الفيصلية يوم ٦ ديسمبر', 8.59, 'اليمن | التهديد اتنفّذ'],                    // «برج» s=8.59
      ['برج المملكة ليلة ٨ إلى ٩', 11.25, 'اليمن | التهديد اتنفّذ'],                     // «وبرج» s=11.25
      ['والرد جه بسرعة على صنعاء وتعز وصعدة', 13.89, 'اليمن | التهديد اتنفّذ'],          // «والرد» s=13.89
      ['الردع اللي كان شغال بالكلام بقى شغال بالنار', 17.71],  // «اللي» s=17.71
    ], '#ff8080', '255,100,100');

    // ============ خلاصة ٢: أسرع ملفين ============
    // «أسرع» from words/s20.json — s=27.57
    summaryCard(t, 27.57, 51.69, 'أسرع ملف اتحرك كان اليمن', [
      ['وبعده مباشرة الملف الإسرائيلي', 29.91, 'إسرائيل | تصويت الكنيست'],                // «وبعده» s=29.91
      ['اليمن بيضغط على إيران من الجنوب', 43.67, 'إيران | الطيارة وهرمز'],              // «اليمن» s=43.67
      ['وإسرائيل بتحدد شكل الملف الأمني في الشمال', 45.91, 'سوريا | الشرع والتوقيع'],    // «وإسرائيل» s=45.91 (Whisper: «الأمريكي» بدل «الأمني»)
      ['والاتنين بيقعدوا على نفس طاولة الأسبوع الجاي', 48.25], // «والتنين» s=48.25
    ], '#4d9fff', '77,159,255');

    // ============ خلاصة ٣: الملف الأفريقي ============
    // «الملف» from words/s20.json — s=51.69
    summaryCard(t, 51.69, 75.87, 'الملف الأفريقي اتحرك بهدوء وبشكل أخطر', [
      ['النيل الأزرق، وتيغراي، وليبيا', 55.27, 'السودان · إثيوبيا · ليبيا'],                // «النيل» s=55.27
      ['تلات حركات في نفس الشهر على حدود مصر', 57.89],         // «تلت» s=57.89
      ['ومصر في النص بتفتح ملف الذهب', 62.67, 'مصر | الذهب'],                 // «ومصر» s=62.67
      ['وبتتكلم مع طرابلس وبنغازي', 65.21, 'ليبيا | ضمانات بنغازي'],                    // «وبتتكلم» s=65.21
    ], '#3ddc84', '61,220,132');

    // ============ اللي يستحق المتابعة: تلات حاجات ============
    // «اللي» from words/s20.json — s=75.87
    if (t > 75.87 && t < 91.34) {
      const o = seg(t, 75.87, 76.4) * (1 - seg(t, 90.8, 91.34));
      chip(uctx, 'اللي يستحق المتابعة الأسبوع الجاي تلات حاجات', 960, 215, { ax: 0.5, ay: 0.5, o, px: 34, color: '#ffd34d', bg: 'rgba(30,18,6,.9)', border: 'rgba(255,211,77,.5)' });
    }
    // «أول» from words/s20.json — s=78.89
    if (t > 78.89 && t < 91.34) chip(uctx, 'أول قرار أمني لحكومة آيزنكوت؟', 960, 320, { ax: 0.5, ay: 0.5, o: seg(t, 78.89, 79.4) * (1 - seg(t, 90.8, 91.34)), px: 36, color: '#ffd34d', bg: 'rgba(30,18,6,.92)', border: 'rgba(255,211,77,.55)' });
    // «وهل» from words/s20.json — s=81.69
    if (t > 81.69 && t < 91.34) chip(uctx, 'وهل جولة المفاوضات الأوكرانية تفضل معلقة لحد نهاية السنة؟', 960, 435, { ax: 0.5, ay: 0.5, o: seg(t, 81.69, 82.2) * (1 - seg(t, 90.8, 91.34)), px: 34, color: '#8fd6ff', bg: 'rgba(6,18,36,.92)', border: 'rgba(100,180,255,.55)' });
    // «وهل» from words/s20.json — s=86.10
    if (t > 86.10 && t < 91.34) chip(uctx, 'وهل هرمز يتفتح مقابل التخصيب ولا التصعيد يكبر؟', 960, 550, { ax: 0.5, ay: 0.5, o: seg(t, 86.10, 86.6) * (1 - seg(t, 90.8, 91.34)), px: 34, color: '#ff8080', bg: 'rgba(30,6,6,.92)', border: 'rgba(255,100,100,.55)' });

    // شارات الملفات تحت الأسئلة
    if (t > 79.2 && t < 91.34) filePill(uctx, 'إسرائيل | تصويت الكنيست', 960, 376, seg(t, 79.2, 79.7) * (1 - seg(t, 90.8, 91.34)), '255,211,77');
    if (t > 82.0 && t < 91.34) filePill(uctx, 'أوكرانيا | المفاوضات والجبهة', 960, 491, seg(t, 82.0, 82.5) * (1 - seg(t, 90.8, 91.34)), '100,180,255');
    if (t > 86.4 && t < 91.34) filePill(uctx, 'إيران | الطيارة وهرمز', 960, 606, seg(t, 86.4, 86.9) * (1 - seg(t, 90.8, 91.34)), '255,100,100');

    knessetCard(t);

    // ============ سؤال الختام ============
    // «وتحت» from words/s20.json — s=91.34
    if (t > 91.34) {
      const o = seg(t, 91.34, 92.1) * (1 - seg(t, 98.1, 98.84));
      if (o > 0.02) {
        const c2 = uctx;
        c2.save(); c2.globalAlpha = o;
        rrect(c2, 260, 270, 1400, 420, 22); c2.fillStyle = 'rgba(10,8,14,.95)'; c2.fill();
        c2.lineWidth = 3; c2.strokeStyle = 'rgba(255,211,90,.55)'; c2.stroke();
        font(c2, 800, 34); c2.direction = 'rtl'; c2.textAlign = 'center'; c2.textBaseline = 'middle';
        c2.fillStyle = '#8fd6ff'; c2.fillText('وتحت التلاتة دول سؤال واحد:', W / 2, 365);
        // «الأسبوع» from words/s20.json — s=93.66
        const on = seg(t, 93.66, 94.3);
        c2.save(); c2.globalAlpha = o * on;
        font(c2, 900, 66); c2.fillStyle = '#fff';
        c2.fillText('الأسبوع الجاي هيكمل تنفيذ،', W / 2, 480);
        c2.fillStyle = '#ffd34d';
        c2.fillText('ولا هيرجع للتهديد؟', W / 2, 580);
        c2.restore();
        c2.restore();
      }
    }

    // الشريط السفلي (أقل من ٤٥ حرف)
    // «الأسبوع» from words/s20.json — s=0.19
    lower('l1', 'خبر', 'قراءة الأسبوع | أسبوع تنفيذ', t, 0.5, 17.71);
    // «اللي» from words/s20.json — s=17.71
    lower('l2', 'تحليل', 'الردع بقى شغال بالنار', t, 17.71, 75.87);
    // «اللي» from words/s20.json — s=75.87
    lower('l3', 'خبر', 'اللي يستحق المتابعة', t, 75.87, 98.84);

    section(t, 'قراءة الأسبوع + الختام', '');
    bug(t, 'قراءة الأسبوع | ١٠ ديسمبر ٢٠٢٦');
    attribution();
    return post;
  },
};
})();

// الحلقة ٢ — المشهد ٢٠: قراءة الأسبوع + الختام
// t=0 هو الثانية 1641.60 في التسجيل ("الأسبوع ده مش أسبوع أخبار..."). التوقيتات من words/s20.json.
(() => {
const cam = camPath([
  { t: 0,   c: [35, 30], z: 4.0, p: 0,  b: 0 },
  { t: 98,  c: [35, 30], z: 4.0, p: 0, b: 0 },
]);

window.SCENE = {
  duration: 98.84,
  camera: cam,
  draw(t) {
    const post = {};
    highlight([], 0, 0);

    // ---------- خلفية داكنة للختام ----------
    const c = uctx;
    c.save();
    const g = c.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, '#0a0a12'); g.addColorStop(0.5, '#050508'); g.addColorStop(1, '#030305');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.restore();

    // ============ كروت التلات خلاصة (تظهر وتختفي بسرعة) ============
    // خلاصة ١: اليمن أولاً — تسلسل
    if (t > 1.0 && t < 25) {
      const o = seg(t, 1.0, 2.0) * (1 - seg(t, 23, 24.5));
      const c2 = uctx;
      const x = 150, y = 180, w = 1620, h = 200;
      c2.save(); c2.globalAlpha = o;
      c2.shadowColor = 'rgba(0,0,0,.7)'; c2.shadowBlur = 40; c2.shadowOffsetY = 15;
      const g2 = c2.createLinearGradient(x, y, x, y + h);
      g2.addColorStop(0, '#2a1010'); g2.addColorStop(1, '#100505');
      rrect(c2, x, y, w, h, 18); c2.fillStyle = g2; c2.fill(); c2.shadowColor = 'transparent';
      c2.lineWidth = 2; c2.strokeStyle = 'rgba(255,100,100,.5)'; c2.stroke();
      rtext(c2, 'اليمن أولاً', x + w - 30, y + 50, 900, 48, '#ff4040');
      rtext(c2, 'تهديد ٥ ديسمبر ← ضرب الفيصلية ٦ ديسمبر / برج المملكة ليلة ٨-٩ ← رد ١٣٣ غارة على صنعاء/تعز/صعدة', x + w - 40, y + 110, 700, 30, '#ffd34d');
      rtext(c2, 'تسلسل: تهديد → تنفيذ → رد — المعادلة اتكسرت', x + w - 40, y + 150, 700, 26, '#8fd6ff');
      c2.restore();
    }

    // خلاصة ٢: إسرائيل ثانياً — تسلسل
    if (t > 26 && t < 50) {
      const o = seg(t, 26, 27) * (1 - seg(t, 48, 49.5));
      const c2 = uctx;
      const x = 150, y = 420, w = 1620, h = 200;
      c2.save(); c2.globalAlpha = o;
      c2.shadowColor = 'rgba(0,0,0,.7)'; c2.shadowBlur = 40; c2.shadowOffsetY = 15;
      const g2 = c2.createLinearGradient(x, y, x, y + h);
      g2.addColorStop(0, '#1a2a3a'); g2.addColorStop(1, '#0a101a');
      rrect(c2, x, y, w, h, 18); c2.fillStyle = g2; c2.fill(); c2.shadowColor = 'transparent';
      c2.lineWidth = 2; c2.strokeStyle = 'rgba(31,111,235,.5)'; c2.stroke();
      rtext(c2, 'إسرائيل ثانياً', x + w - 30, y + 50, 900, 48, '#1f6feb');
      rtext(c2, 'الكنيست وافق على حكومة آيزنكوت (٥٨-٥٠-١١) + سوريا (الشرع مربوط بحكومة إسرائيلية جديدة)', x + w - 40, y + 110, 700, 30, '#ffd34d');
      rtext(c2, 'إسرائيل بقت بتحدد شكل الملف الأمني في المنطقة', x + w - 40, y + 150, 700, 26, '#8fd6ff');
      c2.restore();
    }

    // خلاصة ٣: الملف الأفريقي أهدى بس أخطر
    if (t > 51 && t < 75) {
      const o = seg(t, 51, 52) * (1 - seg(t, 73, 74.5));
      const c2 = uctx;
      const x = 150, y = 660, w = 1620, h = 200;
      c2.save(); c2.globalAlpha = o;
      c2.shadowColor = 'rgba(0,0,0,.7)'; c2.shadowBlur = 40; c2.shadowOffsetY = 15;
      const g2 = c2.createLinearGradient(x, y, x, y + h);
      g2.addColorStop(0, '#1a3a2a'); g2.addColorStop(1, '#0a1a0a');
      rrect(c2, x, y, w, h, 18); c2.fillStyle = g2; c2.fill(); c2.shadowColor = 'transparent';
      c2.lineWidth = 2; c2.strokeStyle = 'rgba(61,220,132,.5)'; c2.stroke();
      rtext(c2, 'الملف الأفريقي: أهدى بس أخطر', x + w - 30, y + 50, 900, 48, '#3ddc84');
      rtext(c2, 'النيل الأزرق/تيغراي/ليبيا — ٣ حركات في نفس الشهر على حدود مصر', x + w - 40, y + 110, 700, 30, '#ffd34d');
      rtext(c2, 'مصر في النص: بفتح الذهب وبتكلم مع طرابلس وبنغازي', x + w - 40, y + 150, 700, 26, '#8fd6ff');
      c2.restore();
    }

    // ============ ٣ أسئلة للمتابعة (تظهر وتختفي بدل ما تزحم الشاشة) ============
    // سؤال ١: "أول قرار أمني لحكومة آيزنكوت؟"
    if (t > 76 && t < 88) {
      const o = seg(t, 76, 77) * (1 - seg(t, 86, 87.5));
      chip(uctx, 'أول قرار أمني لحكومة آيزنكوت؟', 960, 300, { ax: 0.5, ay: 0.5, o, px: 36, color: '#ffd34d', bg: 'rgba(30,18,6,.9)', border: 'rgba(255,211,77,.5)' });
    }
    // سؤال ٢: "هل جولة المفاوضات الأوكرانية تفضل معلقة لحد نهاية السنة؟"
    if (t > 80 && t < 92) {
      const o = seg(t, 80, 81) * (1 - seg(t, 90, 91.5));
      chip(uctx, 'هل جولة المفاوضات الأوكرانية تفضل معلقة لحد نهاية السنة؟', 960, 400, { ax: 0.5, ay: 0.5, o, px: 34, color: '#1f6feb', bg: 'rgba(6,18,36,.9)', border: 'rgba(31,111,235,.5)' });
    }
    // سؤال ٣: "هل هرمز يتفتح مقابل التخصيب، ولا التصعيد هيكبر؟"
    if (t > 84 && t < 96) {
      const o = seg(t, 84, 85) * (1 - seg(t, 94, 95.5));
      chip(uctx, 'هل هرمز يتفتح مقابل التخصيب، ولا التصعيد هيكبر؟', 960, 500, { ax: 0.5, ay: 0.5, o, px: 34, color: '#ff4040', bg: 'rgba(30,6,6,.9)', border: 'rgba(255,100,100,.5)' });
    }

    // ============ سؤال الختام الكبير ============
    // "الأسبوع الجاي هيكمل تنفيذ، ولا هيرجع للتهديد؟"
    if (t > 93.7 && t < 98.8) {
      const o = seg(t, 93.7, 94.5) * (1 - seg(t, 98, 98.8));
      if (o > 0.05) {
        const c2 = uctx;
        c2.save(); c2.globalAlpha = o;
        c2.shadowColor = 'rgba(0,0,0,.8)'; c2.shadowBlur = 60; c2.shadowOffsetY = 20;
        const g2 = c2.createLinearGradient(0, 0, W, H);
        g2.addColorStop(0, '#1a0a0a'); g2.addColorStop(1, '#0a0303');
        c2.fillStyle = g2; c2.fillRect(0, 0, W, H);
        c2.shadowColor = 'transparent';
        c2.lineWidth = 3; c2.strokeStyle = 'rgba(255,211,90,.3)'; c2.strokeRect(100, 100, W - 200, H - 200);
        font(c2, 900, 68); c2.direction = 'rtl'; c2.textAlign = 'center'; c2.textBaseline = 'middle';
        c2.fillStyle = '#fff'; c2.fillText('الأسبوع الجاي هيكمل تنفيذ،', W / 2, H * 0.4);
        c2.fillStyle = '#ffd34d'; c2.fillText('ولا هيرجع للتهديد؟', W / 2, H * 0.55);
        c2.restore();
      }
    }

    // ============ كارت الكنيست الأخير (نفس نص knesset-note.md) ============
    // يظهر في الافتتاحية (s01) + البند ١٣ (s14) + الختام (s20)
    if (t > 5 && t < 98) {
      const o = seg(t, 5, 6) * (1 - seg(t, 96, 97.5));
      if (o > 0.05) {
        const c2 = uctx;
        const x = 150, y = 880, w = 1620, h = 120;
        c2.save(); c2.globalAlpha = o;
        c2.shadowColor = 'rgba(0,0,0,.7)'; c2.shadowBlur = 40; c2.shadowOffsetY = 15;
        const g2 = c2.createLinearGradient(x, y, x, y + h);
        g2.addColorStop(0, '#1a3a5c'); g2.addColorStop(1, '#0d2840');
        rrect(c2, x, y, w, h, 18); c2.fillStyle = g2; c2.fill(); c2.shadowColor = 'transparent';
        c2.lineWidth = 3; c2.strokeStyle = '#1f6feb'; c2.stroke();
        font(c2, 900, 42); c2.direction = 'rtl'; c2.textAlign = 'center'; c2.textBaseline = 'middle';
        c2.fillStyle = '#fff'; c2.fillText('تحديث بعد التسجيل:', x + w / 2, y + h * 0.3);
        c2.fillStyle = '#ffd34d'; c2.fillText('الكنيست وافق على حكومة آيزنكوت يوم ١٠ ديسمبر — ٥٨ مع، ٥٠ ضد، ١١ امتناع', x + w / 2, y + h * 0.7);
        c2.restore();
      }
    }

    // ============ bug ثابت ============
    bug(t, 'قراءة الأسبوع | ١٠ ديسمبر ٢٠٢٦');

    // ============ شريط الخبر ============
    lower('l1', 'خبر', 'قراءة الأسبوع | خلاصة الأسبوع', t, 0.5, 98.0);

    section(t, 'قراءة الأسبوع + الختام', '');
    attribution();
    return post;
  },
};
})();
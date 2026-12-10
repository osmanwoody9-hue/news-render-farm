// مشهد 14 — الخاتمة (77.8ث، توقيت Whisper). كتابة Claude: مسودة Nemotron كانت الكاميرا فاضية (camPath([])) والتوقيتات مش على الكلام
(() => {
const DAMASCUS = [36.29, 33.51], RED_SEA = [38.6, 20.2], TEHRAN = [51.39, 35.69], SANAA = [44.21, 15.35], RIYADH = [46.68, 24.71];
const HORMUZ = [56.45, 26.57], KYIV = [30.52, 50.45], ABU_DHABI = [54.37, 24.45], CAIRO = [31.24, 30.04], SUEZ = [32.55, 29.97];
const TRIPOLI = [13.19, 32.89], BENGHAZI = [20.06, 32.11], SOUTH = [31.0, 22.0];
const P_ = {};
const cam = camPath([
  { t: 0,    c: [32, 38], z: 3.4, p: 0, b: 0 },
  { t: 2.6,  c: [38, 28], z: 4.0, p: 0, b: 0, ease: E.inOut },
  { t: 8.6,  c: [42, 28], z: 4.0, p: 0, b: 0, ease: E.lin },
  { t: 14.0, c: [40, 32], z: 3.45, p: 0, b: 0, ease: E.inOut },
  { t: 31.4, c: [40.5, 32], z: 3.45, p: 0, b: 0, ease: E.lin },
  { t: 33.4, c: [40, 21], z: 4.5, p: 0, b: 0, ease: E.inOut },
  { t: 40.4, c: [38, 21], z: 4.5, p: 0, b: 0, ease: E.lin },
  { t: 42.0, c: [31, 21], z: 5.0, p: 0, b: 0, ease: E.inOut },
  { t: 49.4, c: [31, 21.3], z: 5.0, p: 0, b: 0, ease: E.lin },
  { t: 51.4, c: [26, 27.5], z: 4.9, p: 0, b: 0, ease: E.inOut },
  { t: 64.8, c: [26.5, 27.5], z: 4.9, p: 0, b: 0, ease: E.lin },
  { t: 67.0, c: [40, 30], z: 4.0, p: 0, b: 0, ease: E.inOut },
  { t: 77.8, c: [38, 29], z: 3.7, p: 0, b: 0, ease: E.lin },
]);
function dim(a) { if (a <= 0) return; uctx.save(); uctx.globalAlpha = 0.55 * a; uctx.fillStyle = '#05080f'; uctx.fillRect(0, 0, 1920, 1080); uctx.restore(); }
const C = (s, x, y, t, tin, tout, col, sc = 0.9) => { if (t > tin && t < tout + 0.6) chip(uctx, s, x, y, { o: seg(t, tin, tin + 0.4) * (1 - seg(t, tout, tout + 0.6)), s: sc * lerp(0.9, 1, E.outBack(seg(t, tin, tin + 0.5))), color: col, border: col }); };
window.SCENE = {
  duration: 77.8,
  async init() { P_.l = await loadPortrait('لانا-نسيبة'); },
  camera: cam,
  draw(t) {
    const post = {};
    // highlight واحدة بس في الكادر (آخر نداء بيكسب) — بنختار حسب الوقت
    if (t < 40.6) { const k = seg(t, 9.3, 10.2); highlight(['Iran'], 0.16 * k, 0.85 * k, '#ff4d4d'); }
    else if (t < 50.0) { const k = seg(t, 40.6, 41.4); highlight(['Sudan'], 0.14 * k, 0.8 * k, '#ffaa44'); }
    else if (t < 65.6) { const k = seg(t, 50.0, 50.8); highlight(['Egypt'], 0.12 * k, 0.8 * k, '#ffd93d'); }
    else { const k = seg(t, 65.6, 66.4) * (1 - seg(t, 76.8, 77.8)); highlight(['Iran', 'Egypt'], 0.14 * k, 0.85 * k, '#ff6b4d'); }
    // ---------- السؤال ----------
    if (t > 2.6 && t < 9.4) pulse(DAMASCUS, t, { r: 24, color: '#ffd93d', alpha: seg(t, 2.6, 3.2) * (1 - seg(t, 8.8, 9.4)), rings: 2 });
    label('dam', DAMASCUS, 'طيارة في دمشق', t, 2.8, 8.8, { dy: -36, color: '#ffd93d' });
    label('red', RED_SEA, 'حرب في البحر الأحمر', t, 4.4, 8.8, { dy: 0, dot: false, color: '#ff8a8a' });
    C('في نفس الأسبوع؟', 960, 280, t, 5.6, 8.8, '#fff', 1.05);

    // ---------- حرب واحدة ----------
    const kI = seg(t, 9.3, 10.2) * (1 - seg(t, 49.0, 50.0));
    C('حرب واحدة كبيرة: أمريكا وإيران — من ٩ لـ ١٠ شهور', 960, 280, t, 9.4, 13.8, '#ffaaaa', 1.0);
    label('tehran', TEHRAN, 'إيران', t, 12.6, 31.2, { dy: -36, color: '#ff8a8a' });

    // ---------- الملفات بتتحرك في الفراغ ----------
    C('وكل الملفات التانية بتتحرك في الفراغ اللي الحرب عملته', 960, 260, t, 14.2, 18.4, '#fff', 0.85);
    if (t > 18.6 && t < 31.8) arc(TEHRAN, SANAA, E.inOut(seg(t, 18.6, 19.9)), { color: '#ff3333', width: 3, dash: [10, 8], lift: 0.2, alpha: 1 - seg(t, 31.2, 31.8), head: true });
    label('yemen', SANAA, 'من إيد غيرها في اليمن', t, 19.6, 24.2, { dy: -36, color: '#ff8a8a' });
    if (t > 20.4 && t < 31.8) arc(RIYADH, SANAA, E.inOut(seg(t, 20.4, 21.6)), { color: '#3ddc84', width: 3, lift: 0.14, alpha: 1 - seg(t, 31.2, 31.8), head: true });
    label('ksa', RIYADH, 'السعودية بترد', t, 20.6, 24.2, { dy: -36, color: '#3ddc84' });
    if (t > 21.8 && t < 31.8) pulse(HORMUZ, t, { r: 22, color: '#ffaa44', alpha: seg(t, 21.8, 22.4) * (1 - seg(t, 31.2, 31.8)), rings: 2 });
    label('hormuz', HORMUZ, 'أمريكا بتشد على هرمز', t, 22.0, 28.8, { dy: 34, color: '#ffcc88' });
    label('kyiv', KYIV, 'أوروبا ← أوكرانيا وموعد من روسيا', t, 24.0, 31.2, { dy: -36, color: '#9cc2ff' });
    label('uae0', ABU_DHABI, 'الخليج بيحسب حساب تاني', t, 29.1, 31.2, { dy: -36, color: '#ffd93d' });

    // ---------- الإمارات والرباعية والسودان ----------
    label('uae', ABU_DHABI, 'الإمارات', t, 31.9, 40.4, { dy: -36, color: '#ffd93d' });
    C('سابت الرباعية في السودان', 470, 300, t, 32.3, 40.2, '#ffd93d');
    C('بيانها: «السبب غياب الإجماع»', 470, 386, t, 34.3, 40.2, '#fff', 0.82);
    C('الجارديان ربطت القرار بترشيح لانا نسيبة للأمين العام', 560, 472, t, 35.8, 40.2, '#cfd6e4', 0.72);
    portrait('lana', { x: 1380, y: 730, t, tin: 37.8, tout: 40.2, name: 'لانا نسيبة', role: 'مرشحة لمنصب الأمين العام', img: P_.l, acc: '#ffd93d' });
    if (t > 41.8 && t < 50) { // حدود مصر الجنوبية (خط ٢٢)
      const a = P([24.9, 22.0]), b = P([36.9, 22.0]), k = E.inOut(seg(t, 41.8, 43.2));
      ctx.save(); ctx.globalAlpha = 1 - seg(t, 49.2, 50); ctx.strokeStyle = '#ff3333'; ctx.lineWidth = 6; ctx.shadowColor = '#ff3333'; ctx.shadowBlur = 16;
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(lerp(a[0], b[0], k), lerp(a[1], b[1], k)); ctx.stroke(); ctx.restore();
    }
    label('border', [30.9, 22.0], 'حدودنا الجنوبية', t, 42.2, 49.2, { dy: -40, color: '#ff8a8a' });
    [['دهب', 46.0, [27.0, 22.0]], ['سلاح', 46.6, [31.0, 22.0]], ['ناس', 47.2, [35.0, 22.0]]].forEach(([s, tin, ll]) => { if (t > tin && t < 49.8) { const [x, y] = P(SOUTH), dx = (ll[0] - 31) * 55; chip(uctx, s, x + dx, y + 70, { o: seg(t, tin, tin + 0.3) * (1 - seg(t, 49.2, 49.8)), s: lerp(1.3, 1, E.out(seg(t, tin, tin + 0.4))), color: '#ffd93d', border: '#ffd93d' }); } });
    C('مصر مش بتتفرج من بعيد', 960, 290, t, 48.2, 49.8, '#fff', 1.05);

    // ---------- التلات جبهات ----------
    label('suez', SUEZ, 'البحر الأحمر: قناة السويس', t, 50.6, 64.6, { dy: -36, color: '#00bfff' });
    label('south', SOUTH, 'الجنوب: السودان', t, 52.4, 64.6, { dy: 34, color: '#ffaa44' });
    label('west', [24.5, 29.0], 'الغرب: ليبيا', t, 54.1, 64.6, { dy: 0, dot: false, color: '#3ddc84' });
    if (t > 55.9) pulse(CAIRO, t, { r: 26, color: '#ffd93d', alpha: seg(t, 55.9, 56.5) * (1 - seg(t, 64.4, 65)), rings: 2 });
    [[SUEZ, 56.4], [SOUTH, 56.6], [[25.5, 29.6], 56.8]].forEach(([ll, tin]) => { if (t > tin && t < 65) arc(CAIRO, ll, E.inOut(seg(t, tin, tin + 0.8)), { color: '#ffd93d', width: 3, lift: 0.1, alpha: 1 - seg(t, 64.4, 65), head: true }); });
    C('الجنوب: حملة وترخيص', 470, 620, t, 57.8, 64.6, '#ffaa44', 0.85);
    C('الغرب: كلام مع طرابلس وبنغازي مع بعض', 520, 706, t, 59.6, 64.6, '#3ddc84', 0.85);
    C('الشرق: تهدئة مع إيران والسعودية', 500, 792, t, 62.6, 64.6, '#00bfff', 0.85);
    if (t > 60.2 && t < 65) arc(TRIPOLI, BENGHAZI, E.inOut(seg(t, 61.0, 62.0)), { color: '#3ddc84', width: 3, dash: [8, 6], lift: 0.12, alpha: 1 - seg(t, 64.4, 65), head: false });
    label('tri', TRIPOLI, 'طرابلس', t, 61.0, 64.6, { dy: -36, color: '#3ddc84' });
    label('ben', BENGHAZI, 'بنغازي', t, 61.4, 64.6, { dy: -36, color: '#3ddc84' });

    // ---------- الخلاصة ----------
    if (t > 65.2) {
      const k = seg(t, 65.6, 66.4) * (1 - seg(t, 70.6, 71.4));
      if (t < 71.4) arc(TEHRAN, CAIRO, E.inOut(seg(t, 67.8, 69.0)), { color: '#ff3333', width: 6, lift: 0.18, alpha: 1 - seg(t, 70.6, 71.4), head: true });
    }
    C('مش خيوط في الهوا', 960, 270, t, 66.0, 68.2, '#cfd6e4', 0.9);
    C('حرب واحدة.. وحدود مصر التلاتة', 960, 270, t, 68.5, 70.8, '#fff', 1.1);

    // ---------- الختام ----------
    dim(seg(t, 70.9, 71.6));
    C('ده أول أسبوع بس', 960, 330, t, 71.6, 77.3, '#ffd93d', 1.1);
    C('عايز ملف أعمق؟ قولي نبدأ بأنهي واحد', 960, 450, t, 72.4, 77.3, '#fff', 0.95);
    C('أنا مصطفى.. ونتقابل في الحلقة الجاية', 960, 570, t, 75.0, 77.3, '#9cc2ff', 0.95);

    lower('l1', 'تحليل', 'طيارة في دمشق وحرب في البحر الأحمر.. في نفس الأسبوع ليه؟', t, 0.5, 13.8);
    lower('l2', 'تحليل', 'كل الملفات بتتحرك في الفراغ اللي حرب أمريكا وإيران عملته', t, 14.0, 31.6);
    lower('l3', 'خبر', 'الإمارات تنسحب من الرباعية في السودان', t, 31.8, 40.3);
    lower('l4', 'تحليل', 'السودان وقع على حدودنا: دهب وسلاح وناس', t, 40.5, 49.6);
    lower('l5', 'تحليل', 'القاهرة بتتحرك على التلات جبهات في نفس الشهر', t, 49.8, 65.0);
    lower('l6', 'تحليل', 'حرب واحدة.. وحدود مصر التلاتة', t, 65.2, 70.7);
    section(t, 'الصورة الكاملة', '');
    bug(t, 'الأسبوع على الخريطة | ٥ ديسمبر ٢٠٢٦');
    attribution();
    return post;
  },
};
})();

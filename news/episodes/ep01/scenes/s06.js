// الحلقة ١ — المشهد ٦: ليبيا | بنغازي
// t=0 هو الثانية 310.4 في التسجيل ("ونغرب على ليبيا"). التوقيتات من تفريغ كلمة بكلمة.
(() => {
const BENGHAZI = [20.06, 32.11], BASE_C = [20.050, 32.115]; // نفس library/places.json
const SHIP_A = [20.0455, 32.1198], SHIP_B = [20.0522, 32.1138];
const USV_FROM = [19.995, 32.152];
const ALBANIA = [19.45, 40.47], ROME = [12.50, 41.90], ODESA = [30.73, 46.48], CAIRO = [31.24, 30.04];
const S = 6.0; // لحظة الضربة ("ضربت")
const portraits = {};

const cam = camPath([
  { t: 0, c: [24, 38], z: 3.3, p: 0, b: 0 },
  { t: 3.4, c: [20.10, 32.30], z: 8.6, p: 25, b: -8, ease: E.inOut },
  { t: 4.9, c: [20.040, 32.1255], z: 12.75, p: 42, b: -16, ease: E.out },
  { t: 6.0, c: [20.0445, 32.1205], z: 13.05, p: 45, b: -18, ease: E.inOut },
  { t: 11.3, c: [20.046, 32.1195], z: 13.2, p: 47, b: -20, ease: E.lin },
  { t: 12.7, c: [19.95, 32.45], z: 8.4, p: 30, b: -6, ease: E.in },
  { t: 14.4, c: [17.0, 37.3], z: 5.05, p: 18, b: 0, ease: E.out },
  { t: 26.6, c: [16.6, 37.6], z: 5.2, p: 20, b: 0, ease: E.lin },
  { t: 29.0, c: [25.5, 37.2], z: 4.25, p: 12, b: 0, ease: E.inOut },
  { t: 33.0, c: [25.6, 30.8], z: 5.0, p: 25, b: 0, ease: E.inOut },
  { t: 35.2, c: [26.6, 30.6], z: 5.25, p: 28, b: 0, ease: E.lin },
]);

function screenOf(ll) { return P(ll); }

window.SCENE = {
  duration: 35.2,
  async init() {
    portraits.zel = await loadPortrait('زيلينسكي');
    portraits.sad = await loadPortrait('صدام-حفتر');
  },
  camera: cam,
  draw(t) {
    const post = {};
    // ---------- تمييز الدول ----------
    if (t < 4) highlight(['Libya'], 0.16 * seg(t, 0.5, 1.2) * (1 - seg(t, 3, 4)), 0.95 * seg(t, 0.5, 1.2) * (1 - seg(t, 3, 4)));
    else if (t > 14.6 && t < 19.8) highlight(['Albania'], 0.22 * seg(t, 14.8, 15.4) * (1 - seg(t, 19.3, 19.8)), seg(t, 14.8, 15.4) * (1 - seg(t, 19.3, 19.8)), '#b8c0cc');
    else if (t > 29.2) highlight(['Egypt'], 0.3 * seg(t, 29.4, 30.2), 1 * seg(t, 29.4, 30.2), '#ffc400');
    else highlight([], 0, 0);

    // ---------- البحر والسفن والضربة ----------
    const shipsOn = t > 3.6 && t < 12.6;
    if (shipsOn) {
      const o = seg(t, 3.6, 4.2) * (1 - seg(t, 11.6, 12.4));
      const [ax, ay] = screenOf(SHIP_A), [bx, by] = screenOf(SHIP_B);
      const L = 92;
      const dmg = seg(t, S, S + 1.2);
      ship(bx, by, L * .9, -0.55, { alpha: o });
      ship(ax, ay, L, -0.35, { alpha: o, dmg, glow: t < S ? 'rgba(255,60,60,.9)' : null });
      // شارة "سفن روسية"
      label('ruships', SHIP_B, 'سفن روسية', t, 4.2, 11.4, { dy: 95, dot: false });
      // المسيّرة البحرية بتقرب ومعاها أثر أبيض
      if (t < S) {
        const k = E.inOut(seg(t, 3.9, S));
        const path = [];
        for (let i = 0; i <= 24; i++) { const f = Math.max(0, k - 0.32) + (Math.min(k, 0.32) * i / 24); path.push(screenOf([lerp(USV_FROM[0], SHIP_A[0], f), lerp(USV_FROM[1], SHIP_A[1], f)])); }
        const pos = path[path.length - 1], prev = path[path.length - 2];
        wake(path, o);
        usv(pos[0], pos[1], 46, Math.atan2(pos[1] - prev[1], pos[0] - prev[0]), o);
        if (t > 4.2) label('usvlbl', [lerp(USV_FROM[0], SHIP_A[0], k), lerp(USV_FROM[1], SHIP_A[1], k)], 'مسيّرة بحرية', t, 4.3, S - 0.5, { dy: 60, dot: false, color: '#ffb3b3' });
        reticle(ax, ay, 48, t, E.out(seg(t, 4.6, S - 0.2)));
      }
      // الانفجار والنار والدخان
      explosion(ax, ay, t - S, 1, 7);
      if (t > S + 0.4) fire(ax, ay, t, 1.2, o * seg(t, S + 0.4, S + 1));
    }
    // دايرة حمرا على القاعدة (بتفضل ثابتة)
    if (t > 3.4 && t < 12.6) pulse(BASE_C, t, { r: 60, alpha: seg(t, 3.4, 4) * (1 - seg(t, 11.6, 12.4)) });
    label('base', BASE_C, 'قاعدة بنغازي البحرية', t, 7.4, 11.4, { dy: -88 });
    // بعد ما نبعد: نقطة بنغازي الحمرا باقية
    if (t > 11.8) pulse(BENGHAZI, t, { r: 16, alpha: seg(t, 11.8, 12.6), rings: 2 });
    label('bng', BENGHAZI, 'بنغازي', t, 12.8, 34, { dy: -34 });

    // مؤثرات الضربة على الصورة كلها
    if (t >= S && t < S + 1 / 30) post.flash = 1;
    else if (t >= S && t < S + 0.25) post.flash = 0.6 * (1 - seg(t, S, S + 0.25));
    if (t >= S && t < S + 0.55) { const a = 16 * (1 - seg(t, S, S + 0.55)); post.shake = [noise1(t * 40, 3) * a, noise1(t * 40, 9) * a]; }
    post.gray = 0.85 * seg(t, S + 0.1, S + 0.6) * (1 - seg(t, S + 1.8, S + 2.8));

    // ختم التاريخ
    stamp('date', 470, 330, '٢٢ نوفمبر', t, 2.6, 8.6, -7);

    // ---------- زيلينسكي ----------
    portrait('zel', { x: 1560, y: 560, t, tin: 9.4, tout: 14.2, name: 'زيلينسكي', role: 'رئيس أوكرانيا', tag: 'أعلن مسؤوليته', img: portraits.zel, acc: '#ffd500' });

    // ---------- رواية الجيش الليبي: سهم متقطع من ألبانيا ----------
    if (t > 12.6 && t < 34) label('expert', BENGHAZI, 'تحقيق أولي مع خبراء روس', t, 13.0, 15.6, { dy: -100, dot: false, color: '#ffd9a8' });
    label('alb', ALBANIA, 'ألبانيا', t, 15.0, 26.6, { dy: -30 });
    const claim = arc(ALBANIA, BENGHAZI, E.inOut(seg(t, 15.5, 17.6)), { color: '#c9ced6', width: 4, dash: [14, 12], lift: 0.22, alpha: 1 - seg(t, 26.4, 27.2), glow: 8 });
    if (claim && t > 16.4) chip(uctx, 'ادعاء', claim.mid[0] + 70, claim.mid[1], { o: seg(t, 16.4, 16.8) * (1 - seg(t, 26.4, 27.2)), color: '#e6e9ee' });
    if (t > 18.6) { const [x, y] = screenOf(ALBANIA); stamp('albno', x + 210, y + 40, 'ألبانيا نفت', t, 18.9, 26.4, 6); }

    // ---------- صدام حفتر في روما ----------
    label('rome', ROME, 'روما', t, 19.8, 26.6, { dy: -30 });
    arc(BENGHAZI, ROME, E.inOut(seg(t, 20.0, 21.5)), { color: '#3ddc84', width: 5, lift: 0.2, alpha: 1 - seg(t, 26.4, 27.2) });
    if (t > 19.8 && t < 27.2) {
      const [rx, ry] = screenOf(ROME);
      const tag = t < 24.5 ? '' : 'ضمانات دولية';
      portrait('sad', { x: 330, y: 560, t, tin: 20.0, tout: 26.6, name: 'صدام حفتر', role: 'زار روما', tag, img: portraits.sad, acc: '#3ddc84', anchor: [rx, ry] });
      if (t > 22.1) {
        chip(uctx, 'توحيد السلطة التنفيذية والجيش', 330, 680, { ay: 0, border: '#3ddc84', o: seg(t, 22.1, 22.5) * (1 - seg(t, 26.4, 26.9)), s: lerp(.85, 1, E.outBack(seg(t, 22.1, 22.6))) });
      }
    }

    // ---------- تحليل: حرب أوكرانيا وصلت لشاطئ ليبيا ----------
    label('odesa', ODESA, 'أوكرانيا', t, 27.0, 35.2, { dy: -30, color: '#ffd500' });
    arc(ODESA, BENGHAZI, E.inOut(seg(t, 27.3, 29.1)), { color: '#ff4040', width: 5, lift: 0.16, dash: [2, 0] });
    if (t > 29.0) pulse(BENGHAZI, t, { r: 22, color: '#ff4040', alpha: seg(t, 29, 29.4) });
    // حدودنا الغربية
    drawBorder(borderBetween('Egypt', 'Libya'), E.inOut(seg(t, 29.5, 30.8)), { color: '#ffe066', width: 7, dash: [20, 10], offset: -t * 40 });
    label('wborder', [25.0, 27.0], 'حدودنا الغربية', t, 29.9, 35.2, { dy: -10, dot: false, color: '#ffd34d' });
    if (t > 31.0) label('remember', BENGHAZI, 'خليك فاكر النقطة دي', t, 31.1, 35.2, { dy: 64, dot: false, color: '#ffd34d' });
    label('egypt', CAIRO, 'مصر', t, 32.7, 35.2, { dy: -30 });

    // ---------- شريط الخبر/التحليل والعناوين ----------
    lower('l1', 'خبر', '٢٢ نوفمبر | بنغازي', t, 3.0, 11.2);
    lower('l2', 'خبر', 'ادعاء الجيش الليبي | ألبانيا نفت', t, 11.8, 19.5);
    lower('l3', 'خبر', 'صدام حفتر في روما: «ضمانات دولية»', t, 19.9, 26.6);
    lower('l4', 'تحليل', 'حرب أوكرانيا وصلت لشاطئ ليبيا.. جنب حدودنا الغربية', t, 27.1, 40);
    section(t, 'ليبيا | بنغازي', '');
    bug(t, 'الأسبوع على الخريطة | ٥ ديسمبر ٢٠٢٦');
    attribution();
    return post;
  },
};
})();

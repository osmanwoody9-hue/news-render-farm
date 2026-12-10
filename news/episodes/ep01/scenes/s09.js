(() => {
const DAMASCUS = [36.29, 33.51];
const GOLAN = [35.75, 33.0];
const JERUSALEM = [35.22, 31.78];
const CAIRO = [31.24, 30.04];
const WASHINGTON = [-77.04, 38.9];
const HORMUZ = [56.45, 26.57];
const EISENKOT_LOC = [35.2, 31.8];
const NETANYAHU_LOC = JERUSALEM;

const portraits = {};

const cam = camPath([
  { t: 0,   c: [34, 33],     z: 3.5, p: 0,  b: 0 },
  { t: 3.0, c: DAMASCUS,     z: 8.5, p: 20, b: 0, ease: E.inOut },
  { t: 11.0, c: DAMASCUS,    z: 9.0, p: 25, b: 0, ease: E.lin },
  { t: 15.0, c: [35.5, 32.5], z: 8.5, p: 20, b: 0, ease: E.inOut },
  { t: 22.0, c: JERUSALEM,   z: 9.0, p: 25, b: 0, ease: E.lin },
  { t: 30.0, c: JERUSALEM,   z: 4.0, p: 10, b: 0, ease: E.in },
  { t: 35.0, c: WASHINGTON,  z: 3.5, p: 0,  b: 0, ease: E.inOut },
  { t: 55.0, c: WASHINGTON,  z: 3.5, p: 0,  b: 0, ease: E.lin },
  { t: 67.0, c: [33.5, 31.5], z: 5.5, p: 15, b: 0, ease: E.inOut },
  { t: 72.0, c: [33.5, 31.5], z: 5.5, p: 15, b: 0, ease: E.lin },
  { t: 78.0, c: DAMASCUS,    z: 6.5, p: 20, b: 0, ease: E.inOut },
  { t: 88.6, c: DAMASCUS,    z: 6.5, p: 20, b: 0, ease: E.lin },
]);

window.SCENE = {
  duration: 88.6,
  async init() {
    portraits.sharaa = await loadPortrait('أحمد-الشرع');
    portraits.trump = await loadPortrait('ترامب');
    portraits.eisenkot = await loadPortrait('آيزنكوت');
    portraits.netanyahu = await loadPortrait('نتنياهو');
  },
  camera: cam,
  draw(t) {
    const post = {};
    const dam = P(DAMASCUS), gol = P(GOLAN), jer = P(JERUSALEM), cai = P(CAIRO), was = P(WASHINGTON), hor = P(HORMUZ), eis = P(EISENKOT_LOC);

    // ---------- Highlights ----------
    if (t < 15.0) {
      const k = seg(t, 0.5, 1.5) * (1 - seg(t, 14.0, 15.0));
      highlight(['Syria'], 0.12 * k, 0.8 * k);
    } else if (t < 41.0) {
      const k = seg(t, 15.0, 16.0) * (1 - seg(t, 40.0, 41.0));
      highlight(['Israel'], 0.12 * k, 0.8 * k, '#b8c0cc');
    } else if (t < 67.0) {
      highlight([], 0, 0);
    } else {
      const k = seg(t, 67.0, 68.0) * (1 - seg(t, 87.0, 88.6));
      highlight(['Egypt', 'Syria'], 0.1 * k, 0.7 * k, '#ffd34d');
    }

    // ---------- Section 1: Damascus & Sharaa ----------
    const sharaaOn = t > 0.5 && t < 15.0;
    if (sharaaOn) {
      const o = seg(t, 0.5, 1.2) * (1 - seg(t, 14.0, 15.0));
      portrait('sharaa', { x: 1560, y: 560, t, tin: 0.5, tout: 15.0, name: 'أحمد الشرع', role: 'الرئيس السوري', tag: 'منتدى الدوحة', img: portraits.sharaa, acc: '#ffd500', anchor: dam });
      label('dam', DAMASCUS, 'دمشق', t, 3.0, 88.6, { dy: -30 });
      label('gol', GOLAN, 'الجولان', t, 9.0, 30.0, { dy: -30, color: '#ffd9a8' });
      // 1974 line
      const b1974 = borderBetween('Syria', 'Israel');
      drawBorder(b1974, E.inOut(seg(t, 9.0, 11.0)), { color: '#c9ced6', width: 3, dash: [10, 8], alpha: 1 - seg(t, 14.0, 15.0) });
      // FIX 2026-12-08 (D3): drawBorder() returns nothing, so the old `line1974.mid` chip never
      // drew at all. Chip sits on the border's 3/4 point - the true midpoint collides with the
      // 'الجولان' label (border midpoint [35.87, 33.08] is ~150px from the Golan point on screen).
      if (t > 10.0) { const bp = P(b1974[0][Math.floor(b1974[0].length * 0.75)]); chip(uctx, 'خط ١٩٧٤', bp[0], bp[1] - 20, { o: seg(t, 10.0, 10.5) * (1 - seg(t, 14.0, 15.0)), color: '#c9ced6', s: 0.8 }); }
    }

    // ---------- Section 1 cont: Israel transition - dashed circle on Jerusalem + dashed arrow to Damascus ----------
    if (t > 11.5 && t < 30.0) {
      const o = seg(t, 11.5, 12.5) * (1 - seg(t, 29.0, 30.0));
      label('jer', JERUSALEM, 'القدس', t, 11.5, 30.0, { dy: -30 });
      // Dashed circle on Jerusalem
      pulse(JERUSALEM, t, { r: 40, color: '#c9ced6', alpha: 0.6 * o, rings: 1, dash: [8, 6] });
      // Dashed arrow Jerusalem -> Damascus: "الاتفاق الأمني: مستني"
      const arr = arc(JERUSALEM, DAMASCUS, E.inOut(seg(t, 16.0, 18.0)), { color: '#c9ced6', width: 3, dash: [14, 12], lift: 0.15, alpha: o, head: false });
      if (arr && t > 17.0) chip(uctx, 'الاتفاق الأمني: مستني', arr.mid[0] + 60, arr.mid[1], { o: seg(t, 17.0, 17.5) * o, color: '#c9ced6', s: 0.85 });
      // Info card near Jerusalem
      const baseX = jer[0] - 220, baseY = jer[1] - 180;
      if (t > 18.5) chip(uctx, '٢٧ أكتوبر: انتخابات', baseX, baseY, { o: seg(t, 18.5, 19.0) * o, color: '#e6e9ee', s: 0.8, ax: 0 });
      if (t > 19.5) chip(uctx, 'نتنياهو: تصريف أعمال', baseX, baseY + 28, { o: seg(t, 19.5, 20.0) * o, color: '#ffb3b3', s: 0.8, ax: 0 });
      if (t > 20.5) chip(uctx, 'آيزنكوت: مكلّف', baseX, baseY + 56, { o: seg(t, 20.5, 21.0) * o, color: '#b8e0ff', s: 0.8, ax: 0 });
      if (t > 21.5) chip(uctx, 'المهلة: الأحد ٦ ديسمبر', baseX, baseY + 84, { o: seg(t, 21.5, 22.0) * o, color: '#ffd34d', s: 0.8, ax: 0 });
    }

    // ---------- Section 2: Trump & Eisenkot ----------
    if (t > 29.8 && t < 41.0) {
      const o = seg(t, 29.8, 30.5) * (1 - seg(t, 40.0, 41.0));
      // Trump portrait
      portrait('trump', { x: 330, y: 560, t, tin: 29.8, tout: 41.0, name: 'ترامب', role: 'رئيس الولايات المتحدة', tag: 'لا ضوء أخضر لضربة جديدة | أكسيوس ٣٠ نوفمبر', img: portraits.trump, acc: '#ff4040', anchor: was });
      // Second line
      if (t > 36.5) chip(uctx, 'ترامب وآيزنكوت: «على نفس الموجة» | AP ١ ديسمبر', 330, 680, { o: seg(t, 36.5, 37.0) * o, color: '#b8e0ff', s: 0.8, ax: 0, border: '#3ddc84' });
      // Green arrow Trump (Washington) -> Eisenkot (Jerusalem)
      const grn = arc(WASHINGTON, EISENKOT_LOC, E.inOut(seg(t, 39.4, 41.0)), { color: '#3ddc84', width: 4, lift: 0.2, alpha: o });
      if (grn && t > 39.8) chip(uctx, 'على نفس الموجة', grn.mid[0], grn.mid[1] - 20, { o: seg(t, 39.8, 40.3) * o, color: '#3ddc84', s: 0.8 });
      // Red stop sign before Netanyahu - FIX 2026-12-08 (D1): was anchored to Jerusalem,
      // which flies off-frame right during the Jerusalem->Washington flight (t 30-35), so the
      // stamp+chip clamped to the top-right corner, clipped, overlapping each other and the
      // 'سوريا' title. Now fixed on screen under the Trump card; chip left-aligned clear of the stamp.
      if (t > 34.3) {
        stamp('stop', 400, 780, '⛔', t, 34.3, 41.0, 0);
        chip(uctx, 'لا ضوء أخضر', 500, 780, { o: seg(t, 34.3, 34.8) * o, color: '#ff4040', s: 0.7, ax: 0 });
      }
    }

    // ---------- Section 3: Washington analysis ----------
    if (t > 41.0 && t < 67.0) {
      const o = seg(t, 41.0, 42.0) * (1 - seg(t, 66.0, 67.0));
      label('was', WASHINGTON, 'واشنطن', t, 41.0, 59.5, { dy: -30, color: '#ffd500' }); // FIX 2026-12-08 (D2): was tout 67, label exited frame in the Washington->Med flight t 60-67
      // Dashed gray arrow Washington -> Israel with "تحليل"
      const ana = arc(WASHINGTON, JERUSALEM, E.inOut(seg(t, 42.0, 44.0)), { color: '#c9ced6', width: 3, dash: [14, 12], lift: 0.18, alpha: o, head: true });
      if (ana && t > 43.0) chip(uctx, 'تحليل', 960, 100, { o: seg(t, 43.0, 43.5) * o, color: '#c9ced6', s: 0.8 }); // FIX 2026-12-08 (D2): was arc-mid, gone the whole t 60-67 window
      // Badge "حصار وانتظار | مش ضرب"
      if (t > 64.9) chip(uctx, 'حصار وانتظار | مش ضرب', 960, 300, { o: seg(t, 64.9, 65.4) * o, color: '#ffb3b3', s: 0.85, border: '#ff4040' }); // FIX 2026-12-08 (D2): was was+120/+60, touched the date bug's bottom edge at t=66
      // Small pulse on Hormuz
      if (t > 61.6) pulse(HORMUZ, t, { r: 18, color: '#ff4040', alpha: seg(t, 61.6, 62.6) * o, rings: 2 });
    }

    // ---------- Section 4: Cairo-Damascus flight ----------
    if (t > 67.0 && t < 77.0) {
      const o = seg(t, 67.0, 68.0) * (1 - seg(t, 76.0, 77.0));
      label('cai', CAIRO, 'القاهرة', t, 67.0, 77.0, { dy: -30 });
      label('dam2', DAMASCUS, 'دمشق', t, 67.0, 77.0, { dy: -30 });
      // Dashed flight line
      const flightK = E.inOut(seg(t, 70.4, 75.5));
      arc(CAIRO, DAMASCUS, flightK, { color: '#3ddc84', width: 3, dash: [20, 12], lift: 0.12, alpha: o, head: false });
      // Moving plane icon
      if (t > 70.4 && t < 75.5) {
        const k = seg(t, 70.4, 75.5);
        const ll = [lerp(CAIRO[0], DAMASCUS[0], k), lerp(CAIRO[1], DAMASCUS[1], k)];
        const pos = P(ll);
        chip(uctx, '✈️ إير كايرو', pos[0], pos[1] - 30, { o: seg(t, 70.4, 70.9) * (1 - seg(t, 75.0, 75.5)), color: '#3ddc84', s: 0.9, ax: 0.5, ay: 1 });
      }
      // Counter ~14 سنة
      if (t > 72.0) chip(uctx, '~١٤ سنة', (cai[0] + dam[0]) / 2, (cai[1] + dam[1]) / 2 + 60, { o: seg(t, 72.0, 72.5) * o, color: '#ffd34d', s: 1.0, ax: 0.5 }); // FIX 2026-12-08 (D4): was -60, plane chip overlapped it at ~t 73
    }

    // ---------- Section 5: Two arrows from Damascus ----------
    if (t > 77.0) {
      const o = seg(t, 77.0, 78.0) * (1 - seg(t, 87.0, 88.6));
      // Arrow to Israel (red) - "تفاوض"
      const arr1 = arc(DAMASCUS, JERUSALEM, E.inOut(seg(t, 78.5, 80.5)), { color: '#ff4040', width: 4, lift: 0.15, alpha: o, head: true });
      if (arr1 && t > 79.5) chip(uctx, 'تفاوض', arr1.mid[0], arr1.mid[1] - 20, { o: seg(t, 79.5, 80.0) * o, color: '#ff4040', s: 0.8 });
      // Arrow to Cairo (green) - "تصالح"
      const arr2 = arc(DAMASCUS, CAIRO, E.inOut(seg(t, 80.5, 82.5)), { color: '#3ddc84', width: 4, lift: 0.15, alpha: o, head: true });
      if (arr2 && t > 81.5) chip(uctx, 'تصالح', arr2.mid[0], arr2.mid[1] - 20, { o: seg(t, 81.5, 82.0) * o, color: '#3ddc84', s: 0.8 });
    }

    // ---------- Lower thirds ----------
    lower('l1', 'خبر', 'الشرع + إسرائيل: حكومة انتقالية', t, 0.5, 29.5);
    lower('l2', 'خبر', 'ترامب: «لازم تعرف مين الحكومة»', t, 29.8, 41.0);
    lower('l3', 'تحليل', 'واشنطن بتمسك الضرب لحد تشكيل الحكومة', t, 41.3, 67.0);
    lower('l4', 'خبر', '٣ ديسمبر | أول رحلة قاهرة-دمشق بعد ~١٤ سنة', t, 67.3, 77.0);
    lower('l5', 'تحليل', 'دمشق بتتفاوض وبتتصالح في نفس الوقت', t, 77.3, 88.6);

    // ---------- Titles & attribution ----------
    section(t, 'سوريا', '');
    bug(t, 'الأسبوع على الخريطة | ٥ ديسمبر ٢٠٢٦');
    attribution();
    return post;
  },
};
})();

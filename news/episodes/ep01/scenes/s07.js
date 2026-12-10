(() => {
const CAIRO = [31.24, 30.04];
const TRIPOLI = [13.19, 32.89];
const BENGHAZI = [20.06, 32.11];
const TURKEY_ANTAKYA = [36.15, 36.2];
const GAZA = [34.45, 31.5];
const MED_WIDE = [22, 33];

const S_NOV13 = 1.24;
const S_NOV13_ARROW = 3.5;
const S_HASSAN = 6.24;
const S_NOV19 = 14.34;
const S_SISI_1 = 15.72;
const S_DBEIBAH = 18.9;
const S_9AGR = 22.08;
const S_GAS = 23.22;
const S_SISI_COMMIT = 28.5;
const S_MARITIME = 39.58;
const S_VOID = 45.56;
const S_HOR_APPROVED = 47.28;
const S_DEC5 = 50.72;
const S_KOJOK = 52.92;
const S_CAIRO_TALKS = 59.44;
const S_TRIPOLI_BENGHAZI = 60.56;
const S_AFTER_ATTACK = 66.84;
const S_GUARANTEES = 68.88;
const S_EGYPT_BOTH = 70.68;
const S_EAST_WEST = 73.74;
const S_MARITIME_2 = 78.86;
const S_VOID_2 = 83.14;
const S_STAY_CLOSE = 84.22;
const S_MY_READING = 89.4;
const S_LOOK_EAST = 92.72;

const portraits = {};

const cam = camPath([
  { t: 0,   c: MED_WIDE, z: 4.2, p: 10, b: 0 },
  { t: 3.0, c: [22, 31.5], z: 5.8, p: 18, b: -5, ease: E.inOut },
  { t: 14.0, c: [20, 31.8], z: 6.2, p: 22, b: -8, ease: E.inOut },
  { t: 22.0, c: [23, 31.2], z: 5.5, p: 15, b: -3, ease: E.out },
  { t: 38.0, c: [28, 33.5], z: 5.0, p: 12, b: 0, ease: E.inOut },
  { t: 48.0, c: [30, 33.8], z: 5.5, p: 18, b: 2, ease: E.out },
  { t: 60.0, c: [24, 32.0], z: 5.8, p: 20, b: -5, ease: E.inOut },
  { t: 72.0, c: [26, 31.5], z: 5.2, p: 16, b: -2, ease: E.lin },
  { t: 84.0, c: [28, 31.8], z: 5.0, p: 14, b: 0, ease: E.inOut },
  { t: 92.7, c: [33.0, 31.5], z: 6.0, p: 22, b: 5, ease: E.out },
  { t: 95.8, c: [33.8, 31.4], z: 6.2, p: 25, b: 8, ease: E.lin },
]);

window.SCENE = {
  duration: 95.8,
  async init() {
    portraits.sisi = await loadPortrait('السيسي');
    portraits.rashad = await loadPortrait('حسن-رشاد');
    portraits.saddam = await loadPortrait('صدام-حفتر');
    portraits.dbeibah = await loadPortrait('عبد-الحميد-الدبيبة');
  },
  camera: cam,
  draw(t) {
    const post = {};

    // ---------- Highlight countries ----------
    if (t < 38) {
      const k = seg(t, 0.5, 2) * (1 - seg(t, 36, 38));
      highlight(['Libya', 'Egypt'], 0.12 * k, 0.8 * k, '#ffd34d');
    } else if (t < 60) {
      const k = seg(t, 38, 40) * (1 - seg(t, 58, 60));
      highlight(['Turkey', 'Libya', 'Egypt'], 0.1 * k, 0.7 * k, '#ff6b6b');
    } else if (t < 84) {
      const k = seg(t, 60, 62) * (1 - seg(t, 82, 84));
      highlight(['Libya', 'Egypt'], 0.12 * k, 0.8 * k, '#3ddc84');
    } else {
      highlight([], 0, 0);
    }

    // ---------- Nov 13: Benghazi -> Cairo arrow ----------
    const nov13On = t > 2.5 && t < 14.5;
    if (nov13On) {
      const kArrow = E.inOut(seg(t, S_NOV13_ARROW, 8.5));
      const alpha = seg(t, 2.5, 4) * (1 - seg(t, 13, 14.5));
      const a1 = arc(BENGHAZI, CAIRO, kArrow, { color: '#3ddc84', width: 5, lift: 0.18, alpha, head: true, dash: [14, 12] });
      if (a1 && t > 4.0) {
        chip(uctx, '١٣ نوفمبر', a1.mid[0], a1.mid[1] - 35, { o: seg(t, 4, 4.5) * (1 - seg(t, 13, 13.5)), color: '#3ddc84', border: '#3ddc84', s: 0.85 });
      }
      // Portraits at center screen
      if (t > 3.5 && t < 14.5) {
        portrait('saddam', { x: 760, y: 430, t, tin: 3.5, tout: 14.5, name: 'صدام حفتر', role: 'نائب القائد العام', tag: '١٣ نوفمبر', img: portraits.saddam, acc: '#3ddc84', anchor: P(BENGHAZI), s: 0.85 });
        portrait('rashad', { x: 1180, y: 430, t, tin: 6.5, tout: 14.5, name: 'حسن رشاد', role: 'رئيس المخابرات المصرية', tag: '١٣ نوفمبر', img: portraits.rashad, acc: '#3ddc84', anchor: P(BENGHAZI), s: 0.85 });
      }
      // Discussion points chips - appear on their words
      if (t > 7.86) chip(uctx, 'تفعيل المشروعات المشتركة', 960, 620, { ax: 0.5, ay: 0.5, o: seg(t, 7.86, 8.3) * (1 - seg(t, 13, 13.5)), color: '#fff', border: '#3ddc84', s: lerp(0.8, 1, E.outBack(seg(t, 7.86, 8.5))) });
      if (t > 10.14) chip(uctx, 'توحيد السلطة السياسية', 960, 660, { ax: 0.5, ay: 0.5, o: seg(t, 10.14, 10.6) * (1 - seg(t, 13, 13.5)), color: '#fff', border: '#3ddc84', s: lerp(0.8, 1, E.outBack(seg(t, 10.14, 10.8))) });
      if (t > 11.46) chip(uctx, 'إجراء انتخابات', 960, 700, { ax: 0.5, ay: 0.5, o: seg(t, 11.46, 11.9) * (1 - seg(t, 13, 13.5)), color: '#fff', border: '#3ddc84', s: lerp(0.8, 1, E.outBack(seg(t, 11.46, 12.2))) });
    }

    // ---------- Nov 19: Tripoli -> Cairo arrow ----------
    const nov19On = t > 14.5 && t < 45;
    if (nov19On) {
      const kArrow = E.inOut(seg(t, 16, 21));
      const alpha = seg(t, 14.5, 17) * (1 - seg(t, 43, 45));
      const a2 = arc(TRIPOLI, CAIRO, kArrow, { color: '#ffd34d', width: 5, lift: 0.18, alpha, head: true, dash: [14, 12] });
      if (a2 && t > 17) {
        chip(uctx, '١٩ نوفمبر', 960, 260, { ax: 0.5, ay: 0.5, o: seg(t, 17, 17.5) * (1 - seg(t, 43, 43.5)), color: '#ffd34d', border: '#ffd34d', s: 0.85 }); // FIX 2026-12-08 (D3): was arc-mid anchored, drifted behind Dbeibah card from ~t=25
      }
      // Portraits at center screen
      if (t > 16.5 && t < 43) {
        portrait('dbeibah', { x: 760, y: 430, t, tin: 16.5, tout: 43, name: 'عبد الحميد الدبيبة', role: 'رئيس حكومة الوحدة', tag: '١٩ نوفمبر', img: portraits.dbeibah, acc: '#ffd34d', anchor: P(TRIPOLI), s: 0.85 });
        portrait('sisi', { x: 1180, y: 430, t, tin: 16.5, tout: 43, name: 'السيسي', role: 'رئيس مصر', tag: '١٩ نوفمبر', img: portraits.sisi, acc: '#ffd34d', anchor: P(TRIPOLI), s: 0.85 });
      }
    }

    // ---------- 9 Agreement icons at bottom center ----------
    if (t > S_9AGR && t < 35) {
      const icons = ['غاز', 'تكرير', 'طاقة', 'صيد', 'تعليم', 'عمل', 'تدريب', 'مشاريع', 'اتصالات'];
      const baseX = 960 - (icons.length - 1) * 70;
      const baseY = 760;
      for (let i = 0; i < icons.length; i++) {
        const tStart = S_9AGR + i * 0.15;
        const pop = E.outBack(seg(t, tStart, tStart + 0.5));
        const o = pop * (1 - seg(t, 33, 35));
        if (o > 0.01) {
          chip(uctx, icons[i], baseX + i * 140, baseY, { ax: 0.5, ay: 0.5, o, s: pop, color: '#fff', border: '#3ddc84' });
        }
      }
    }

    // ---------- Sisi commitments ----------
    if (t > S_SISI_COMMIT && t < 38) {
      label('sisi_commit', CAIRO, 'التزام مصر بأمن ليبيا ووحدة أراضيها', t, S_SISI_COMMIT, 38, { dy: -80, dot: false, color: '#ffd34d' });
    }

    // ---------- Maritime boundary: Turkey-Libya line ----------
    const maritimeOn = t > 38 && t < 84;
    if (maritimeOn) {
      const kLine = E.inOut(seg(t, 40, 44));
      const alpha = seg(t, 38, 40) * (1 - seg(t, 82, 84));
      arc(TURKEY_ANTAKYA, [20.5, 33.5], kLine, { color: '#ff4040', width: 4, dash: [18, 12], lift: 0.15, alpha, glow: 6 });
      // "باطل عند القاهرة" stamp on middle of line
      if (t > S_VOID) {
        const [mx, my] = P([26, 34.5]);
        stamp('void', mx, my, 'باطل عند القاهرة', t, S_VOID, 68.5, -12); // FIX 2026-12-08 (D2): was tout 84, 'القاهرة' hidden behind portrait cards t 68.88-84
      }
      // HoR approved label - only before Sisi card at 70
      if (t > S_HOR_APPROVED && t < 70) {
        const [hx, hy] = P([22, 33.8]);
        // FIX 2026-12-08 (D5): was hy+40, top-right corner touched the void stamp t~60-62
        chip(uctx, 'مجلس النواب وافق', hx, hy + 75, { o: seg(t, S_HOR_APPROVED, S_HOR_APPROVED + 1) * (1 - seg(t, 68, 70)), color: '#ffb3b3', border: '#ff4040', s: 0.8 });
      }
    }

    // ---------- Dec 5: Finance ministers - green dashed lines converging ----------
    if (t > S_DEC5 && t < 62) {
      const k = E.inOut(seg(t, 52, 56));
      const alpha = seg(t, 52, 54) * (1 - seg(t, 60, 62));
      arc(BENGHAZI, CAIRO, k, { color: '#3ddc84', width: 3, dash: [8, 6], lift: 0.1, alpha });
      arc(TRIPOLI, CAIRO, k, { color: '#3ddc84', width: 3, dash: [8, 6], lift: 0.1, alpha });
      // Cairo glow
      if (t > 54 && t < 60) {
        const g = seg(t, 54, 56) * (1 - seg(t, 58, 60));
        pulse(CAIRO, t, { r: 40 * g, color: '#3ddc84', alpha: 0.5 * g, rings: 2 });
      }
    }

    // ---------- Analysis: Cairo talks to both ----------
    if (t > S_CAIRO_TALKS && t < 70) {
      label('talks', CAIRO, 'القاهرة تتكلم مع طرابلس وبنغازي', t, S_CAIRO_TALKS, 70, { dy: -100, dot: false, color: '#ffd34d' });
    }

    // ---------- After Benghazi attack: Saddam needs guarantees ----------
    if (t > S_AFTER_ATTACK && t < 78) {
      const [bx, by] = P(BENGHAZI);
      // FIX 2026-12-08 (D1): was tout 78, hidden behind Saddam card t 68.88-78
      label('attack', BENGHAZI, 'بعد هجوم بنغازي', t, S_AFTER_ATTACK, 68.5, { dy: -60, dot: false, color: '#ff6b6b' });
      if (t > S_GUARANTEES) {
        portrait('saddam', { x: 760, y: 430, t, tin: S_GUARANTEES, tout: 78, name: 'صدام حفتر', role: 'محتاج ضمانات دولية', tag: '', img: portraits.saddam, acc: '#ff6b6b', anchor: [bx, by], s: 0.85 });
      }
    }

    // ---------- Egypt with both sides (Sisi card) - replaces maritime chips ----------
    if (t > S_EGYPT_BOTH && t < 84) {
      const [cx, cy] = P(CAIRO);
      portrait('sisi', { x: 760, y: 430, t, tin: S_EGYPT_BOTH, tout: 84, name: 'السيسي', role: 'قاعدة مع الطرفين', tag: 'شرق وغرب', img: portraits.sisi, acc: '#3ddc84', anchor: [cx, cy], s: 0.85 });
    }

    // ---------- Green arcs converging on Cairo for "مصر محتاجة تفضل قريبة من الطرفين" ----------
    if (t > S_STAY_CLOSE && t < 92) {
      const k = E.inOut(seg(t, S_STAY_CLOSE, 87));
      const alpha = seg(t, S_STAY_CLOSE, 85) * (1 - seg(t, 90, 92));
      arc(BENGHAZI, CAIRO, k, { color: '#3ddc84', width: 5, lift: 0.18, alpha, head: true });
      arc(TRIPOLI, CAIRO, k, { color: '#3ddc84', width: 5, lift: 0.18, alpha, head: true });
      // Pulse on Cairo
      if (t > 85 && t < 90) {
        const g = seg(t, 85, 86) * (1 - seg(t, 88, 90));
        pulse(CAIRO, t, { r: 50 * g, color: '#3ddc84', alpha: 0.6 * g, rings: 3 });
      }
    }

    // ---------- Maritime boundary conclusion (after Sisi card) ----------
    if (t > S_MARITIME_2 && t < 92) {
      label('maritime2', [26, 34], 'الشرق وافق على اتفاق تعتبره مصر باطلاً', t, S_MARITIME_2, 92, { dy: -20, dot: false, color: '#ffb3b3' });
    }

    // ---------- My reading ----------
    if (t > S_MY_READING) {
      lower('analysis', 'تحليل', 'دي قراءتي مش إعلان رسمي', t, S_MY_READING, 95.8);
    }

    // ---------- Look east to Gaza ----------
    if (t > S_LOOK_EAST) {
      const k = seg(t, S_LOOK_EAST, 95.8);
      const [gx, gy] = P(GAZA);
      pulse(GAZA, t, { r: 20 * k, color: '#ff4040', alpha: 0.6 * k, rings: 2 });
      chip(uctx, 'غزة', gx, gy - 40, { o: k, color: '#ff4040', border: '#ff4040', s: lerp(0.8, 1.2, E.out(k)) });
    }

    // ---------- Lower thirds - short, 0.3s gaps ----------
    lower('l1', 'خبر', '١٣ نوفمبر | صدام حفتر مع حسن رشاد', t, 3.0, 13.0);
    lower('l2', 'خبر', 'بحثوا: مشروعات مشتركة، توحيد السلطة، انتخابات', t, 13.3, 14.5);
    lower('l3', 'خبر', '١٩ نوفمبر | السيسي يستقبل الدبيبة', t, 14.8, 22.0);
    lower('l4', 'خبر', '٩ اتفاقيات: غاز وتكرير وطاقة وصيد', t, 22.3, 28.0);
    lower('l5', 'خبر', 'السيسي: التزام بأمن ليبيا ووحدة أراضيها', t, 28.3, 38.0);
    lower('l6', 'خبر', 'خلاف بحري: مصر تعتبر اتفاق ٢٠١٩ باطلاً', t, 38.3, 47.0);
    lower('l7', 'خبر', 'مجلس النواب في الشرق وافق عليه', t, 47.3, 50.5);
    lower('l8', 'خبر', '٥ ديسمبر | وزيرا المالية: ضرائب وجمارك', t, 50.8, 59.5);
    lower('l9', 'خبر', 'القاهرة تتكلم مع طرابلس وبنغازي معاً', t, 59.8, 66.5);
    lower('l10', 'خبر', 'بعد هجوم بنغازي: صدام حفتر محتاج ضمانات', t, 66.8, 70.5);
    lower('l11', 'خبر', 'مصر قاعدة مع الشرق وتفتح باب للغرب', t, 70.8, 78.0);
    lower('l12', 'تحليل', 'الشرق وافق على اتفاق تعتبره مصر باطلاً', t, 78.3, 84.0);
    lower('l13', 'تحليل', 'مصر محتاجة تفضل قريبة من الطرفين', t, 84.3, 89.0);
    lower('l14', 'تحليل', 'دي قراءتي مش إعلان رسمي', t, 89.3, 92.5);
    lower('l15', 'خبر', 'من القاهرة نبص شرق، لغزة', t, 92.8, 95.8);

    // ---------- Titles & credits ----------
    section(t, 'ليبيا ومصر', '');
    bug(t, 'الأسبوع على الخريطة | ٥ ديسمبر ٢٠٢٦');
    credit(t, 'Photo: DFID - UK Department for International Development / Graham Carlow, CC BY 2.0', 16.5, 43); // FIX 2026-12-08: was 'Photo: Presidency of Egypt, CC BY 4.0' - wrong source; Sisi's credit per library/portraits/credits.txt (DFID / Graham Carlow, CC BY 2.0); duplicates the portrait _credit, deduped by the CREDS_NOW Set
    // FIX 2026-12-08: removed manual credit 'Photo: Libyan Government Media Office, CC BY 4.0' (3.5-28) - wrong source; Saddam is public domain per library/portraits/credits.txt (no attribution needed) and Rashad's credit is auto-added by portrait()
    attribution();

    return post;
  },
};
})();

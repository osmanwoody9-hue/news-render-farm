(() => {
const ADDIS = [38.75, 9.03];
const ASMARA = [38.93, 15.32];
const GIMHULO = [38.5, 14.5];
const WEST_BORDER = [35.0, 11.0];
const BLUE_NILE = [34.0, 11.5];
const HORN_CENTER = [38.5, 12.0];
const TIGRAY_CENTER = [38.5, 14.0];

const S_STRIKE = 13.16; // "97" - لحظة رقم الضحايا
const S_ARROWS = 19.42; // "الخلاف" - بداية الأسهم بين العاصمتين
const S_SUPPLY = 34.44; // "حدودها مع السودان" - خط الإمداد

const portraits = {};

const cam = camPath([
  { t: 0,   c: HORN_CENTER, z: 4.5, p: 0, b: 0 },
  { t: 3.0, c: TIGRAY_CENTER, z: 8.5, p: 15, b: -5, ease: E.inOut },
  { t: 6.0, c: GIMHULO, z: 9.5, p: 20, b: -8, ease: E.out },
  { t: 18.0, c: [38.8, 12.2], z: 7.0, p: 12, b: -3, ease: E.inOut },
  { t: 30.0, c: [36.5, 11.0], z: 6.0, p: 10, b: 0, ease: E.inOut },
  { t: 38.1, c: [36.0, 10.8], z: 5.8, p: 10, b: 0, ease: E.lin },
]);

window.SCENE = {
  duration: 38.1,
  async init() {},
  camera: cam,
  draw(t) {
    const post = {};

    // ---------- تمييز المناطق ----------
    // تيجراي/إثيوبيا في البداية
    if (t < 19) {
      const k = seg(t, 1.0, 3.0) * (1 - seg(t, 18.5, 19.5));
      highlight(['Ethiopia'], 0.12 * k, 0.8 * k, '#ffb84d');
    }
    // حدود إريتريا تلمع
    if (t > 8.0 && t < 30) {
      const k = seg(t, 8.0, 9.0) * (1 - seg(t, 29.5, 30.5));
      drawBorder(borderBetween('Ethiopia', 'Eritrea'), k, { color: '#ffcc00', width: 3, dash: [10, 8], offset: -t * 30 });
    }
    // السودان يظهر لاحقاً
    if (t > 30) {
      const k = seg(t, 30.0, 31.0);
      highlight(['Sudan'], 0.1 * k, 0.6 * k, '#ffd34d');
    } else {
      highlight([], 0, 0);
    }

    // ---------- نقطة جمهلو ودايرة الغارة ----------
    const gimOn = t > 6.0 && t < 38.1;
    if (gimOn) {
      const o = seg(t, 6.0, 7.0) * (1 - seg(t, 37.5, 38.1));
      const [gx, gy] = P(GIMHULO);
      
      // دايرة نبض حمراء لحظة الضربة، بعدين رمادي متقطع
      if (t < S_STRIKE + 0.5) {
        pulse(GIMHULO, t, { r: 40, color: '#ff3333', alpha: o * (1 - seg(t, S_STRIKE, S_STRIKE + 0.5)), rings: 1 });
      }
      // دايرة رمادية متقطعة ثابتة بعد الضربة
      if (t >= S_STRIKE) {
        const k = seg(t, S_STRIKE, S_STRIKE + 0.8);
        ctx.save();
        ctx.translate(gx, gy);
        ctx.strokeStyle = `rgba(180,180,190,${0.7 * o})`;
        ctx.lineWidth = 2;
        ctx.setLineDash([8, 6]);
        ctx.beginPath();
        ctx.arc(0, 0, 30 * (0.6 + 0.4 * k), 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
        // رقم ٩٧ فوق الدايرة
        if (t > S_STRIKE + 0.3) {
          chip(uctx, '٩٧', gx, gy - 50, { ay: 1, o: o * seg(t, S_STRIKE + 0.3, S_STRIKE + 1), color: '#b4b4c0', s: 1.1 });
        }
      }
      // شيب "رواية أطراف | مش مؤكدة"
      if (t > S_STRIKE + 1.0) {
        chip(uctx, 'رواية أطراف | مش مؤكدة', gx, gy + 45, { ay: 0, o: o * seg(t, S_STRIKE + 1.0, S_STRIKE + 1.5), color: '#9aa0aa', s: 0.75, border: '#555' });
      }
      label('gim', GIMHULO, 'جمهلو', t, 6.5, 38, { dy: -35, color: '#ffcc00' });
    }

    // ---------- وميض واهتزاز لحظة "٩٧" ----------
    if (t >= S_STRIKE && t < S_STRIKE + 1/30) post.flash = 0.4;
    if (t >= S_STRIKE && t < S_STRIKE + 0.4) {
      const a = 8 * (1 - seg(t, S_STRIKE, S_STRIKE + 0.4));
      post.shake = [noise1(t * 30, 5) * a, noise1(t * 30, 11) * a];
    }

    // ---------- أسهم متقابلة بين أديس أبابا وأسمرة ----------
    if (t > S_ARROWS && t < 32) {
      const k = seg(t, S_ARROWS, S_ARROWS + 2.0) * (1 - seg(t, 31.5, 32.5));
      // سهم من أديس لأسمرة
      const a1 = arc(ADDIS, ASMARA, E.inOut(k), { color: '#ff6b6b', width: 4, lift: 0.18, alpha: k, head: true, glow: 6 });
      // سهم من أسمرة لأديس
      const a2 = arc(ASMARA, ADDIS, E.inOut(k), { color: '#6bbfff', width: 4, lift: -0.18, alpha: k, head: true, glow: 6 });
      // برق صغير في النص
      if (a1 && a2 && t > S_ARROWS + 0.5) {
        const mx = (a1.mid[0] + a2.mid[0]) / 2;
        const my = (a1.mid[1] + a2.mid[1]) / 2;
        const flash = seg(t, S_ARROWS + 0.5, S_ARROWS + 0.7) * (1 - seg(t, S_ARROWS + 1.2, S_ARROWS + 1.5));
        if (flash > 0) {
          ctx.save();
          ctx.strokeStyle = `rgba(255,255,200,${flash})`;
          ctx.lineWidth = 2;
          ctx.beginPath();
          for (let i = 0; i < 4; i++) {
            const ang = (t * 20 + i) * 0.5;
            const x = mx + Math.cos(ang) * 30 * flash;
            const y = my + Math.sin(ang) * 15 * flash;
            if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.stroke();
          ctx.restore();
        }
      }
    }
    label('addis', ADDIS, 'أديس أبابا', t, S_ARROWS + 0.5, 32, { dy: -30, color: '#ff6b6b' });
    label('asmara', ASMARA, 'أسمرة', t, S_ARROWS + 0.5, 32, { dy: -30, color: '#6bbfff' });

    // ---------- خط الإمداد من الحدود الغربية للنيل الأزرق ----------
    if (t > S_SUPPLY) {
      const k = seg(t, S_SUPPLY, S_SUPPLY + 1.5);
      drawBorder(borderBetween('Ethiopia', 'Sudan'), E.inOut(k), { color: '#ffd34d', width: 5, dash: [20, 12], offset: -t * 50 });
      // خط من نقطة حدودية للنيل الأزرق
      const path = [P(WEST_BORDER), P(BLUE_NILE)];
      ctx.save();
      ctx.strokeStyle = `rgba(255,211,77,${0.8 * k})`;
      ctx.lineWidth = 4;
      ctx.setLineDash([20, 12]);
      ctx.lineDashOffset = -t * 50;
      ctx.beginPath();
      ctx.moveTo(path[0][0], path[0][1]);
      ctx.lineTo(path[1][0], path[1][1]);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
      // تسمية "طرق الإمداد"
      const mx = (path[0][0] + path[1][0]) / 2;
      const my = (path[0][1] + path[1][1]) / 2 - 30;
      chip(uctx, 'طرق الإمداد', mx, my, { ay: 1, o: k, color: '#ffd34d', s: 0.85, border: '#cc9900' });
      // شيب "تحليل"
      chip(uctx, 'تحليل', mx, my + 25, { ay: 0, o: k * 0.7, color: '#999', s: 0.6 });
    }

    // ---------- شرائط الخبر/التحليل ----------
    lower('l1', 'خبر', 'تيجراي على حدود إريتريا', t, 3.0, 19.0);
    lower('l2', 'خبر', '٩٧ قتيل.. رقم ما اتأكدش', t, 13.5, 25.5);
    lower('l3', 'تحليل', 'أديس أبابا ↔ أسمرة: الخلاف بيتصاعد', t, 19.8, 30.5);
    lower('l4', 'تحليل', 'الجبهات بتتلامس.. طرق الإمداد للسودان', t, 34.8, 38.1);

    // ---------- عناوين ----------
    section(t, 'إثيوبيا وإريتريا', '');
    bug(t, 'الأسبوع على الخريطة | ٥ ديسمبر ٢٠٢٦');
    attribution();
    return post;
  },
};
})();

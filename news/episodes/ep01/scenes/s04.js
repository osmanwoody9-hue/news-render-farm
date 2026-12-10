(() => {
const ABU_DHABI = [54.37, 24.45];
const KHARTOUM = [32.53, 15.5];
const CAIRO = [31.24, 30.04];
const RIYADH = [46.68, 24.71];
const WASHINGTON = [-77.04, 38.9];
const ADDIS = [38.75, 9.03];

const QUAD_CENTER = [42.0, 23.5];
const portraits = {};

const cam = camPath([
  { t: 0,   c: [35, 25],    z: 3.5, p: 0,  b: 0 },
  { t: 3.0, c: QUAD_CENTER, z: 5.0, p: 10, b: 0, ease: E.inOut },
  { t: 8.0, c: [43.5, 20],  z: 6.2, p: 18, b: -5, ease: E.out },
  { t: 15.0, c: QUAD_CENTER, z: 5.5, p: 12, b: 0, ease: E.inOut },
  { t: 22.0, c: [44, 22],   z: 6.0, p: 20, b: -8, ease: E.inOut },
  { t: 28.0, c: QUAD_CENTER, z: 5.2, p: 10, b: 0, ease: E.out },
  { t: 35.0, c: [34, 24],   z: 5.8, p: 22, b: 0, ease: E.inOut },
  { t: 42.0, c: [36, 22],   z: 5.0, p: 15, b: 0, ease: E.out },
  { t: 48.0, c: [37, 16],   z: 4.8, p: 12, b: 0, ease: E.inOut },
  { t: 51.4, c: [37.5, 13], z: 4.5, p: 10, b: 0, ease: E.lin },
]);

function screenOf(ll) { return P(ll); }

window.SCENE = {
  duration: 51.4,
  async init() {
    portraits.lana = await loadPortrait('لانا-نسيبة');
  },
  camera: cam,
  draw(t) {
    const post = {};

    // ---------- Highlight countries ----------
    if (t < 28) {
      const k = seg(t, 2, 4) * (1 - seg(t, 26, 28));
      highlight(['United Arab Emirates', 'Egypt', 'Saudi Arabia'], 0.12 * k, 0.8 * k);
      if (t > 0.5 && t < 28) highlight(['United States'], 0.12 * k, 0.8 * k);
    } else if (t > 28 && t < 48) {
      const k = seg(t, 28, 30) * (1 - seg(t, 46, 48));
      highlight(['Egypt', 'Saudi Arabia'], 0.18 * k, 0.9 * k);
      highlight(['United States'], 0.12 * k, 0.7 * k);
    } else if (t > 48) {
      highlight(['Ethiopia', 'Sudan'], 0.2 * seg(t, 48, 50), 0.9 * seg(t, 48, 50), '#ffd34d');
    } else {
      highlight([], 0, 0);
    }

    // ---------- Quadrilateral formation ----------
    const quadOn = t > 2.5 && t < 28;
    if (quadOn) {
      const o = seg(t, 2.5, 3.5) * (1 - seg(t, 26.5, 28));
      const [ax, ay] = screenOf(ABU_DHABI);
      const [kx, ky] = screenOf(KHARTOUM);
      const [cx, cy] = screenOf(CAIRO);
      const [rx, ry] = screenOf(RIYADH);
      const [wx, wy] = screenOf(WASHINGTON);

      // Positions for 4 circles in a square around quad center
      const qx = (ax + kx + cx + rx) / 4;
      const qy = (ay + ky + cy + ry) / 4;
      const size = 48 * o;
      const gap = 140;

      // UAE (top-right in square)
      const uaeX = qx + gap/2, uaeY = qy - gap/2;
      // Egypt (bottom-left)
      const egyX = qx - gap/2, egyY = qy + gap/2;
      // Saudi (top-left)
      const sauX = qx - gap/2, sauY = qy - gap/2;
      // US (bottom-right)
      const usX = qx + gap/2, usY = qy + gap/2;

      // Draw circles with flags (simplified as colored circles with labels)
      // UAE - separates after 28.14
      const uaeSeparate = E.out(seg(t, 28.14, 30));
      const uaeXnow = lerp(uaeX, uaeX + 280, uaeSeparate);
      const uaeYnow = lerp(uaeY, uaeY - 120, uaeSeparate);
      uctx.save();
      uctx.globalAlpha = o * (1 - uaeSeparate * 0.3);
      uctx.beginPath();
      uctx.arc(uaeXnow, uaeYnow, size, 0, Math.PI*2);
      uctx.fillStyle = '#00732f'; uctx.fill();
      uctx.strokeStyle = '#fff'; uctx.lineWidth = 2; uctx.stroke();
      uctx.fillStyle = '#fff'; uctx.font = 'bold 14px Cairo'; uctx.textAlign = 'center';
      uctx.fillText('الإمارات', uaeXnow, uaeYnow + 5);
      uctx.restore();

      // Egypt
      uctx.save();
      uctx.globalAlpha = o;
      const egyGrow = t > 44.8 ? 1 + 0.8 * E.out(seg(t, 44.8, 47)) : 1;
      uctx.beginPath();
      uctx.arc(egyX, egyY, size * egyGrow, 0, Math.PI*2);
      uctx.fillStyle = '#ce1126'; uctx.fill();
      uctx.strokeStyle = '#fff'; uctx.lineWidth = 2; uctx.stroke();
      uctx.fillStyle = '#fff'; uctx.font = 'bold 14px Cairo'; uctx.textAlign = 'center';
      uctx.fillText('مصر', egyX, egyY + 5);
      uctx.restore();

      // Saudi
      uctx.save();
      uctx.globalAlpha = o;
      uctx.beginPath();
      uctx.arc(sauX, sauY, size, 0, Math.PI*2);
      uctx.fillStyle = '#006c35'; uctx.fill();
      uctx.strokeStyle = '#fff'; uctx.lineWidth = 2; uctx.stroke();
      uctx.fillStyle = '#fff'; uctx.font = 'bold 14px Cairo'; uctx.textAlign = 'center';
      uctx.fillText('السعودية', sauX, sauY + 5);
      uctx.restore();

      // US
      uctx.save();
      uctx.globalAlpha = o;
      uctx.beginPath();
      uctx.arc(usX, usY, size, 0, Math.PI*2);
      uctx.fillStyle = '#002868'; uctx.fill();
      uctx.strokeStyle = '#fff'; uctx.lineWidth = 2; uctx.stroke();
      uctx.fillStyle = '#fff'; uctx.font = 'bold 12px Cairo'; uctx.textAlign = 'center';
      uctx.fillText('أمريكا', usX, usY + 5);
      uctx.restore();

      // Connecting lines between the four
      if (t < 28.14) {
        uctx.save();
        uctx.globalAlpha = o * 0.6;
        uctx.strokeStyle = '#fff';
        uctx.lineWidth = 1.5;
        uctx.setLineDash([8, 6]);
        uctx.beginPath();
        uctx.moveTo(uaeX, uaeY); uctx.lineTo(sauX, sauY);
        uctx.moveTo(sauX, sauY); uctx.lineTo(egyX, egyY);
        uctx.moveTo(egyX, egyY); uctx.lineTo(usX, usY);
        uctx.moveTo(usX, usY); uctx.lineTo(uaeX, uaeY);
        uctx.stroke();
        uctx.restore();
      }

      // Dashed arrow from UAE outwards when separating
      if (t > 28.14 && t < 32) {
        const k = E.inOut(seg(t, 28.14, 30));
        uctx.save();
        uctx.globalAlpha = k;
        uctx.strokeStyle = '#ff6b6b';
        uctx.lineWidth = 3;
        uctx.setLineDash([14, 12]);
        uctx.beginPath();
        uctx.moveTo(uaeX, uaeY);
        uctx.lineTo(uaeXnow, uaeYnow);
        uctx.stroke();
        // Arrow head
        const ang = Math.atan2(uaeYnow - uaeY, uaeXnow - uaeX);
        const hx = uaeXnow - 12 * Math.cos(ang - 0.4);
        const hy = uaeYnow - 12 * Math.sin(ang - 0.4);
        uctx.beginPath();
        uctx.moveTo(uaeXnow, uaeYnow);
        uctx.lineTo(hx, hy);
        const hx2 = uaeXnow - 12 * Math.cos(ang + 0.4);
        const hy2 = uaeYnow - 12 * Math.sin(ang + 0.4);
        uctx.moveTo(uaeXnow, uaeYnow);
        uctx.lineTo(hx2, hy2);
        uctx.stroke();
        uctx.restore();
      }

      // Labels on map
      label('uae_map', ABU_DHABI, 'أبوظبي', t, 3, 28, { dy: -30, color: '#fff' });
      label('khartoum_map', KHARTOUM, 'الخرطوم', t, 7, 28, { dy: -30, color: '#fff' });
      label('cairo_map', CAIRO, 'القاهرة', t, 10, 48, { dy: -30, color: '#fff' });
      label('riyadh_map', RIYADH, 'الرياض', t, 9.5, 48, { dy: -30, color: '#fff' });
    }

    // ---------- Stamp 2 ديسمبر ----------
    stamp('date', 470, 330, '٢ ديسمبر', t, 1.3, 8, -7);

    // ---------- Quote card: "دورنا في السودان إنساني فقط" ----------
    if (t > 19.9 && t < 28) {
      const o = seg(t, 19.9, 20.5) * (1 - seg(t, 27, 28));
      const qx = 1100, qy = 380;
      uctx.save();
      uctx.globalAlpha = o;
      // Dark background
      uctx.fillStyle = 'rgba(10,10,20,0.9)';
      uctx.fillRect(qx - 20, qy - 40, 420, 100);
      uctx.strokeStyle = '#00732f'; uctx.lineWidth = 2;
      uctx.strokeRect(qx - 20, qy - 40, 420, 100);
      // Text in naskh style (simulated)
      uctx.fillStyle = '#fff';
      uctx.font = '22px "Amiri", serif';
      uctx.textAlign = 'right';
      uctx.fillText('«دورنا في السودان إنساني فقط»', qx + 380, qy + 10);
      uctx.font = '14px Cairo';
      uctx.fillStyle = '#aaa';
      uctx.fillText('— بيان الخارجية الإماراتية', qx + 380, qy + 45);
      uctx.restore();
    }

    // ---------- Gray cards: Denial & Khartoum welcome ----------
    if (t > 22.18 && t < 28) {
      const o = seg(t, 22.18, 22.8) * (1 - seg(t, 27, 28));
      // Khartoum welcomed
      chip(uctx, 'الخرطوم رحبت بالقرار', 1100, 520, { ay: 0, border: '#3ddc84', o, s: lerp(.9, 1, E.outBack(seg(t, 22.18, 22.7))) });
    }
    if (t > 24.16 && t < 28) {
      const o = seg(t, 24.16, 24.8) * (1 - seg(t, 27, 28));
      chip(uctx, 'الإمارات تنفي دعم الدعم السريع', 1100, 580, { ay: 0, border: '#ffb3b3', o, s: lerp(.9, 1, E.outBack(seg(t, 24.16, 24.7))) });
    }

    // ---------- Analysis phase: UAE separation ----------
    if (t > 28.14 && t < 35) {
      label('analysis', ABU_DHABI, 'خروج من طاولة الوساطة', t, 28.5, 34, { dy: -100, dot: false, color: '#ffd9a8' });
    }

    // ---------- Lana Nusseibeh portrait ----------
    if (t > 32.26 && t < 42) {
      const tin = 32.26, tout = 42;
      const px = 330, py = 560;
      portrait('lana', {
        x: px, y: py, t,
        tin, tout,
        name: 'لانا نسيبة',
        role: 'مندوبة الإمارات لدى الأمم المتحدة',
        tag: 'ترشيح للأمانة العامة',
        img: portraits.lana,
        acc: '#ffd500',
        anchor: [screenOf(ABU_DHABI)[0], screenOf(ABU_DHABI)[1]]
      });
      if (t > 38.22 && t < 42) {
        chip(uctx, 'تفسير تقارير | مش إعلان رسمي', px, py + 180, {
          ay: 0, border: '#ffd500', o: seg(t, 38.22, 38.7) * (1 - seg(t, 41, 41.5)), s: lerp(.85, 1, E.outBack(seg(t, 38.22, 38.7)))
        });
      }
    }

    // ---------- Three remaining converge, Egypt centers ----------
    if (t > 41.5 && t < 48) {
      const o = seg(t, 41.5, 42.5) * (1 - seg(t, 46.5, 48));
      const [cx, cy] = screenOf(CAIRO);
      const [rx, ry] = screenOf(RIYADH);
      const [wx, wy] = screenOf(WASHINGTON);

      // Target center
      const tx = 960, ty = 540;

      // Egypt moves to center and grows
      const egyK = E.inOut(seg(t, 41.5, 45));
      const egyX = lerp(cx, tx, egyK);
      const egyY = lerp(cy, ty, egyK);
      const egyScale = lerp(1, 2.2, egyK);

      uctx.save();
      uctx.globalAlpha = o;
      uctx.beginPath();
      uctx.arc(egyX, egyY, 48 * egyScale, 0, Math.PI*2);
      uctx.fillStyle = '#ce1126'; uctx.fill();
      uctx.strokeStyle = '#fff'; uctx.lineWidth = 3; uctx.stroke();
      uctx.fillStyle = '#fff'; uctx.font = `bold ${20 * egyScale}px Cairo`; uctx.textAlign = 'center';
      uctx.fillText('مصر', egyX, egyY + 7 * egyScale);
      uctx.restore();

      // Saudi and US move toward Egypt
      const otherK = E.inOut(seg(t, 42, 45));
      const sauX = lerp(rx, tx - 160, otherK);
      const sauY = lerp(ry, ty, otherK);
      const usX = lerp(wx, tx + 160, otherK);
      const usY = lerp(wy, ty, otherK);

      uctx.save();
      uctx.globalAlpha = o * 0.8;
      uctx.beginPath();
      uctx.arc(sauX, sauY, 40, 0, Math.PI*2);
      uctx.fillStyle = '#006c35'; uctx.fill();
      uctx.strokeStyle = '#fff'; uctx.lineWidth = 2; uctx.stroke();
      uctx.fillStyle = '#fff'; uctx.font = 'bold 14px Cairo'; uctx.textAlign = 'center';
      uctx.fillText('السعودية', sauX, sauY + 5);
      uctx.restore();

      uctx.save();
      uctx.globalAlpha = o * 0.8;
      uctx.beginPath();
      uctx.arc(usX, usY, 40, 0, Math.PI*2);
      uctx.fillStyle = '#002868'; uctx.fill();
      uctx.strokeStyle = '#fff'; uctx.lineWidth = 2; uctx.stroke();
      uctx.fillStyle = '#fff'; uctx.font = 'bold 12px Cairo'; uctx.textAlign = 'center';
      uctx.fillText('أمريكا', usX, usY + 5);
      uctx.restore();

      // Label "الباقيين"
      if (t > 42) label('remaining', CAIRO, 'الباقيين: أمريكا | السعودية | مصر', t, 42, 47, { dy: -120, dot: false, color: '#ffd34d' });
    }

    // ---------- Transition to Ethiopia ----------
    if (t > 47.46) {
      const k = seg(t, 47.46, 49);
      label('ethiopia', ADDIS, 'إثيوبيا', t, 48, 51.4, { dy: -30, color: '#ffd34d' });
      pulse(ADDIS, t, { r: 20, color: '#ffd34d', alpha: k, rings: 2 });
      arc(KHARTOUM, ADDIS, E.inOut(k), { color: '#ffd34d', width: 4, lift: 0.15, alpha: k });
    }

    // ---------- Lower thirds ----------
    lower('l1', 'خبر', 'الإمارات خرجت من الرباعية | ٢ ديسمبر', t, 1.3, 11);
    lower('l2', 'خبر', '«دورنا في السودان إنساني فقط»', t, 11.5, 19.5);
    lower('l3', 'خبر', 'الخرطوم رحبت | الإمارات تنفي دعم الدعم السريع', t, 20, 28);
    lower('l4', 'تحليل', 'ليس انسحاباً من السودان بل خروج من طاولة الوساطة', t, 28.5, 35);
    lower('l5', 'تحليل', 'تقارير: التوقيت مرتبط بترشيح لانا نسيبة للأمم المتحدة', t, 35.5, 41.5);
    lower('l6', 'تحليل', 'الباقيون: أمريكا والسعودية ومصر.. مصر في قلب الملف', t, 42, 48);
    lower('l7', 'تحليل', 'من الجنوب الشرقي للسودان.. ندخل إثيوبيا', t, 48.5, 51.4);

    // ---------- Titles ----------
    section(t, 'الإمارات والسودان', '');
    bug(t, 'الأسبوع على الخريطة | ٥ ديسمبر ٢٠٢٦');
    attribution();

    return post;
  },
};
})();

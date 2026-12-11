// الحلقة ٢ — المشهد ١١: غزة — الشتا والخيام + المناشدة
// t=0 هو الثانية 629.47 في التسجيل ("وفي غزة، الملف اللي وقفنا عنده..."). التوقيتات من words/s11.json.
(() => {
const GAZA = [34.45, 31.50]; // قطاع غزة
const DOHA = [51.23, 25.28]; // الدوحة
const CAIRO = [31.24, 30.04]; // القاهرة

const cam = camPath([
  { t: 0,   c: [32, 30],   z: 4.2,  p: 0,  b: 0 },
  { t: 3.5, c: [34.45, 31.5], z: 7.8, p: 18, b: -6, ease: E.inOut },
  { t: 12.0, c: [34.45, 31.5], z: 8.2, p: 22, b: -8, ease: E.lin },
  { t: 40.0, c: [34.45, 31.5], z: 6.5, p: 12, b: 0, ease: E.inOut },
  { t: 50.0, c: [34.45, 31.5], z: 7.0, p: 15, b: 2, ease: E.lin },
  { t: 80.0, c: [34.45, 31.5], z: 8.5, p: 25, b: -10, ease: E.inOut },
  { t: 110.0, c: [34.45, 31.5], z: 6.0, p: 10, b: 0, ease: E.lin },
  { t: 150.0, c: [34.45, 31.5], z: 5.5, p: 8, b: 5, ease: E.lin },
  { t: 180.0, c: [34.45, 31.5], z: 5.0, p: 5, b: 10, ease: E.lin },
  { t: 210.0, c: [34.45, 31.5], z: 4.5, p: 0, b: 15, ease: E.lin },
]);

window.SCENE = {
  duration: 223.2,
  async init() { await UNITS.load(); },
  camera: cam,
  draw(t) {
    const post = {};

    // ---------- التمييز: غزة ----------
    if (t < 220) highlight(['Palestine'], 0.18 * seg(t, 0, 1) * (1 - seg(t, 218, 220)), 0.8 * seg(t, 0, 1) * (1 - seg(t, 218, 220)));
    else highlight([], 0, 0);

    // ---------- نبضة خفيفة على غزة ----------
    if (t < 5) pulse(GAZA, t, { r: 40, color: '#ff6b6b', alpha: seg(t, 0.5, 1.5) * (1 - seg(t, 4, 5)), period: 2.2 });
    if (t > 2 && t < 220) pulse(GAZA, t, { r: 18, alpha: 0.12 + 0.08 * Math.sin(t * 0.8), period: 4, rings: 1 });

    // ---------- الجزء الإخباري: أرقام متحركة ----------
    // "١٠٣ ألف خيمة" — word index ~1220 (s=23.71)
    if (t > 23.7 && t < 210) {
      const o = seg(t, 23.7, 24.5) * (1 - seg(t, 205, 210));
      chip(uctx, '١٠٣ ألف خيمة', 200, 260, { ax: 0, ay: 0, o, px: 32, color: '#ffd34d', bg: 'rgba(30,18,6,.82)', border: 'rgba(255,211,77,.4)' });
    }
    // "٢٢٠ ألف متضرر" — word index ~1270 (s=28.87)
    if (t > 28.9 && t < 210) {
      const o = seg(t, 28.9, 29.5) * (1 - seg(t, 205, 210));
      chip(uctx, '٢٢٠ ألف متضرر', 200, 310, { ax: 0, ay: 0, o, px: 32, color: '#ffd34d', bg: 'rgba(30,18,6,.82)', border: 'rgba(255,211,77,.4)' });
    }
    // "+١٠٠٠ موقع كارثة" — word index ~1198 (s=21.09)
    if (t > 21.1 && t < 210) {
      const o = seg(t, 21.1, 21.7) * (1 - seg(t, 205, 210));
      chip(uctx, '+١٠٠٠ موقع «كارثة»', 200, 360, { ax: 0, ay: 0, o, px: 30, color: '#ff9999', bg: 'rgba(30,6,6,.82)', border: 'rgba(255,100,100,.4)' });
    }
    // "١.٩٨ مليون محتاج مأوى" — word index ~1333 (s=34.52)
    if (t > 34.5 && t < 210) {
      const o = seg(t, 34.5, 35.0) * (1 - seg(t, 205, 210));
      chip(uctx, '١.٩٨ مليون محتاج مأوى', 200, 410, { ax: 0, ay: 0, o, px: 32, color: '#ffd34d', bg: 'rgba(30,18,6,.82)', border: 'rgba(255,211,77,.4)' });
    }
    // "٩٥٠ ألف في ٩٨٩ موقع خطر" — word index ~1409 (s=40.74)
    if (t > 40.7 && t < 210) {
      const o = seg(t, 40.7, 41.5) * (1 - seg(t, 205, 210));
      chip(uctx, '٩٥٠ ألف في ٩٨٩ موقع خطر', 200, 460, { ax: 0, ay: 0, o, px: 32, color: '#ff9999', bg: 'rgba(30,6,6,.82)', border: 'rgba(255,100,100,.4)' });
    }
    // "٧ نوفمبر: ٣ عواصف" — word index ~1045 (s=7.17)
    if (t > 7.2 && t < 210) {
      const o = seg(t, 7.2, 8.0) * (1 - seg(t, 205, 210));
      chip(uctx, '٧ نوفمبر: ٣ عواصف', 1500, 260, { ax: 1, ay: 0, o, px: 30, color: '#8fd6ff', bg: 'rgba(6,18,30,.82)', border: 'rgba(100,180,255,.4)' });
    }
    // "موجة جديدة ٦ ديسمبر" — word index ~1489 (s=48.45)
    if (t > 48.5 && t < 210) {
      const o = seg(t, 48.5, 49.5) * (1 - seg(t, 205, 210));
      chip(uctx, 'موجة جديدة ٦ ديسمبر', 1500, 310, { ax: 1, ay: 0, o, px: 30, color: '#8fd6ff', bg: 'rgba(6,18,30,.82)', border: 'rgba(100,180,255,.4)' });
    }
    // "مستمرة حتى الثلاثاء" — word index ~1529 (s=52.37)
    if (t > 52.4 && t < 210) {
      const o = seg(t, 52.4, 53.0) * (1 - seg(t, 205, 210));
      chip(uctx, 'مستمرة حتى الثلاثاء', 1500, 360, { ax: 1, ay: 0, o, px: 28, color: '#8fd6ff', bg: 'rgba(6,18,30,.82)', border: 'rgba(100,180,255,.4)' });
    }
    // "طفل ٥ سنين مات غرقاً" — word index ~1554 (s=54.45)
    if (t > 54.5 && t < 210) {
      const o = seg(t, 54.5, 55.0) * (1 - seg(t, 205, 210));
      chip(uctx, 'طفل ٥ سنين مات غرقاً — الأسبوع الماضي', 1500, 430, { ax: 1, ay: 0, o, px: 28, color: '#ff6b6b', bg: 'rgba(30,6,6,.82)', border: 'rgba(255,100,100,.4)' });
    }
    // "مخيم الميناء — طفل ٤ أيام" — word index ~1685 (s=65.24)
    if (t > 65.2 && t < 210) {
      const o = seg(t, 65.2, 66.0) * (1 - seg(t, 205, 210));
      chip(uctx, 'مخيم الميناء: مولود ٤ أيام — خيمة مغمورة', 1500, 480, { ax: 1, ay: 0, o, px: 28, color: '#ff6b6b', bg: 'rgba(30,6,6,.82)', border: 'rgba(255,100,100,.4)' });
    }
    // "كوجات: ١١٤ ألف دخلت / ٦٧ ألف لسه" — word index ~1954 (s=89.06)
    if (t > 89.1 && t < 210) {
      const o = seg(t, 89.1, 90.0) * (1 - seg(t, 205, 210));
      chip(uctx, 'كوجات: ١١٤ ألف دخلت / ٦٧ ألف لم تدخل', 200, 520, { ax: 0, ay: 0, o, px: 30, color: '#ffd34d', bg: 'rgba(30,18,6,.82)', border: 'rgba(255,211,77,.4)' });
    }
    // "يونيسيف: أسوأ شتا — الوضع على الحافة" — word index ~2100 area
    if (t > 95.0 && t < 210) {
      const o = seg(t, 95.0, 96.0) * (1 - seg(t, 205, 210));
      chip(uctx, 'يونيسيف: «أسوأ شتا — الوضع على الحافة»', 200, 570, { ax: 0, ay: 0, o, px: 28, color: '#ffd34d', bg: 'rgba(30,18,6,.82)', border: 'rgba(255,211,77,.4)' });
    }
    // "مش رقم في تقرير" — word index ~2030 (screen black)
    if (t > 97.0 && t < 210) {
      const o = seg(t, 97.0, 98.0) * (1 - seg(t, 205, 210));
      chip(uctx, '«مش رقم في تقرير»', 960, 620, { ax: 0.5, ay: 0.5, o, px: 34, color: '#fff', bg: 'rgba(0,0,0,.9)', border: 'rgba(255,255,255,.3)' });
    }

    // ---------- ختم "ما اتأكدش" على الأرقام غير المؤكدة ----------
    if (t > 23.7 && t < 210) stamp('unv1', 195, 260, 'ما اتأكدش', t, 23.7, 210, 5);
    if (t > 28.9 && t < 210) stamp('unv2', 195, 310, 'ما اتأكدش', t, 28.9, 210, -4);
    if (t > 40.7 && t < 210) stamp('unv3', 195, 460, 'ما اتأكدش', t, 40.7, 210, 3);

    // ---------- ليبل غزة ----------
    label('gaza', GAZA, 'غزة', t, 0.6, 220, { dy: -40 });

    // ---------- شاشات المناشدة (٨ كروت داكنة) ----------
    // المناشدة تبدأ عند word index ~2040 تقريباً ("مش بنطلب رحمة...")
    // التوقيت التقريبي: بداية المناشدة ≈ 98.5 ثانية في المشهد
    const APPEAL_START = 98.5;
    const APPEAL_DUR = 124.7; // لحد نهاية المشهد تقريباً

    // كارت ١: "مش بنطلب رحمة، بنطلب فعل..." (s≈98.5)
    if (t > APPEAL_START && t < APPEAL_START + APPEAL_DUR) {
      const o = seg(t, APPEAL_START, APPEAL_START + 1.2) * (1 - seg(t, APPEAL_START + 14, APPEAL_START + 15));
      if (o > 0.05) {
        const c = uctx;
        const w = 1600, h = 800, x = (W - w) / 2, y = (H - h) / 2;
        c.save(); c.globalAlpha = o * 0.95;
        c.shadowColor = 'rgba(0,0,0,.8)'; c.shadowBlur = 60; c.shadowOffsetY = 20;
        const g = c.createLinearGradient(x, y, x, y + h);
        g.addColorStop(0, '#0a0a0c'); g.addColorStop(1, '#050506');
        c.fillStyle = g; c.fillRect(x, y, w, h);
        c.shadowColor = 'transparent';
        c.lineWidth = 2; c.strokeStyle = 'rgba(255,211,77,.15)'; c.strokeRect(x + 1, y + 1, w - 2, h - 2);
        font(c, 900, 56); c.direction = 'rtl'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillStyle = '#fff'; c.fillText('مش بنطلب رحمة، بنطلب فعل', W / 2, y + h * 0.35);
        font(c, 700, 42); c.fillStyle = '#ffd34d'; c.fillText('الرحمة بتتقال وبتخلص، والفعل بيفضل على الأرض', W / 2, y + h * 0.6);
        c.restore();
      }
    }

    // كارت ٢: "الشتا دخل الخيم..." (s≈113.5)
    if (t > APPEAL_START + 15 && t < APPEAL_START + APPEAL_DUR) {
      const o = seg(t, APPEAL_START + 15, APPEAL_START + 16.2) * (1 - seg(t, APPEAL_START + 29, APPEAL_START + 30));
      if (o > 0.05) {
        const c = uctx;
        const w = 1600, h = 800, x = (W - w) / 2, y = (H - h) / 2;
        c.save(); c.globalAlpha = o * 0.95;
        c.shadowColor = 'rgba(0,0,0,.8)'; c.shadowBlur = 60; c.shadowOffsetY = 20;
        const g = c.createLinearGradient(x, y, x, y + h);
        g.addColorStop(0, '#0a0a0c'); g.addColorStop(1, '#050506');
        c.fillStyle = g; c.fillRect(x, y, w, h);
        c.shadowColor = 'transparent';
        c.lineWidth = 2; c.strokeStyle = 'rgba(255,211,77,.15)'; c.strokeRect(x + 1, y + 1, w - 2, h - 2);
        font(c, 900, 56); c.direction = 'rtl'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillStyle = '#fff'; c.fillText('الشتا دخل الخيم', W / 2, y + h * 0.28);
        font(c, 700, 42); c.fillStyle = '#ffd34d'; c.fillText('طفل نايم تحت مشمع، مش تحت سقف', W / 2, y + h * 0.5);
        font(c, 700, 38); c.fillStyle = '#8fd6ff'; c.fillText('مشمع واحد بينه وبين الدنيا', W / 2, y + h * 0.72);
        c.restore();
      }
    }

    // كارت ٣: "ويا حكومات العالم: إحنا معاكم..." (s≈128.5)
    if (t > APPEAL_START + 30 && t < APPEAL_START + APPEAL_DUR) {
      const o = seg(t, APPEAL_START + 30, APPEAL_START + 31.2) * (1 - seg(t, APPEAL_START + 44, APPEAL_START + 45));
      if (o > 0.05) {
        const c = uctx;
        const w = 1600, h = 800, x = (W - w) / 2, y = (H - h) / 2;
        c.save(); c.globalAlpha = o * 0.95;
        c.shadowColor = 'rgba(0,0,0,.8)'; c.shadowBlur = 60; c.shadowOffsetY = 20;
        const g = c.createLinearGradient(x, y, x, y + h);
        g.addColorStop(0, '#0a0a0c'); g.addColorStop(1, '#050506');
        c.fillStyle = g; c.fillRect(x, y, w, h);
        c.shadowColor = 'transparent';
        c.lineWidth = 2; c.strokeStyle = 'rgba(255,211,77,.15)'; c.strokeRect(x + 1, y + 1, w - 2, h - 2);
        font(c, 900, 56); c.direction = 'rtl'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillStyle = '#fff'; c.fillText('ويا حكومات العالم: إحنا معاكم', W / 2, y + h * 0.25);
        font(c, 700, 40); c.fillStyle = '#ffd34d'; c.fillText('وصوتنا وصوتكم واحد، ومش جايين نحرج حد منكم', W / 2, y + h * 0.45);
        font(c, 700, 44); c.fillStyle = '#8fd6ff'; c.fillText('افتحوا المعابر، وخّلوا الشاحنة تعدي، والمضخة تشتغل، والوقود يوصل', W / 2, y + h * 0.7);
        c.restore();
      }
    }

    // كارت ٤: "التقرير اللي بيقف عند الدرج = شهادة، مش عمل" (s≈143.5)
    if (t > APPEAL_START + 45 && t < APPEAL_START + APPEAL_DUR) {
      const o = seg(t, APPEAL_START + 45, APPEAL_START + 46.2) * (1 - seg(t, APPEAL_START + 59, APPEAL_START + 60));
      if (o > 0.05) {
        const c = uctx;
        const w = 1600, h = 800, x = (W - w) / 2, y = (H - h) / 2;
        c.save(); c.globalAlpha = o * 0.95;
        c.shadowColor = 'rgba(0,0,0,.8)'; c.shadowBlur = 60; c.shadowOffsetY = 20;
        const g = c.createLinearGradient(x, y, x, y + h);
        g.addColorStop(0, '#0a0a0c'); g.addColorStop(1, '#050506');
        c.fillStyle = g; c.fillRect(x, y, w, h);
        c.shadowColor = 'transparent';
        c.lineWidth = 2; c.strokeStyle = 'rgba(255,211,77,.15)'; c.strokeRect(x + 1, y + 1, w - 2, h - 2);
        font(c, 900, 56); c.direction = 'rtl'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillStyle = '#fff'; c.fillText('التقرير اللي بيقف عند الدرج', W / 2, y + h * 0.35);
        font(c, 800, 48); c.fillStyle = '#ffd34d'; c.fillText('= شهادة، مش عمل', W / 2, y + h * 0.6);
        c.restore();
      }
    }

    // كارت ٥: "كلمة من الأزهر بتوصل" (s≈158.5)
    if (t > APPEAL_START + 60 && t < APPEAL_START + APPEAL_DUR) {
      const o = seg(t, APPEAL_START + 60, APPEAL_START + 61.2) * (1 - seg(t, APPEAL_START + 74, APPEAL_START + 75));
      if (o > 0.05) {
        const c = uctx;
        const w = 1600, h = 800, x = (W - w) / 2, y = (H - h) / 2;
        c.save(); c.globalAlpha = o * 0.95;
        c.shadowColor = 'rgba(0,0,0,.8)'; c.shadowBlur = 60; c.shadowOffsetY = 20;
        const g = c.createLinearGradient(x, y, x, y + h);
        g.addColorStop(0, '#0a0a0c'); g.addColorStop(1, '#050506');
        c.fillStyle = g; c.fillRect(x, y, w, h);
        c.shadowColor = 'transparent';
        c.lineWidth = 2; c.strokeStyle = 'rgba(255,211,77,.15)'; c.strokeRect(x + 1, y + 1, w - 2, h - 2);
        font(c, 900, 56); c.direction = 'rtl'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillStyle = '#fff'; c.fillText('كلمة من الأزهر بتوصل', W / 2, y + h * 0.35);
        font(c, 700, 40); c.fillStyle = '#ffd34d'; c.fillText('الناس بقت بتسمعكم أكتر من أي حد', W / 2, y + h * 0.55);
        font(c, 700, 40); c.fillStyle = '#8fd6ff'; c.fillText('كلمة منكم بتوصل، والبيانات بترجع', W / 2, y + h * 0.75);
        c.restore();
      }
    }

    // كارت ٦: "تبرع من قناة موثوقة وادعي" (s≈173.5)
    if (t > APPEAL_START + 75 && t < APPEAL_START + APPEAL_DUR) {
      const o = seg(t, APPEAL_START + 75, APPEAL_START + 76.2) * (1 - seg(t, APPEAL_START + 89, APPEAL_START + 90));
      if (o > 0.05) {
        const c = uctx;
        const w = 1600, h = 800, x = (W - w) / 2, y = (H - h) / 2;
        c.save(); c.globalAlpha = o * 0.95;
        c.shadowColor = 'rgba(0,0,0,.8)'; c.shadowBlur = 60; c.shadowOffsetY = 20;
        const g = c.createLinearGradient(x, y, x, y + h);
        g.addColorStop(0, '#0a0a0c'); g.addColorStop(1, '#050506');
        c.fillStyle = g; c.fillRect(x, y, w, h);
        c.shadowColor = 'transparent';
        c.lineWidth = 2; c.strokeStyle = 'rgba(255,211,77,.15)'; c.strokeRect(x + 1, y + 1, w - 2, h - 2);
        font(c, 900, 56); c.direction = 'rtl'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillStyle = '#fff'; c.fillText('الغضب على السوشيال بيفضل على السوشيال', W / 2, y + h * 0.28);
        font(c, 800, 48); c.fillStyle = '#ffd34d'; c.fillText('اللي بيفرق إنك تبرع من قناة موثوقة، قانونية، رسمية', W / 2, y + h * 0.5);
        font(c, 900, 52); c.fillStyle = '#8fd6ff'; c.fillText('وتتأكد إن الفلوس وصلت. تبرع، وادعي، وتأكد إن فلوسك وصلت', W / 2, y + h * 0.72);
        c.restore();
      }
    }

    // كارت ٧: "الباب اللي اتقفل بقرار، بيتفتح بقرار" (s≈188.5)
    if (t > APPEAL_START + 90 && t < APPEAL_START + APPEAL_DUR) {
      const o = seg(t, APPEAL_START + 90, APPEAL_START + 91.2) * (1 - seg(t, APPEAL_START + 104, APPEAL_START + 105));
      if (o > 0.05) {
        const c = uctx;
        const w = 1600, h = 800, x = (W - w) / 2, y = (H - h) / 2;
        c.save(); c.globalAlpha = o * 0.95;
        c.shadowColor = 'rgba(0,0,0,.8)'; c.shadowBlur = 60; c.shadowOffsetY = 20;
        const g = c.createLinearGradient(x, y, x, y + h);
        g.addColorStop(0, '#0a0a0c'); g.addColorStop(1, '#050506');
        c.fillStyle = g; c.fillRect(x, y, w, h);
        c.shadowColor = 'transparent';
        c.lineWidth = 2; c.strokeStyle = 'rgba(255,211,77,.15)'; c.strokeRect(x + 1, y + 1, w - 2, h - 2);
        font(c, 900, 56); c.direction = 'rtl'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillStyle = '#fff'; c.fillText('والمعبر مش قافل لوحده', W / 2, y + h * 0.25);
        font(c, 800, 48); c.fillStyle = '#ffd34d'; c.fillText('مفيش باب بيتقفل لوحده، ورا كل باب مقفول حد قرر يقفله', W / 2, y + h * 0.45);
        font(c, 900, 52); c.fillStyle = '#8fd6ff'; c.fillText('اللي قرر يقفله يقدر يفتحه. القرار اللي قفل الباب، هو اللي يفتحه', W / 2, y + h * 0.7);
        c.restore();
      }
    }

    // كارت ٨: شاشة سودة + "ما تسيبوش الشتا ياخد اللي فضل..." (s≈203.5)
    if (t > APPEAL_START + 105 && t < 223.2) {
      const o = seg(t, APPEAL_START + 105, APPEAL_START + 106) * (1 - seg(t, 221, 223));
      if (o > 0.05) {
        const c = uctx;
        c.save(); c.globalAlpha = o;
        c.fillStyle = '#000'; c.fillRect(0, 0, W, H);
        font(c, 900, 64); c.direction = 'rtl'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillStyle = '#fff'; c.fillText('ما تسيبوش الشتا ياخد اللي فضل', W / 2, H * 0.45);
        font(c, 700, 38); c.fillStyle = '#ffd34d'; c.fillText('اللي بيتفرج النهارده، بكره هيدفع التمن', W / 2, H * 0.58);
        font(c, 700, 38); c.fillStyle = '#8fd6ff'; c.fillText('والتاريخ مش بيرحم اللي وقف يتفرج', W / 2, H * 0.7);
        c.restore();
      }
    }

    // ---------- شريط الخبر/التحليل ----------
    lower('l1', 'خبر', 'غزة | العاصفة الثالثة: أزمة مأوى', t, 1.0, 22.0);
    lower('l2', 'تحليل', '١٠٣ ألف خيمة متضررة، ٢٢٠ ألف شخص، ٩٥٠ ألف في مناطق خطر الغرق', t, 23.0, 55.0);
    lower('l3', 'خبر', 'طفل ٥ سنين مات غرقاً، مولود ٤ أيام في خيمة مغمورة', t, 56.0, 85.0);
    lower('l4', 'تحليل', 'كوجات: ١١٤ ألف خيمة دخلت، ٦٧ ألف لم تدخل — اللي دخل مش كفاية', t, 86.0, 110.0);
    lower('l5', 'خبر', 'يونيسيف: أسوأ شتا — الوضع على الحافة', t, 111.0, 130.0);
    // المناشدة: بدون lower third

    section(t, 'غزة | الشتا والخيام + المناشدة', '');
    bug(t, 'الأسبوع على الخريطة | ١٠ ديسمبر ٢٠٢٦');
    attribution();
    return post;
  },
};
})();
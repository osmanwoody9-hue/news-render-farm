// الحلقة ٢ — المشهد ١٩: إزاي القصص بتربط ببعض (داشبورد داكن)
// t=0 هو الثانية 1538.33 في التسجيل ("لو بصيت على الأسبوع مرة واحدة..."). التوقيتات من words/s19.json.
// لا خريطة كبيرة — داشبورد داكن: ميني ماب في الركن + ٣ كروت ملفات (أفريقيا/شرق أوسط/عالمي) + خطوط ربط بينهم
(() => {
const cam = camPath([
  { t: 0,   c: [35, 30], z: 4.0, p: 0,  b: 0 },
  { t: 103, c: [35, 30], z: 4.0, p: 0, b: 0 },
]);

window.SCENE = {
  duration: 103.27,
  camera: cam,
  draw(t) {
    const post = {};
    // لا خريطة — نستخدم خلفية داكنة فقط
    highlight([], 0, 0);

    // ---------- خلفية الداشبورد الداكن ----------
    const c = uctx;
    c.save();
    const g = c.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, '#08121a'); g.addColorStop(0.5, '#050a10'); g.addColorStop(1, '#03060a');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    // شبكة خفيفة
    c.save(); c.globalAlpha = 0.03; c.strokeStyle = '#ffd34d'; c.lineWidth = 0.5;
    for (let x = 0; x < W; x += 60) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); }
    for (let y = 0; y < H; y += 60) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
    c.restore();
    c.restore();

    // ---------- ميني ماب صغيرة في الركن (مش خريطة كبيرة) ----------
    if (t < 103) {
      const c2 = ctx;
      const mx = 1600, my = 50, mw = 300, mh = 170;
      c2.save();
      c2.globalAlpha = 0.6;
      c2.fillStyle = '#060c14'; c2.fillRect(mx - 5, my - 5, mw + 10, mh + 10);
      c2.strokeStyle = 'rgba(255,211,90,.3)'; c2.lineWidth = 1; c2.strokeRect(mx - 5, my - 5, mw + 10, mh + 10);
      // نقاط تمثيلية للملفات الثلاثة
      c2.fillStyle = '#3ddc84'; c2.beginPath(); c2.arc(mx + 60, my + 140, 6, 0, 7); c2.fill(); // أفريقيا
      c2.fillStyle = '#1f6feb'; c2.beginPath(); c2.arc(mx + 150, my + 60, 6, 0, 7); c2.fill(); // شرق أوسط
      c2.fillStyle = '#ffd34d'; c2.beginPath(); c2.arc(mx + 240, my + 120, 6, 0, 7); c2.fill(); // عالمي
      c2.restore();
    }

    // ---------- ٣ كروت ملفات مرقمة ----------
    // ملف ١: أفريقيا
    if (t > 1.0 && t < 103) {
      const o = seg(t, 1.0, 2.0) * (1 - seg(t, 101, 103));
      const c2 = uctx;
      const x = 150, y = 200, w = 500, h = 300;
      c2.save(); c2.globalAlpha = o;
      c2.shadowColor = 'rgba(0,0,0,.7)'; c2.shadowBlur = 40; c2.shadowOffsetY = 15;
      const g = c2.createLinearGradient(x, y, x, y + h);
      g.addColorStop(0, '#1a3a2a'); g.addColorStop(1, '#0a1a0a');
      rrect(c2, x, y, w, h, 18); c2.fillStyle = g; c2.fill(); c2.shadowColor = 'transparent';
      c2.lineWidth = 2; c2.strokeStyle = 'rgba(61,220,132,.5)'; c2.stroke();
      rtext(c2, '١ — أفريقيا', x + w - 30, y + 50, 900, 42, '#3ddc84');
      const lines = ['النيل الأزرق / تيغراي / ليبيا', '٣ حركات في نفس الشهر على حدود مصر', 'مصر في النص: دبلوماسية + ذهب + حدود'];
      let ty = y + 110;
      font(c2, 700, 28); c2.direction = 'rtl'; c2.textAlign = 'right'; c2.textBaseline = 'top'; c2.fillStyle = '#e6ebf3';
      for (const l of lines) { rtext(c2, l, x + w - 40, ty, 700, 28, '#e6ebf3'); ty += 40; }
      c2.restore();
    }

    // ملف ٢: الشرق الأوسط
    if (t > 1.0 && t < 103) {
      const o = seg(t, 1.0, 2.0) * (1 - seg(t, 101, 103));
      const c2 = uctx;
      const x = 700, y = 200, w = 520, h = 300;
      c2.save(); c2.globalAlpha = o;
      c2.shadowColor = 'rgba(0,0,0,.7)'; c2.shadowBlur = 40; c2.shadowOffsetY = 15;
      const g = c2.createLinearGradient(x, y, x, y + h);
      g.addColorStop(0, '#1a2a3a'); g.addColorStop(1, '#0a101a');
      rrect(c2, x, y, w, h, 18); c2.fillStyle = g; c2.fill(); c2.shadowColor = 'transparent';
      c2.lineWidth = 2; c2.strokeStyle = 'rgba(31,111,235,.5)'; c2.stroke();
      rtext(c2, '٢ — الشرق الأوسط', x + w - 30, y + 50, 900, 42, '#1f6feb');
      const lines = ['اليمن ← السعودية ← هرمز', 'سوريا + إسرائيل: الشرع + الكنيست', 'إيران: صفقة هرمز مقابل التخصيب'];
      let ty = y + 110;
      font(c2, 700, 28); c2.direction = 'rtl'; c2.textAlign = 'right'; c2.textBaseline = 'top'; c2.fillStyle = '#e6ebf3';
      for (const l of lines) { rtext(c2, l, x + w - 40, ty, 700, 28, '#e6ebf3'); ty += 40; }
      c2.restore();
    }

    // ملف ٣: عالمي
    if (t > 1.0 && t < 103) {
      const o = seg(t, 1.0, 2.0) * (1 - seg(t, 101, 103));
      const c2 = uctx;
      const x = 1270, y = 200, w = 500, h = 300;
      c2.save(); c2.globalAlpha = o;
      c2.shadowColor = 'rgba(0,0,0,.7)'; c2.shadowBlur = 40; c2.shadowOffsetY = 15;
      const g = c2.createLinearGradient(x, y, x, y + h);
      g.addColorStop(0, '#3a301a'); g.addColorStop(1, '#1a140a');
      rrect(c2, x, y, w, h, 18); c2.fillStyle = g; c2.fill(); c2.shadowColor = 'transparent';
      c2.lineWidth = 2; c2.strokeStyle = 'rgba(255,211,90,.5)'; c2.stroke();
      rtext(c2, '٣ — عالمي', x + w - 30, y + 50, 900, 42, '#ffd34d');
      const lines = ['أوكرانيا: مفاوضات معلقة لحد نهاية السنة', 'أمريكا: فائدة مستقلة + تبدل صوت البيت الأبيض', 'الملفات الثلاثة مش منفصلة — بتتحرك في نفس الشهر'];
      let ty = y + 110;
      font(c2, 700, 28); c2.direction = 'rtl'; c2.textAlign = 'right'; c2.textBaseline = 'top'; c2.fillStyle = '#e6ebf3';
      for (const l of lines) { rtext(c2, l, x + w - 40, ty, 700, 28, '#e6ebf3'); ty += 40; }
      c2.restore();
    }

    // ---------- خطوط ربط بتترسم بين الكروت مع كل جملة ----------
    // جملة ١ (t≈2-8): "الحرب الأمريكية الإيرانية هي اللي بتحرك معظم الملفات..."
    if (t > 2.0 && t < 12.0) {
      const k = E.inOut(seg(t, 2.0, 8.0));
      // خط بين ملف ٢ (شرق أوسط) وملف ٣ (عالمي) — عبر ملف ١
      const c2 = ctx; c2.save(); c2.globalAlpha = k * 0.8;
      c2.strokeStyle = '#ffd34d'; c2.lineWidth = 3; c2.setLineDash([8, 6]); c2.lineDashOffset = -t * 30;
      c2.beginPath(); c2.moveTo(960, 350); c2.lineTo(1520, 350); c2.stroke(); // ٢→٣
      c2.beginPath(); c2.moveTo(400, 350); c2.lineTo(960, 350); c2.stroke(); // ١→٢
      // النقطتين بينوروا
      c2.fillStyle = '#ffd34d'; c2.shadowColor = '#ffd34d'; c2.shadowBlur = 15;
      c2.beginPath(); c2.arc(400, 350, 10 + 5 * Math.sin(t * 8), 0, 7); c2.fill(); // ملف ١
      c2.beginPath(); c2.arc(960, 350, 10 + 5 * Math.sin(t * 8), 0, 7); c2.fill(); // ملف ٢
      c2.beginPath(); c2.arc(1520, 350, 10 + 5 * Math.sin(t * 8), 0, 7); c2.fill(); // ملف ٣
      c2.restore();
    }
    if (t > 2.0 && t < 8.0) {
      const o = seg(t, 2.0, 3.0) * (1 - seg(t, 7.5, 8.0));
      chip(uctx, 'الحرب الأمريكية الإيرانية بتحرك معظم الملفات', 960, 550, { ax: 0.5, ay: 0.5, o, px: 28, color: '#ffd34d', bg: 'rgba(30,18,6,.85)', border: 'rgba(255,211,77,.4)' });
      chip(uctx, 'الحوثيين والرياض وهرمز — مضيق هرمز هو الفيصل', 960, 600, { ax: 0.5, ay: 0.5, o, px: 26, color: '#8fd6ff', bg: 'rgba(6,18,36,.85)', border: 'rgba(100,180,255,.4)' });
      chip(uctx, 'قد يكون التصعيد أو الهجوم', 960, 650, { ax: 0.5, ay: 0.5, o, px: 26, color: '#ff4040', bg: 'rgba(30,6,6,.85)', border: 'rgba(255,100,100,.4)' });
    }

    // جملة ٢ (t≈12-18): "سوريا وإسرائيل مربوطين بالتوقيت..."
    if (t > 12.0 && t < 22.0) {
      const k = E.inOut(seg(t, 12.0, 18.0));
      const c2 = ctx; c2.save(); c2.globalAlpha = k * 0.8;
      c2.strokeStyle = '#1f6feb'; c2.lineWidth = 3; c2.setLineDash([8, 6]); c2.lineDashOffset = -t * 30;
      c2.beginPath(); c2.moveTo(960, 350); c2.lineTo(1520, 350); c2.stroke(); // ٢→٣
      c2.fillStyle = '#1f6feb'; c2.shadowColor = '#1f6feb'; c2.shadowBlur = 15;
      c2.beginPath(); c2.arc(960, 350, 10 + 5 * Math.sin(t * 8), 0, 7); c2.fill(); // ملف ٢
      c2.beginPath(); c2.arc(1520, 350, 10 + 5 * Math.sin(t * 8), 0, 7); c2.fill(); // ملف ٣
      c2.restore();
    }
    if (t > 12.0 && t < 18.0) {
      const o = seg(t, 12.0, 13.0) * (1 - seg(t, 17.5, 18.0));
      chip(uctx, 'سوريا وإسرائيل مربوطين بالتوقيت: الشرع مربوط بحكومة إسرائيلية جديدة', 960, 550, { ax: 0.5, ay: 0.5, o, px: 28, color: '#1f6feb', bg: 'rgba(6,18,36,.85)', border: 'rgba(31,111,235,.4)' });
      chip(uctx, '+ الكنيست بيصوّت على حكومة آيزنكوت → القرار مش منفصل', 960, 600, { ax: 0.5, ay: 0.5, o, px: 26, color: '#ffd34d', bg: 'rgba(30,18,6,.85)', border: 'rgba(255,211,77,.4)' });
    }

    // جملة ٣ (t≈22-28): "أوكرانيا (الكرملين: مفيش جولة قبل نهاية السنة) + إسرائيل (الكنيست ١٠ ديسمبر) → ملف المفاوضات مربوط بالوقت"
    if (t > 22.0 && t < 32.0) {
      const k = E.inOut(seg(t, 22.0, 28.0));
      const c2 = ctx; c2.save(); c2.globalAlpha = k * 0.8;
      c2.strokeStyle = '#1f6feb'; c2.lineWidth = 3; c2.setLineDash([8, 6]); c2.lineDashOffset = -t * 30;
      c2.beginPath(); c2.moveTo(1520, 350); c2.lineTo(1520, 550); c2.stroke(); // ٣ عمودي
      c2.fillStyle = '#1f6feb'; c2.shadowColor = '#1f6feb'; c2.shadowBlur = 15;
      c2.beginPath(); c2.arc(1520, 350, 10 + 5 * Math.sin(t * 8), 0, 7); c2.fill(); // ملف ٣
      c2.restore();
    }
    if (t > 22.0 && t < 28.0) {
      const o = seg(t, 22.0, 23.0) * (1 - seg(t, 27.5, 28.0));
      chip(uctx, 'أوكرانيا (الكرملين: مفيش جولة قبل نهاية السنة) + إسرائيل (الكنيست ١٠ ديسمبر)', 960, 550, { ax: 0.5, ay: 0.5, o, px: 26, color: '#1f6feb', bg: 'rgba(6,18,36,.85)', border: 'rgba(31,111,235,.4)' });
      chip(uctx, '→ ملف المفاوضات مربوط بالوقت', 960, 600, { ax: 0.5, ay: 0.5, o, px: 28, color: '#ffd34d', bg: 'rgba(30,18,6,.85)', border: 'rgba(255,211,77,.4)' });
    }

    // جملة ٤ (t≈32-38): "الإمارات سابت الرباعية + النيل الأزرق/تيغراي + ليبيا (مصر في النص) → ملف إقليمي مش داخلي"
    if (t > 32.0 && t < 42.0) {
      const k = E.inOut(seg(t, 32.0, 38.0));
      const c2 = ctx; c2.save(); c2.globalAlpha = k * 0.8;
      c2.strokeStyle = '#3ddc84'; c2.lineWidth = 3; c2.setLineDash([8, 6]); c2.lineDashOffset = -t * 30;
      c2.beginPath(); c2.moveTo(400, 350); c2.lineTo(960, 350); c2.stroke(); // ١→٢
      c2.fillStyle = '#3ddc84'; c2.shadowColor = '#3ddc84'; c2.shadowBlur = 15;
      c2.beginPath(); c2.arc(400, 350, 10 + 5 * Math.sin(t * 8), 0, 7); c2.fill(); // ملف ١
      c2.beginPath(); c2.arc(960, 350, 10 + 5 * Math.sin(t * 8), 0, 7); c2.fill(); // ملف ٢
      c2.restore();
    }
    if (t > 32.0 && t < 38.0) {
      const o = seg(t, 32.0, 33.0) * (1 - seg(t, 37.5, 38.0));
      chip(uctx, 'الإمارات سابت الرباعية + النيل الأزرق/تيغراي + ليبيا (مصر في النص)', 960, 550, { ax: 0.5, ay: 0.5, o, px: 26, color: '#3ddc84', bg: 'rgba(6,22,30,.85)', border: 'rgba(60,220,130,.4)' });
      chip(uctx, '→ ملف إقليمي مش داخلي', 960, 600, { ax: 0.5, ay: 0.5, o, px: 28, color: '#ffd34d', bg: 'rgba(30,18,6,.85)', border: 'rgba(255,211,77,.4)' });
    }

    // جملة ٥ (t≈38-46): "مصر (الدبلوماسية الإقليمية / ملف الذهب / الحدود الشرقية والجنوبية) = ٣ جبهات في وقت واحد"
    if (t > 38.0 && t < 50.0) {
      const k = E.inOut(seg(t, 38.0, 46.0));
      const c2 = ctx; c2.save(); c2.globalAlpha = k * 0.8;
      c2.strokeStyle = '#ffd34d'; c2.lineWidth = 3; c2.setLineDash([8, 6]); c2.lineDashOffset = -t * 30;
      c2.beginPath(); c2.moveTo(400, 350); c2.lineTo(400, 550); c2.stroke(); // ١ عمودي
      c2.fillStyle = '#ffd34d'; c2.shadowColor = '#ffd34d'; c2.shadowBlur = 15;
      c2.beginPath(); c2.arc(400, 350, 10 + 5 * Math.sin(t * 8), 0, 7); c2.fill(); // ملف ١
      c2.restore();
    }
    if (t > 38.0 && t < 46.0) {
      const o = seg(t, 38.0, 39.0) * (1 - seg(t, 45.5, 46.0));
      chip(uctx, 'مصر = ٣ جبهات في وقت واحد', 960, 550, { ax: 0.5, ay: 0.5, o, px: 32, color: '#ffd34d', bg: 'rgba(30,18,6,.85)', border: 'rgba(255,211,77,.4)' });
      chip(uctx, 'الدبلوماسية الإقليمية / ملف الذهب / الحدود الشرقية والجنوبية', 960, 600, { ax: 0.5, ay: 0.5, o, px: 26, color: '#8fd6ff', bg: 'rgba(6,18,36,.85)', border: 'rgba(100,180,255,.4)' });
    }

    // جملة ٦ (t≈50-58): "أوكرانيا/المفاوضات واقفة + ليبيا/بنغازي (القاعدة اللي اتهجم عليها) → الملفات التالتة مش منفصلة"
    if (t > 50.0 && t < 62.0) {
      const k = E.inOut(seg(t, 50.0, 58.0));
      const c2 = ctx; c2.save(); c2.globalAlpha = k * 0.8;
      c2.strokeStyle = '#ff4040'; c2.lineWidth = 3; c2.setLineDash([8, 6]); c2.lineDashOffset = -t * 30;
      // مثلث بين التلات ملفات
      c2.beginPath(); c2.moveTo(400, 350); c2.lineTo(960, 350); c2.lineTo(1520, 350); c2.stroke();
      c2.beginPath(); c2.moveTo(400, 350); c2.lineTo(1520, 350); c2.stroke();
      c2.fillStyle = '#ff4040'; c2.shadowColor = '#ff4040'; c2.shadowBlur = 15;
      c2.beginPath(); c2.arc(400, 350, 10 + 5 * Math.sin(t * 8), 0, 7); c2.fill();
      c2.beginPath(); c2.arc(960, 350, 10 + 5 * Math.sin(t * 8), 0, 7); c2.fill();
      c2.beginPath(); c2.arc(1520, 350, 10 + 5 * Math.sin(t * 8), 0, 7); c2.fill();
      c2.restore();
    }
    if (t > 50.0 && t < 58.0) {
      const o = seg(t, 50.0, 51.0) * (1 - seg(t, 57.5, 58.0));
      chip(uctx, 'أوكرانيا/المفاوضات واقفة + ليبيا/بنغازي (القاعدة اللي اتهجم عليها)', 960, 550, { ax: 0.5, ay: 0.5, o, px: 26, color: '#ff4040', bg: 'rgba(30,6,6,.85)', border: 'rgba(255,100,100,.4)' });
      chip(uctx, '→ الملفات التالتة مش منفصلة، كلها بتتحرك في نفس الشهر', 960, 600, { ax: 0.5, ay: 0.5, o, px: 28, color: '#ffd34d', bg: 'rgba(30,18,6,.85)', border: 'rgba(255,211,77,.4)' });
      chip(uctx, 'الربط بالتوقيت والقرار مش بالجغرافيا', 960, 650, { ax: 0.5, ay: 0.5, o, px: 26, color: '#8fd6ff', bg: 'rgba(6,18,36,.85)', border: 'rgba(100,180,255,.4)' });
    }

    // ---------- شريط الخبر ----------
    lower('l1', 'تحليل', 'الربط بين الملفات | القصص مترابطة بالتوقيت', t, 1.0, 103.0);

    section(t, 'إزاي القصص بتربط ببعض', '');
    bug(t, 'الأسبوع على الخريطة | ١٠ ديسمبر ٢٠٢٦');
    attribution();
    return post;
  },
};
})();
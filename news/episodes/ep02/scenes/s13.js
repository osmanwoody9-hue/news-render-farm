// الحلقة ٢ — المشهد ١٣: سوريا — أولي البأس (تحقق)
// t=0 هو الثانية 895.25 في التسجيل ("وفي سوريا، في حاجة تانية لازم تتقال..."). التوقيتات من words/s13.json.
(() => {
const DARAA = [36.1, 32.6];
const ABEDEEN = [35.95, 32.58]; // قرية عابدين غرب درعا (تقريبي)
const GOLAN = [35.8, 33.0];

const cam = camPath([
  { t: 0,   c: [35.5, 32.8], z: 5.5,  p: 0,  b: 0 },
  { t: 3.0, c: [36.0, 32.6], z: 8.0, p: 18, b: -5, ease: E.inOut },
  { t: 8.0, c: [35.95, 32.58], z: 9.5, p: 28, b: -8, ease: E.out },
  { t: 20.0, c: [35.95, 32.58], z: 9.0, p: 22, b: 0, ease: E.lin },
  { t: 40.0, c: [35.95, 32.58], z: 8.5, p: 15, b: 5, ease: E.lin },
  { t: 70.0, c: [35.95, 32.58], z: 7.5, p: 10, b: 10, ease: E.lin },
  { t: 100.0, c: [35.5, 32.8], z: 6.0, p: 8, b: 15, ease: E.inOut },
  { t: 130.0, c: [35.0, 32.5], z: 5.5, p: 5, b: 20, ease: E.lin },
  { t: 155.0, c: [34.5, 32.0], z: 5.0, p: 0, b: 25, ease: E.lin },
]);

window.SCENE = {
  duration: 160.32,
  async init() { await UNITS.load(); },
  camera: cam,
  draw(t) {
    const post = {};

    // ---------- التمييز: سوريا ----------
    if (t < 158) highlight(['Syria'], 0.18 * seg(t, 0, 1) * (1 - seg(t, 156, 158)), 0.85 * seg(t, 0, 1) * (1 - seg(t, 156, 158)));
    else highlight([], 0, 0);

    // ---------- ليبل درعا وعابدين ----------
    label('daraa', DARAA, 'درعا', t, 0.5, 158, { dy: -40 });
    label('abedeen', ABEDEEN, 'عابدين (تقريبي)', t, 2.6, 158, { dy: -70, dot: true, color: '#ffd34d' });

    // ---------- خط وقف إطلاق النار/المنطقة (رمزي) ----------
    if (t > 2.0 && t < 158) {
      const c = ctx;
      const pts = gcPoints([35.5, 33.2], [36.3, 32.0], 20).map(P);
      c.save(); c.globalAlpha = 0.3 * seg(t, 2.0, 3.0) * (1 - seg(t, 156, 158));
      c.setLineDash([8, 12]); c.strokeStyle = '#8fd6ff'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(...pts[0]); for (const p of pts) c.lineTo(...p); c.stroke();
      chip(uctx, 'خط وقف إطلاق النار (رمزي)', pts[10][0] + 40, pts[10][1] - 30, { o: seg(t, 3.0, 4.0) * (1 - seg(t, 156, 158)), color: '#8fd6ff', px: 22 });
      c.restore();
    }

    // ---------- رواية إسرائيل: ٦ مسلحين قربوا، ضربوا مسيرة فسقطت، مدفعية/دبابات/مروحيات ضربتهم، مروحية ضربت برصاص، ضرر بسيط ----------
    // word index ~694-822 (s=6.42-20.9)
    // الكارت الأيمن: "اللي إسرائيل قالت"
    if (t > 6.4 && t < 158) {
      const o = seg(t, 6.4, 7.2) * (1 - seg(t, 156, 158));
      if (o > 0.05) {
        const c = uctx;
        const x = 1050, y = 220, w = 800, h = 500;
        c.save(); c.globalAlpha = o;
        c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 30; c.shadowOffsetY = 10;
        const g = c.createLinearGradient(x, y, x, y + h);
        g.addColorStop(0, 'rgba(14,22,36,.94)'); g.addColorStop(1, 'rgba(6,10,18,.9)');
        rrect(c, x, y, w, h, 18); c.fillStyle = g; c.fill(); c.shadowColor = 'transparent';
        c.lineWidth = 1.5; c.strokeStyle = 'rgba(255,255,255,.18)'; c.stroke();
        rtext(c, 'اللي إسرائيل قالت', x + w - 30, y + 50, 900, 38, '#ffd34d');
        const lines = [
          '٦ مسلحين قربوا من المنطقة اللي بتسيطر عليها',
          'ضربوا مسيرة → سقطت',
          'المدفعية والدبابات والمروحيات ضربتهم',
          'كل الستة اتقتلوا',
          'مروحية واحدة ضربت برصاص → ضرر بسيط',
        ];
        let ty = y + 100;
        font(c, 700, 28); c.direction = 'rtl'; c.textAlign = 'right'; c.textBaseline = 'top'; c.fillStyle = '#e6ebf3';
        for (const line of lines) { rtext(c, line, x + w - 40, ty, 700, 28, '#e6ebf3'); ty += 42; }
        c.restore();
      }
    }

    // ---------- بيان "أولي البأس" على تليجرام ----------
    // word index ~869-937 (s=22.69-27.87)
    // كارت نصي: "سكرين شوت البيان على تليجرام، أو إعادة بناء بنفس الشكل لو الصورة مش متاحة"
    if (t > 22.7 && t < 158) {
      const o = seg(t, 22.7, 23.5) * (1 - seg(t, 156, 158));
      if (o > 0.05) {
        const c = uctx;
        const x = 1050, y = 750, w = 800, h = 180;
        c.save(); c.globalAlpha = o;
        c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 30; c.shadowOffsetY = 10;
        const g = c.createLinearGradient(x, y, x, y + h);
        g.addColorStop(0, 'rgba(14,22,36,.94)'); g.addColorStop(1, 'rgba(6,10,18,.9)');
        rrect(c, x, y, w, h, 18); c.fillStyle = g; c.fill(); c.shadowColor = 'transparent';
        c.lineWidth = 1.5; c.strokeStyle = 'rgba(255,255,255,.18)'; c.stroke();
        rtext(c, 'بيان «المقاومة الإسلامية في سوريا – أولي البأس» على تليجرام', x + w - 30, y + 40, 900, 32, '#3ddc84');
        rtext(c, '(سكرين شوت / إعادة بناء نفس الشكل — الصورة مش متاحة)', x + w - 30, y + 80, 600, 22, '#8fd6ff');
        rtext(c, 'قالت: أسقطت مسيرة إسرائيلية، واستهدفت مروحية وآليات في درعا', x + w - 30, y + 120, 700, 24, '#e6ebf3');
        c.restore();
      }
    }

    // ---------- مقارنة سطر بسطر: "اللي الجماعة قالته" / "اللي إسرائيل أكدته" ----------
    // word index ~1033-1117 (s=36.61-45.91)
    if (t > 36.6 && t < 158) {
      const o = seg(t, 36.6, 37.5) * (1 - seg(t, 156, 158));
      if (o > 0.05) {
        const c = uctx;
        // كارت يسار: اللي الجماعة قالته
        const x1 = 150, y1 = 220, w1 = 850, h1 = 220;
        c.save(); c.globalAlpha = o;
        c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 30; c.shadowOffsetY = 10;
        let g = c.createLinearGradient(x1, y1, x1, y1 + h1);
        g.addColorStop(0, 'rgba(14,22,36,.94)'); g.addColorStop(1, 'rgba(6,10,18,.9)');
        rrect(c, x1, y1, w1, h1, 18); c.fillStyle = g; c.fill(); c.shadowColor = 'transparent';
        c.lineWidth = 1.5; c.strokeStyle = 'rgba(99,180,120,.5)'; c.stroke();
        rtext(c, 'اللي الجماعة قالته', x1 + w1 - 30, y1 + 50, 900, 38, '#3ddc84');
        rtext(c, '✓ أسقطت مسيرة إسرائيلية', x1 + w1 - 40, y1 + 100, 700, 28, '#e6ebf3');
        rtext(c, '✓ استهدفت مروحية وآليات في درعا', x1 + w1 - 40, y1 + 140, 700, 28, '#e6ebf3');
        c.restore();

        // كارت يمين: اللي إسرائيل أكدته
        const x2 = 1050, y2 = 220, w2 = 800, h2 = 220;
        c.save(); c.globalAlpha = o;
        c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 30; c.shadowOffsetY = 10;
        g = c.createLinearGradient(x2, y2, x2, y2 + h2);
        g.addColorStop(0, 'rgba(14,22,36,.94)'); g.addColorStop(1, 'rgba(6,10,18,.9)');
        rrect(c, x2, y2, w2, h2, 18); c.fillStyle = g; c.fill(); c.shadowColor = 'transparent';
        c.lineWidth = 1.5; c.strokeStyle = 'rgba(255,100,100,.5)'; c.stroke();
        rtext(c, 'اللي إسرائيل أكدته', x2 + w2 - 30, y2 + 50, 900, 38, '#ff4040');
        rtext(c, '✓ المسيرة سقطت', x2 + w2 - 40, y2 + 100, 700, 28, '#e6ebf3');
        rtext(c, '✓ المروحية ضربت برصاص — ضرر بسيط', x2 + w2 - 40, y2 + 140, 700, 28, '#e6ebf3');
        c.restore();

        // سطر مشترك في النص: "المسيرة سقطت ✓، المروحية تضررت ✓"
        chip(uctx, 'المسيرة سقطت ✓    المروحية تضررت ✓', 960, 470, { ax: 0.5, ay: 0.5, o, px: 30, color: '#ffd34d', bg: 'rgba(30,18,6,.85)', border: 'rgba(255,211,77,.4)' });
      }
    }

    // ---------- كارت "مين الستة؟" + ٣ سطور + ختم "ما اتأكدش" ----------
    // word index ~1179-1227 (s=50.96-54.78)
    if (t > 51.0 && t < 158) {
      const o = seg(t, 51.0, 51.8) * (1 - seg(t, 156, 158));
      if (o > 0.05) {
        const c = uctx;
        const x = 150, y = 480, w = 1700, h = 200;
        c.save(); c.globalAlpha = o;
        c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 30; c.shadowOffsetY = 10;
        const g = c.createLinearGradient(x, y, x, y + h);
        g.addColorStop(0, 'rgba(30,6,6,.94)'); g.addColorStop(1, 'rgba(18,4,4,.9)');
        rrect(c, x, y, w, h, 18); c.fillStyle = g; c.fill(); c.shadowColor = 'transparent';
        c.lineWidth = 2; c.strokeStyle = 'rgba(255,100,100,.6)'; c.stroke();
        rtext(c, 'مين الستة؟', x + w - 30, y + 50, 900, 44, '#ff4040');
        const items = [
          'البيان مش بيسميهم ولا بيقول إنهم بتوعه',
          'إسرائيل ما أكدتش هوياتهم، وبتفحص لو كانوا متوجهين من إيران أو مرتبطين بداعش',
          'رواية إن فيهم أوزبك وتاجيك — مصدرها منشورات تليجرام من غير دليل مستقل',
        ];
        let ty = y + 100;
        font(c, 700, 28); c.direction = 'rtl'; c.textAlign = 'right'; c.textBaseline = 'top'; c.fillStyle = '#ffd34d';
        for (const item of items) { rtext(c, item, x + w - 40, ty, 700, 28, '#ffd34d'); ty += 36; }
        c.restore();

        // أختام "ما اتأكدش" على كل سطر
        stamp('unv_who1', 1800, 530, 'ما اتأكدش', t, 51.0, 158, 5);
        stamp('unv_who2', 1800, 570, 'ما اتأكدش', t, 51.0, 158, -4);
        stamp('unv_who3', 1800, 610, 'ما اتأكدش', t, 51.0, 158, 3);
      }
    }

    // ---------- روايتين للبيان: "تبني صريح" و"إشادة" ----------
    // word index ~1293-1417 (s=66.26-74.5)
    if (t > 66.3 && t < 158) {
      const o = seg(t, 66.3, 67.2) * (1 - seg(t, 156, 158));
      if (o > 0.05) {
        const c = uctx;
        // يسار: تبني صريح
        const x1 = 150, y1 = 720, w1 = 820, h1 = 160;
        c.save(); c.globalAlpha = o;
        c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 30; c.shadowOffsetY = 10;
        let g = c.createLinearGradient(x1, y1, x1, y1 + h1);
        g.addColorStop(0, 'rgba(14,22,36,.94)'); g.addColorStop(1, 'rgba(6,10,18,.9)');
        rrect(c, x1, y1, w1, h1, 18); c.fillStyle = g; c.fill(); c.shadowColor = 'transparent';
        c.lineWidth = 1.5; c.strokeStyle = 'rgba(99,180,120,.5)'; c.stroke();
        rtext(c, 'رواية ١: تبني صريح', x1 + w1 - 30, y1 + 50, 900, 36, '#3ddc84');
        rtext(c, 'البيان بيقول إنهم تبنوا العملية صراحة', x1 + w1 - 40, y1 + 100, 700, 26, '#e6ebf3');
        c.restore();

        // يمين: إشادة
        const x2 = 1050, y2 = 720, w2 = 820, h2 = 160;
        c.save(); c.globalAlpha = o;
        c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 30; c.shadowOffsetY = 10;
        g = c.createLinearGradient(x2, y2, x2, y2 + h2);
        g.addColorStop(0, 'rgba(14,22,36,.94)'); g.addColorStop(1, 'rgba(6,10,18,.9)');
        rrect(c, x2, y2, w2, h2, 18); c.fillStyle = g; c.fill(); c.shadowColor = 'transparent';
        c.lineWidth = 1.5; c.strokeStyle = 'rgba(255,211,77,.5)'; c.stroke();
        rtext(c, 'رواية ٢: إشادة من غير تبني', x2 + w2 - 30, y2 + 50, 900, 36, '#ffd34d');
        rtext(c, 'البيان بيقول إنهم أشادوا بالعملية من غير ما يتبنوها', x2 + w2 - 40, y2 + 100, 700, 26, '#e6ebf3');
        c.restore();

        chip(uctx, '«تبني صريح» و«إشادة» — روايتين للبيان نفسه', 960, 830, { ax: 0.5, ay: 0.5, o, px: 28, color: '#ffd34d', bg: 'rgba(30,18,6,.85)', border: 'rgba(255,211,77,.4)' });
      }
    }

    // ---------- الفيديو المضلل: كارت + ختم "ما اتأكدش/مضلل" ----------
    // word index ~1443-1552 (s=74.5-86.54)
    if (t > 74.5 && t < 158) {
      const o = seg(t, 74.5, 75.5) * (1 - seg(t, 156, 158));
      if (o > 0.05) {
        const c = uctx;
        const x = 150, y = 900, w = 1700, h = 200;
        c.save(); c.globalAlpha = o;
        c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 30; c.shadowOffsetY = 10;
        const g = c.createLinearGradient(x, y, x, y + h);
        g.addColorStop(0, 'rgba(30,6,6,.94)'); g.addColorStop(1, 'rgba(18,4,4,.9)');
        rrect(c, x, y, w, h, 18); c.fillStyle = g; c.fill(); c.shadowColor = 'transparent';
        c.lineWidth = 3; c.strokeStyle = 'rgba(255,50,50,.8)'; c.stroke();
        rtext(c, 'الفيديو المنتشر ومنسوب للعملية: مضلل (منصة تأكد)', x + w - 30, y + 50, 900, 38, '#ff4040');
        rtext(c, 'أقدم نسخة منشورة على إنستجرام يوم ١٥ نوفمبر — قبل العملية بـ ١٩ يوم', x + w - 30, y + 100, 700, 28, '#ffb3b3');
        rtext(c, 'الحساب اللي نشرها قال إنها في اليمن', x + w - 30, y + 140, 700, 28, '#ffb3b3');
        c.restore();
        stamp('video_misleading', 1600, 950, 'مضلل — ما اتأكدش', t, 74.5, 158, -8);
      }
    }

    // ---------- هوية الجماعة: تايم لاين + كارت "مين بيدعمها؟" ----------
    // word index ~1599-1747 (s=89.36-114.66)
    if (t > 89.4 && t < 158) {
      const o = seg(t, 89.4, 90.2) * (1 - seg(t, 156, 158));
      if (o > 0.05) {
        const c = uctx;
        // تايم لاين صغير
        chip(uctx, 'يناير ٢٠٢٥: «جبهة تحرير الجنوب»', 200, 250, { ax: 0, ay: 0, o, px: 24, color: '#8fd6ff', bg: 'rgba(6,18,30,.85)', border: 'rgba(100,180,255,.4)' });
        chip(uctx, '٤ مارس ٢٠٢٥: أعلنت اسمها الحالي «المقاومة الإسلامية في سوريا – أولي البأس»', 200, 290, { ax: 0, ay: 0, o, px: 24, color: '#8fd6ff', bg: 'rgba(6,18,30,.85)', border: 'rgba(100,180,255,.4)' });

        // كارت "مين بيدعمها؟" بتالت سطور
        const x = 150, y = 350, w = 850, h = 220;
        c.save(); c.globalAlpha = o;
        c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 30; c.shadowOffsetY = 10;
        const g = c.createLinearGradient(x, y, x, y + h);
        g.addColorStop(0, 'rgba(14,22,36,.94)'); g.addColorStop(1, 'rgba(6,10,18,.9)');
        rrect(c, x, y, w, h, 18); c.fillStyle = g; c.fill(); c.shadowColor = 'transparent';
        c.lineWidth = 1.5; c.strokeStyle = 'rgba(255,211,77,.5)'; c.stroke();
        rtext(c, 'مين بيدعمها؟', x + w - 30, y + 50, 900, 38, '#ffd34d');
        const lines = [
          'معهد واشنطن: تصنفها مرتبطة بإيران',
          'وكالة الاتحاد الأوروبي للجوء: رجحت ارتباطها بإيران وحزب الله',
          'الجماعة تقول: مستقلة — مصدر مطلع قال لـ يورونيوز: أقرب لحالة إعلامية منها لتنظيم عسكري',
        ];
        let ty = y + 100;
        font(c, 700, 26); c.direction = 'rtl'; c.textAlign = 'right'; c.textBaseline = 'top'; c.fillStyle = '#e6ebf3';
        for (const line of lines) { rtext(c, line, x + w - 40, ty, 700, 26, '#e6ebf3'); ty += 36; }
        c.restore();
      }
    }

    // ---------- كارت "٧ هجمات مدعاة — مش كلها اتأكدت" ----------
    // word index ~1843-1952 (s=120.24-124.88)
    if (t > 120.2 && t < 158) {
      const o = seg(t, 120.2, 121.0) * (1 - seg(t, 156, 158));
      if (o > 0.05) {
        const c = uctx;
        const x = 1050, y = 350, w = 800, h = 160;
        c.save(); c.globalAlpha = o;
        c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 30; c.shadowOffsetY = 10;
        const g = c.createLinearGradient(x, y, x, y + h);
        g.addColorStop(0, 'rgba(30,18,6,.94)'); g.addColorStop(1, 'rgba(18,10,4,.9)');
        rrect(c, x, y, w, h, 18); c.fillStyle = g; c.fill(); c.shadowColor = 'transparent';
        c.lineWidth = 2; c.strokeStyle = 'rgba(255,180,60,.6)'; c.stroke();
        rtext(c, '٧ هجمات مدعاة — مش كلها اتأكدت', x + w - 30, y + 50, 900, 38, '#ffd34d');
        rtext(c, 'تحقيق إسرائيلي على ~٢١ ألف رسالة تيليجرام', x + w - 40, y + 100, 700, 26, '#e6ebf3');
        c.restore();
        stamp('unv_7', 1600, 380, 'ما اتأكدش', t, 120.2, 158, 4);
      }
    }

    // ---------- تحليل أخير ----------
    // word index ~1953-1977 (s=124.88-128.08)
    if (t > 124.9 && t < 158) {
      const o = seg(t, 124.9, 125.7) * (1 - seg(t, 156, 158));
      if (o > 0.05) {
        chip(uctx, 'الجماعة قالت حاجتين، والتنين مش من عندها: مسيرة سقطت، مروحية تضررت. إسرائيل أكدت الحاجات — عندنا بيان مسنود على وقائع، وستة من غير أسماء', 300, 600, { ax: 0, ay: 0, o, px: 26, color: '#8fd6ff', bg: 'rgba(6,18,30,.85)', border: 'rgba(100,180,255,.4)' });
      }
    }

    // ---------- شريط الخبر/التحليل ----------
    lower('l1', 'خبر', '٤ ديسمبر | اشتباك قرب عابدين غرب درعا', t, 2.0, 25.0);
    lower('l2', 'خبر', 'بيان «أولي البأس» على تليجرام: أسقطت مسيرة، استهدفت مروحية', t, 26.0, 40.0);
    lower('l3', 'تحليل', 'المقارنة: المسيرة سقطت ✓، المروحية تضررت ✓ — الجزء المادي مش مخترع', t, 41.0, 60.0);
    lower('l4', 'تحليل', 'مين الستة؟ — البيان مش بيسميهم، إسرائيل ما أكدتش، أوزبك/تاجيك بلا دليل', t, 61.0, 90.0);
    lower('l5', 'تحليل', 'روايتين للبيان: تبني صريح / إشادة — والفيديو المنتشر: مضلل (أقدم نسخة ١٥ نوفمبر)', t, 91.0, 115.0);
    lower('l6', 'تحليل', 'هوية الجماعة: ظهرت يناير ٢٠٢٥، معهد واشنطن يصنفها مرتبطة بإيران، الجماعة تقول مستقلة', t, 116.0, 140.0);
    lower('l7', 'تحليل', '٧ هجمات مدعاة — مش كلها اتأكدت. بيان مسنود على وقائع، وستة من غير أسماء', t, 141.0, 160.0);

    section(t, 'سوريا | أولي البأس (تحقق)', '');
    bug(t, 'الأسبوع على الخريطة | ١٠ ديسمبر ٢٠٢٦');
    attribution();
    return post;
  },
};
})();
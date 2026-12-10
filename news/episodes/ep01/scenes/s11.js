// مشهد 11 — إيران وهرمز وF-16 (113.5ث، توقيت Whisper). كتابة Claude بعد مراجعة مسودة Nemotron
// قاعدة F-16: المسار بيتقطع عند علامة استفهام (مفيش انفجار)، و٤ روايات متساوية، ومفيش رواية بتتقدّم كحقيقة.
// «قرب عمان» في قصة يونيو مش متحدد على الخريطة عمداً (عُمان ولا عمّان؟) — بنحط الدول اللي اتضربت بس.
(() => {
const HORMUZ = [56.45, 26.57], DOHA = [51.53, 25.29], TEHRAN = [51.39, 35.69], SANAA = [44.21, 15.35];
const BAHRAIN = [50.55, 26.07], KUWAIT = [47.98, 29.37], AMMAN = [35.93, 31.95];
const F0 = [53.6, 25.7], F1 = [55.9, 26.15]; // مسار الطيارة لحد علامة الاستفهام
const P_ = {};
const cam = camPath([
  { t: 0,     c: [54.0, 27.2], z: 5.0, p: 0, b: 0 },
  { t: 3.0,   c: [54.0, 27.0], z: 5.4, p: 10, b: 0, ease: E.inOut },
  { t: 15.8,  c: [54.2, 27.0], z: 5.5, p: 12, b: 0, ease: E.lin },
  { t: 18.0,  c: [55.2, 26.4], z: 6.6, p: 22, b: -4, ease: E.inOut },
  { t: 26.5,  c: [55.3, 26.4], z: 6.8, p: 24, b: -5, ease: E.lin },
  { t: 29.0,  c: [54.5, 27.0], z: 5.6, p: 10, b: 0, ease: E.inOut },
  { t: 64.6,  c: [54.0, 27.0], z: 5.5, p: 10, b: 0, ease: E.lin },
  { t: 67.5,  c: [50.0, 25.0], z: 3.9, p: 0, b: 0, ease: E.inOut },
  { t: 88.6,  c: [50.0, 25.0], z: 3.9, p: 0, b: 0, ease: E.lin },
  { t: 91.0,  c: [44.0, 30.5], z: 4.3, p: 0, b: 0, ease: E.inOut },
  { t: 104.6, c: [44.5, 30.5], z: 4.3, p: 0, b: 0, ease: E.lin },
  { t: 111.0, c: [47.0, 31.0], z: 3.8, p: 0, b: 0, ease: E.inOut },
  { t: 113.5, c: [26.0, 42.0], z: 3.4, p: 0, b: 0, ease: E.in },
]);
// تعتيم الخريطة ورا الكروت
function dim(a) { if (a <= 0) return; uctx.save(); uctx.globalAlpha = 0.5 * a; uctx.fillStyle = '#05080f'; uctx.fillRect(0, 0, 1920, 1080); uctx.restore(); }
// كارت رواية: مصدر فوق + الرواية تحت
function claim(x, y, src, txt, t, tin, tout, col) {
  if (t < tin || t > tout + 0.6) return;
  const o = seg(t, tin, tin + 0.4) * (1 - seg(t, tout, tout + 0.6)), s = lerp(0.85, 1, E.outBack(seg(t, tin, tin + 0.5)));
  chip(uctx, src, x, y - 38, { o, s: 0.8 * s, color: col, border: col });
  chip(uctx, txt, x, y + 26, { o, s: 1.05 * s, color: '#fff', border: col });
}
function plane(x, y, ang, a) {
  uctx.save(); uctx.translate(x, y); uctx.rotate(ang); uctx.globalAlpha = a;
  uctx.beginPath(); uctx.moveTo(22, 0); uctx.lineTo(-14, -10); uctx.lineTo(-8, 0); uctx.lineTo(-14, 10); uctx.closePath();
  uctx.fillStyle = '#fff'; uctx.shadowColor = '#000'; uctx.shadowBlur = 10; uctx.fill(); uctx.restore();
}
window.SCENE = {
  duration: 113.5,
  async init() { P_.g = await loadPortrait('غوتيريش'); P_.a = await loadPortrait('عباس-عراقجي'); P_.t = await loadPortrait('ترامب'); },
  camera: cam,
  draw(t) {
    const post = {};
    // ---------- الدول ----------
    const kI = seg(t, 0.5, 1.5) * (1 - seg(t, 26.0, 27.0));
    if (t < 27) highlight(['Iran'], 0.1 * kI, 0.7 * kI, '#ffb366');
    else if (t >= 27 && t <= 64.8) highlight([], 0, 0);
    else if (t > 64.8 && t < 88.8) { const k = seg(t, 65, 66) * (1 - seg(t, 88, 88.8)); highlight(['Iran'], 0.12 * k, 0.8 * k, '#ff6b6b'); }
    else if (t > 88.8 && t < 105) {
      const k = 1 - seg(t, 104.3, 105);
      if (t < 98.5) highlight(['Iran'], 0.1 * seg(t, 89, 90) * k, 0.7 * seg(t, 89, 90) * k, '#ff6b6b');
      else highlight(['Bahrain', 'Kuwait', 'Jordan'], 0.2 * seg(t, 98.5, 99.2) * k, 0.9 * seg(t, 98.5, 99.2) * k, '#ffd93d');
    }

    // ---------- الدوحة وهرمز ----------
    if (t > 1.0 && t < 26.8) pulse(HORMUZ, t, { r: 26, color: '#ffaa44', alpha: 0.7 * seg(t, 5.5, 6.3) * (1 - seg(t, 26, 26.8)), rings: 2 });
    label('hormuz', HORMUZ, 'مضيق هرمز', t, 6.2, 26.2, { dy: -40, color: '#ffcc88' });
    label('doha', DOHA, 'الدوحة', t, 2.8, 10.4, { dy: -36 });
    portrait('guterres', { x: 1430, y: 720, t, tin: 0.6, tout: 10.3, name: 'أنطونيو غوتيريش', role: 'الأمين العام للأمم المتحدة', img: P_.g, acc: '#88ccff' });
    if (t > 5.6 && t < 10.6) chip(uctx, 'إيران تفتح مضيق هرمز', 700, 300, { o: seg(t, 5.6, 6.0) * (1 - seg(t, 10.0, 10.6)), color: '#ffcc88', border: '#ffaa44' });
    if (t > 7.8 && t < 10.6) chip(uctx, '↔  أمريكا تقبل حق إيران في التخصيب المحلي', 700, 390, { o: seg(t, 7.8, 8.2) * (1 - seg(t, 10.0, 10.6)), color: '#9cc2ff', border: '#4d8dff', s: 0.9 });
    portrait('araghchi', { x: 1430, y: 720, t, tin: 10.8, tout: 15.4, name: 'عباس عراقجي', role: 'وزير خارجية إيران', img: P_.a, acc: '#ffaa44' });
    if (t > 12.4 && t < 15.9) chip(uctx, '«في أي لحظة الأمور ممكن تخرج عن السيطرة»', 760, 330, { o: seg(t, 12.4, 12.9) * (1 - seg(t, 15.3, 15.9)), s: lerp(1.1, 1, E.outBack(seg(t, 12.4, 13.1))), color: '#ffcc88', border: '#ffaa44' });

    // ---------- F-16: المسار بيقف عند علامة استفهام ----------
    if (t > 16.8 && t < 26.6) {
      const k = E.out(seg(t, 16.8, 18.3)), out = 1 - seg(t, 25.9, 26.6);
      const pa = P(F0), pb = P(F1), x = lerp(pa[0], pb[0], k), y = lerp(pa[1], pb[1], k) - Math.sin(k * Math.PI) * 30;
      uctx.save(); uctx.globalAlpha = 0.8 * out; uctx.strokeStyle = '#fff'; uctx.lineWidth = 3; uctx.setLineDash([6, 8]);
      uctx.beginPath(); for (let i = 0; i <= 30; i++) { const kk = k * i / 30; const xx = lerp(pa[0], pb[0], kk), yy = lerp(pa[1], pb[1], kk) - Math.sin(kk * Math.PI) * 30; i ? uctx.lineTo(xx, yy) : uctx.moveTo(xx, yy); } uctx.stroke(); uctx.restore();
      if (t < 18.4) plane(x, y, -0.15, out);
      if (t > 18.3) chip(uctx, '؟', x, y, { o: seg(t, 18.3, 18.6) * out, s: lerp(1.8, 1.4, E.out(seg(t, 18.3, 18.8))), color: '#ffd93d', border: '#ffd93d' });
      chip(uctx, 'F-16 أمريكية', x, y - 70, { o: seg(t, 17.4, 17.8) * out, color: '#fff', s: 0.85 });
    }
    if (t > 21.2 && t < 26.6) chip(uctx, '✓ الطيار اتنقذ', 560, 330, { o: seg(t, 21.2, 21.6) * (1 - seg(t, 25.9, 26.6)), color: '#3ddc84', border: '#3ddc84', s: 0.9 });
    if (t > 23.7 && t < 26.6) chip(uctx, 'القيادة المركزية: «السبب تحت التحقيق»', 560, 420, { o: seg(t, 23.7, 24.1) * (1 - seg(t, 25.9, 26.6)), color: '#9cc2ff', border: '#4d8dff', s: 0.9 });

    // ---------- ٤ روايات (شبكة ثابتة فوق الشريط) ----------
    dim(seg(t, 26.7, 27.4) * (1 - seg(t, 64.2, 65)));
    claim(560, 330, 'وكالة مهر الإيرانية', '«الدفاع الجوي أسقطها»', t, 27.2, 64.2, '#ffaa44');
    if (t > 31.4 && t < 64.8) chip(uctx, 'سحبت الخبر: «غير دقيق»', 560, 420, { o: seg(t, 31.4, 31.8) * (1 - seg(t, 64.2, 64.8)), color: '#ffd93d', border: '#ffd93d', s: 0.7 });
    claim(1360, 330, 'قيادة الجيش الإيراني', '«طيارة أمريكية تانية ضربتها بالغلط»', t, 33.8, 64.2, '#ffaa44');
    claim(560, 580, 'مصادر أمريكية — Air & Space Forces · إيران إنترناشيونال · فرانس 24', 'نيران صديقة', t, 39.3, 64.2, '#9cc2ff');
    if (t > 49.0 && t < 64.8) chip(uctx, 'مصادر مجهولة.. مش بيان رسمي', 560, 670, { o: seg(t, 49.0, 49.4) * (1 - seg(t, 64.2, 64.8)), color: '#cfd6e4', s: 0.7 });
    claim(1360, 580, 'واشنطن بوست عن مسؤول أمريكي', 'التقييم الأولي: صاروخ إيراني', t, 51.9, 64.2, '#9cc2ff');
    portrait('trump', { x: 1360, y: 760, t, tin: 57.0, tout: 61.2, name: 'ترامب', role: '«ممكن اتضربت.. وممكن مشكلة في الطيارة»', img: P_.t, acc: '#ffd93d' });
    stamp('noconf', 960, 790, 'مافيش تأكيد مستقل', t, 61.9, 64.2, -6);

    // ---------- الخيط: حرب أمريكا وإيران ----------
    if (t > 67.4 && t < 75) chip(uctx, 'حرب أمريكا وإيران — حوالي ٩ لـ ١٠ شهور', 960, 280, { o: seg(t, 67.4, 67.9) * (1 - seg(t, 74.4, 75)), color: '#ffaaaa', border: '#ff3333' });
    label('houthi', SANAA, 'الحوثيين', t, 71.2, 74.6, { dy: -36, color: '#ff8a8a' });
    label('gulf', [51.2, 27.6], 'الخليج', t, 71.7, 74.6, { dy: -10, dot: false, color: '#ffcc88' });
    label('hormuz2', HORMUZ, 'هرمز', t, 72.4, 74.6, { dy: -36, color: '#ffcc88' });
    if (t > 73.4 && t < 75) {
      const [cx, cy] = P([50.0, 23.5]), k = E.inOut(seg(t, 73.4, 74.2));
      ctx.save(); ctx.globalAlpha = 1 - seg(t, 74.4, 75); ctx.strokeStyle = '#ffd93d'; ctx.lineWidth = 4; ctx.setLineDash([14, 10]);
      ctx.beginPath(); ctx.ellipse(cx, cy, 330, 250, 0, -Math.PI / 2, -Math.PI / 2 + k * Math.PI * 2); ctx.stroke(); ctx.restore();
    }

    // ---------- الحادثة اختبار ----------
    dim(seg(t, 74.9, 75.5) * (1 - seg(t, 88.2, 88.9)));
    if (t > 75.0 && t < 88.9) chip(uctx, 'الحادثة دي اختبار أكتر منها خبر', 960, 290, { o: seg(t, 75, 75.4) * (1 - seg(t, 88.2, 88.9)), s: 1.08, color: '#fff', border: '#ffd93d' });
    claim(560, 500, 'لو الصاروخ إيراني', 'الطيران الأمريكي لسه بيتضرب', t, 77.3, 88.2, '#ff8a8a');
    claim(1360, 500, 'لو نيران صديقة', 'إيران: «أمريكا بتغلط»', t, 82.1, 88.2, '#9cc2ff');
    if (t > 86.2 && t < 88.9) chip(uctx, 'وكل طرف عنده سبب يختار روايته', 960, 700, { o: seg(t, 86.2, 86.6) * (1 - seg(t, 88.2, 88.9)), color: '#ffd93d', border: '#ffd93d', s: 0.9 });

    // ---------- سابقة يونيو (المصدر: إيران إنترناشيونال) ----------
    const J = (s, tin, i) => { if (t > tin && t < 105) chip(uctx, s, 400, 300 + i * 84, { o: seg(t, tin, tin + 0.4) * (1 - seg(t, 104.4, 105)), color: '#fff', border: '#ffaa44', s: 0.8 }); };
    if (t > 89.0 && t < 105) chip(uctx, 'حسب إيران إنترناشيونال', 400, 230, { o: seg(t, 89, 89.4) * (1 - seg(t, 104.4, 105)), color: '#cfd6e4', s: 0.62 });
    J('يونيو: أمريكا اتهمت إيران بإسقاط أباتشي', 91.2, 0);
    J('← أمريكا ضربت', 96.5, 1);
    J('← إيران ردت', 97.3, 2);
    label('tehran', TEHRAN, 'إيران', t, 89.5, 104.6, { dy: -36, color: '#ff8a8a' });
    [[BAHRAIN, 'البحرين', 98.7], [KUWAIT, 'الكويت', 99.7], [AMMAN, 'الأردن', 100.2]].forEach(([ll, n, tin]) => {
      if (t > tin - 0.4 && t < 105) arc(TEHRAN, ll, E.inOut(seg(t, tin - 0.4, tin + 0.4)), { color: '#ff3333', width: 3, dash: [10, 8], lift: 0.16, alpha: 1 - seg(t, 104.3, 105), head: true });
      label('j' + n, ll, n, t, tin, 104.6, { dy: 34, color: '#ffd93d' });
    });
    if (t > 101.4 && t < 105) chip(uctx, 'لو التحقيق شاور على إيران.. الجولة ممكن تتكرر', 560, 760, { o: seg(t, 101.4, 101.8) * (1 - seg(t, 104.4, 105)), color: '#ffaaaa', border: '#ff3333', s: 0.9 });

    // ---------- رجوع لكلام عراقجي ----------
    portrait('araghchi2', { x: 1430, y: 650, t, tin: 105.4, tout: 110.4, name: 'عباس عراقجي', role: 'وزير خارجية إيران', img: P_.a, acc: '#ffaa44' });
    if (t > 106.4 && t < 111) chip(uctx, '«في أي لحظة الأمور ممكن تخرج عن السيطرة»', 700, 330, { o: seg(t, 106.4, 106.9) * (1 - seg(t, 110.4, 111)), s: 1.05, color: '#ffcc88', border: '#ffaa44' });

    lower('l1', 'خبر', 'غوتيريش من الدوحة: الأزمة تتحل لو إيران فتحت هرمز وأمريكا قبلت التخصيب', t, 0.4, 10.6);
    lower('l2', 'خبر', 'عراقجي: الأمور ممكن تخرج عن السيطرة في أي لحظة', t, 10.8, 15.8);
    lower('l3', 'خبر', 'إسقاط F-16 أمريكية قرب هرمز.. والطيار اتنقذ', t, 15.9, 26.5);
    lower('l4', 'خبر', 'F-16: أربع روايات.. ومافيش تأكيد مستقل لأي واحدة', t, 26.7, 64.6);
    lower('l5', 'تحليل', 'حرب أمريكا وإيران.. الخيط اللي بيربط معظم الملفات', t, 64.9, 74.7);
    lower('l6', 'تحليل', 'الحادثة اختبار أكتر منها خبر', t, 74.9, 88.7);
    lower('l7', 'تحليل', 'سابقة يونيو: اتهام ← ضربة أمريكية ← رد إيراني', t, 88.8, 104.8);
    lower('l8', 'تحليل', 'ومن الخليج.. لأوروبا الشرقية', t, 110.9, 113.5);
    section(t, 'إيران وهرمز', '');
    bug(t, 'الأسبوع على الخريطة | ٥ ديسمبر ٢٠٢٦');
    attribution();
    return post;
  },
};
})();

// الحلقة ٢ — المشهد ١١: غزة — الشتا والخيام + المناشدة (البند ١٠ + المناشدة)
// t=0 هو الثانية 629.47 في التسجيل ("وفي غزة، الملف اللي وقفنا عنده..."). التوقيتات من words/s11.json.
// الصور الحقيقية: item-10-gaza-flooded-tent-01.jpg + item-10-gaza-flooded-camp-02.jpg
// المصدر على الشاشة: عمر عشتاوي/HL/Getty Images. مفيش وحدات عسكرية في المشهد، فمفيش تحميل units.js.
(() => {
const GAZA = [34.45, 31.50];
const TENT = '/news/library/photos/item-10-gaza-flooded-tent-01.jpg';
const CAMP = '/news/library/photos/item-10-gaza-flooded-camp-02.jpg';
const CREDIT = 'صورة: عمر عشتاوي/HL/Getty Images';

const cam = camPath([
  { t: 0,      c: [34.0, 31.3],  z: 6.8, p: 12, b: 0 },
  { t: 6,      c: GAZA,           z: 8.0, p: 18, b: -4, ease: E.inOut },
  { t: 109.37, c: GAZA,           z: 8.3, p: 20, b: -6, ease: E.lin },
  { t: 223.2,  c: GAZA,           z: 8.3, p: 20, b: -6, ease: E.lin },
]);

const photos = {};
// كارت صورة حقيقية: الصورة + جملة مكتوبة عليها (نفس نمط s03)
function photoCard(t, tin, tout, img, x, y, w, h, caption) {
  if (!img || t < tin || t > tout + 0.4) return;
  const o = seg(t, tin, tin + 0.5) * (1 - seg(t, tout, tout + 0.4));
  if (o <= 0.02) return;
  const c = uctx;
  c.save(); c.globalAlpha = o;
  c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 30; c.shadowOffsetY = 10;
  rrect(c, x, y, w, h, 16); c.fillStyle = 'rgba(8,12,20,.92)'; c.fill(); c.shadowColor = 'transparent';
  c.lineWidth = 1.5; c.strokeStyle = 'rgba(255,255,255,.2)'; c.stroke();
  const iw = w - 24, ih = h - 110;
  const sc = Math.max(iw / img.width, ih / img.height);
  const dw = img.width * sc, dh = img.height * sc;
  c.save(); rrect(c, x + 12, y + 12, iw, ih, 10); c.clip();
  c.drawImage(img, x + 12 + (iw - dw) / 2, y + 12 + (ih - dh) / 2, dw, dh); c.restore();
  font(c, 700, 28); c.direction = 'rtl'; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillStyle = '#fff'; c.fillText(caption, x + w / 2, y + h - 52);
  c.restore();
}
function chipAt(t, tin, tout, text, x, y, opts) {
  if (t < tin || t > tout) return;
  const o = seg(t, tin, tin + 0.5) * (1 - seg(t, tout - 0.4, tout));
  if (o > 0.02) chip(uctx, text, x, y, Object.assign({ ax: 0, ay: 0.5, o, px: 30, color: '#ffd34d', bg: 'rgba(30,18,6,.85)', border: 'rgba(255,211,77,.4)' }, opts || {}));
}
// شاشة سودة للمناشدة: الكلام بيتكتب سطر سطر، كل سطر على كلمته
function blackCard(t, tin, tout, lines, cx) {
  if (t < tin || t > tout) return;
  const o = seg(t, tin, tin + 0.6) * (1 - seg(t, tout - 0.4, tout));
  if (o <= 0.02) return;
  const c = uctx;
  c.save(); c.globalAlpha = o;
  c.fillStyle = '#000'; c.fillRect(0, 0, W, H);
  const x = cx || W / 2, y0 = 540 - (lines.length - 1) * 62;
  c.direction = 'rtl'; c.textAlign = 'center'; c.textBaseline = 'middle';
  lines.forEach((ln, i) => {
    const lo = seg(t, ln.at, ln.at + 0.6);
    if (lo <= 0.02) return;
    c.save(); c.globalAlpha = o * lo;
    font(c, ln.wt || 800, ln.px || 46);
    c.fillStyle = ln.color || '#fff';
    c.fillText(ln.text, x, y0 + i * 124);
    c.restore();
  });
  c.restore();
}

window.SCENE = {
  duration: 223.2,
  async init() {
    photos.tent = await loadImg(TENT);
    photos.camp = await loadImg(CAMP);
  },
  camera: cam,
  draw(t) {
    const post = {};

    // ---------- التمييز + ليبل غزة (لحد الشاشة السودا) ----------
    highlight([], 0, 0); // من غير تظليل: مضلع فلسطين بيبان شريط أخضر غريب على الزوم ده
    label('gaza', GAZA, 'غزة', t, 0.6, 109.0, { dy: -46 });
    // «وفي» from words/s11.json — s=0.00
    if (t > 0 && t < 16) pulse(GAZA, t, { r: 34, color: '#8fd6ff', alpha: seg(t, 0.5, 1.5) * (1 - seg(t, 15, 16)), period: 2.4 });

    // ---------- تالت عواصف من ٧ نوفمبر ----------
    // «من» from words/s11.json — s=5.78
    chipAt(t, 5.78, 16.4, 'غزة — من ٧ نوفمبر: تالت عواصف', 200, 250,
      { color: '#8fd6ff', bg: 'rgba(6,18,30,.85)', border: 'rgba(100,180,255,.4)' });

    // ---------- أرقام متتابعة (شمال) + كارت الخيمة الغرقانة (يمين) ----------
    // «سلطات» from words/s11.json — s=16.69 (صف الأرقام: «أعلنت أكتر من ألف موقع نزوح»)
    chipAt(t, 16.69, 46.7, 'سلطات غزة: +١٠٠٠ موقع «كارثة»', 200, 260, { px: 29, color: '#ff9999', bg: 'rgba(30,6,6,.85)', border: 'rgba(255,100,100,.4)' });
    // «أن» from words/s11.json — s=22.57 (صف الكارت الكبير: «أكتر من ١٠٣ آلاف خيمة اتغرقت أو اتضررت»)
    photoCard(t, 22.57, 46.7, photos.tent, 1060, 250, 660, 470, '١٠٣ آلاف خيمة اتغرقت أو اتضررت');
    // «أن» from words/s11.json — s=22.57
    credit(t, CREDIT, 22.57, 46.7);
    // «والضرر» from words/s11.json — s=26.63
    chipAt(t, 26.63, 46.7, '٢٢٠ ألف متضرر', 200, 340);
    // «ومكتب» from words/s11.json — s=30.38
    chipAt(t, 30.38, 46.7, 'الأمم المتحدة: ١.٩٨ مليون محتاج مأوى', 200, 420, { px: 29 });
    // «وأن» from words/s11.json — s=39.52
    chipAt(t, 39.52, 46.7, '٩٥٠ ألف في ٩٨٩ موقع خطر', 200, 500, { color: '#ff9999', bg: 'rgba(30,6,6,.85)', border: 'rgba(255,100,100,.4)' });

    // ---------- موجة جديدة + الطفل + مخيم الميناء ----------
    // «والموجة» from words/s11.json — s=46.95
    chipAt(t, 46.95, 52.6, 'الأحد ٦ ديسمبر: موجة جديدة لحد التلات', 200, 260,
      { color: '#8fd6ff', bg: 'rgba(6,18,30,.85)', border: 'rgba(100,180,255,.4)' });
    // «واللي» from words/s11.json — s=52.81 (نصي بس، من غير صورة طفل)
    chipAt(t, 52.81, 59.4, 'طفل عنده ٥ سنين مات غرقاً — الأسبوع الماضي', 200, 260,
      { px: 29, color: '#ff9999', bg: 'rgba(30,6,6,.85)', border: 'rgba(255,100,100,.4)' });
    // «ست» from words/s11.json — s=59.66
    photoCard(t, 59.66, 71.3, photos.camp, 1060, 250, 660, 470, 'مخيم الميناء — خيمة اتغرقت، وطفل عنده ٤ أيام');
    // «ست» from words/s11.json — s=59.66
    credit(t, CREDIT, 59.66, 71.3);
    chipAt(t, 59.66, 71.3, 'ولدت ٣ ديسمبر، ورجعت لخيمتها بعد ساعات', 200, 300, { px: 28, color: '#fff', bg: 'rgba(8,14,24,.85)', border: 'rgba(255,255,255,.25)' });

    // ---------- المطالبة بفتح ممرات ----------
    // «وحكومة» from words/s11.json — s=71.52
    chipAt(t, 71.52, 86.0, 'المطالبة: فتح ممرات للمعدات والمضخات والوقود', 200, 280, { px: 29 });
    // «وقالت» from words/s11.json — s=81.54
    chipAt(t, 81.54, 86.0, 'ومحتاجة بيوت متنقلة ومواد بناء بسرعة', 200, 360, { px: 29, color: '#fff', bg: 'rgba(8,14,24,.85)', border: 'rgba(255,255,255,.25)' });

    // ---------- كوجات + يونيسيف ----------
    // «وفي» from words/s11.json — s=86.07
    chipAt(t, 86.07, 96.4, 'الجانب الإسرائيلي — كوجات', 200, 260,
      { color: '#8fd6ff', bg: 'rgba(6,18,30,.85)', border: 'rgba(100,180,255,.4)' });
    // «وإنه» (Whisper: «وانفق» بدل «وافق») from words/s11.json — s=96.60 (صف كارت كوجات)
    chipAt(t, 96.60, 100.1, 'كوجات: ١١٤ ألف خيمة دخلت — ٦٧ ألف لسه', 200, 340, { px: 32 });
    // «واللي» from words/s11.json — s=100.32
    chipAt(t, 100.32, 104.1, 'اللي دخل مش كفاية', 200, 340, { px: 32, color: '#ff9999', bg: 'rgba(30,6,6,.85)', border: 'rgba(255,100,100,.4)' });
    // «يونيساف» (السكريبت: «يونيسيف») from words/s11.json — s=104.36
    chipAt(t, 104.36, 109.1, 'يونيسيف: أسوأ شتا — والوضع على الحافة', 200, 340, { px: 30 });

    // ---------- شاشة سودة: مش رقم في تقرير ----------
    // «وخليني» from words/s11.json — s=109.37
    blackCard(t, 109.37, 119.0, [
      { text: 'مش رقم في تقرير', at: 111.25, px: 64, wt: 900 }, // «إحنا» s=111.25
      { text: 'إحنا بنتكلم عن خيمة فيها طفل عنده أربع أيام، والدنيا بتتفرج', at: 113.73, px: 38, color: '#ffd34d' }, // «إحنا» s=113.73
    ]);

    // ---------- المناشدة: ٨ مقاطع، شاشات سودة، سطر سطر ----------
    // مقطع ١ — «مش» from words/s11.json — s=119.21 (صف كارت المناشدة)
    blackCard(t, 119.21, 126.7, [
      { text: 'مش بنطلب رحمة، بنطلب فعل', at: 119.21, px: 60, wt: 900 },
      { text: 'الرحمة بتتقال وبتخلص، والفعل بيفضل على الأرض', at: 122.39, px: 42, color: '#ffd34d' },
    ]);
    // مقطع ٢ — «الشتا» from words/s11.json — s=126.92 (+ صورة خيمة المشمع المبلول من «على الشاشة»)
    blackCard(t, 126.92, 133.2, [
      { text: 'الشتا دخل الخيم', at: 126.92, px: 58, wt: 900 },
      { text: 'طفل نايم تحت مشمع، مش تحت سقف', at: 128.33, px: 40, color: '#ffd34d' }, // «طفل» s=128.33
      { text: 'مشمع واحد بينه وبين الدنيا', at: 131.13, px: 40, color: '#8fd6ff' }, // «مشمع» s=131.13
    ], 620);
    photoCard(t, 126.92, 133.2, photos.tent, 1180, 300, 560, 420, 'خيمة من مشمع مبلول');
    credit(t, CREDIT, 126.92, 133.2);
    // مقطع ٣ — «ويا» from words/s11.json — s=133.37
    blackCard(t, 133.37, 156.0, [
      { text: 'ويا حكومات العالم', at: 133.37, px: 52, wt: 900 },
      { text: 'إحنا معاكم — وصوتنا وصوتكم واحد', at: 135.64, px: 48, color: '#ffd34d' }, // «إحنا» s=135.64
      { text: 'الباب بيتقفل بقرار، وبيتفتح بقرار', at: 143.08, px: 44, color: '#fff' }, // «الباب» s=143.08
      { text: 'افتحوا المعابر، وخّلوا الشاحنة تعدّي، والمضخة تشتغل، والوقود يوصل', at: 146.79, px: 38, color: '#8fd6ff' }, // «افتحوا» s=146.79
    ]);
    // مقطع ٤ — «ويا» from words/s11.json — s=156.12
    blackCard(t, 156.12, 169.6, [
      { text: 'ويا المنظمات الحقوقية', at: 156.12, px: 52, wt: 900 },
      { text: 'الورق في الدرج بيقدم، والبني آدم في الخيمة بيخلص', at: 160.38, px: 40, color: '#ffd34d' },
      { text: 'التقرير اللي بيقف عند الدرج = شهادة، مش عمل', at: 164.44, px: 48, color: '#fff' }, // «التقرير» s=164.44
    ]);
    // مقطع ٥ — «ويا» from words/s11.json — s=169.76
    blackCard(t, 169.76, 183.3, [
      { text: 'ويا مؤسسة الأزهر، ويا شيخ الأزهر', at: 169.76, px: 52, wt: 900 },
      { text: 'الناس بقت بتسمعكم أكتر من أي حد', at: 177.12, px: 44, color: '#ffd34d' }, // «الناس» s=177.12
      { text: 'كلمة من الأزهر بتوصل', at: 179.42, px: 54, color: '#fff' }, // «كلمة» s=179.42
    ]);
    // مقطع ٦ — «ويا» from words/s11.json — s=183.52
    blackCard(t, 183.52, 200.7, [
      { text: 'ويا شعوب العالم', at: 183.52, px: 52, wt: 900 },
      { text: 'الغضب على السوشيال بيفضل على السوشيال', at: 185.53, px: 42, color: '#ffd34d' }, // «الغضب» s=185.53
      { text: 'تبرّع من قناة موثوقة — وادعي', at: 187.99, px: 54, color: '#fff' }, // «اللي» s=187.99
      { text: 'ده اللي بيوصل، مش البوست', at: 198.51, px: 44, color: '#8fd6ff' }, // «ده» s=198.51
    ]);
    // مقطع ٧ — «والمعبر» from words/s11.json — s=200.86
    blackCard(t, 200.86, 214.2, [
      { text: 'والمعبر مش قافل لوحده', at: 200.86, px: 54, wt: 900 },
      { text: 'مفيش باب بيتقفل لوحده', at: 203.12, px: 46, color: '#ffd34d' }, // «مفيش» s=203.12
      { text: 'الباب اللي اتقفل بقرار، بيتفتح بقرار', at: 210.81, px: 52, color: '#fff' }, // «القرار» s=210.81
    ]);
    // مقطع ٨ — «وما» from words/s11.json — s=214.42؛ الجملة الأخيرة تفضل لوحدها
    blackCard(t, 214.42, 219.7, [
      { text: 'ما تسيبوش الشتا ياخد اللي فضل', at: 214.42, px: 62, wt: 900 },
      { text: 'اللي بيتفرج النهارده، بكرة هيدفع التمن', at: 216.56, px: 40, color: '#ffd34d' }, // «اللي» s=216.56
    ]);
    // «والتاريخ» from words/s11.json — s=219.86
    blackCard(t, 219.86, 223.2, [
      { text: 'والتاريخ مش بيرحم اللي وقف يتفرج', at: 219.86, px: 58, wt: 900 },
    ]);

    // ---------- شرائط الخبر (تختفي من الشاشة السودا والمناشدة) ----------
    lower('l1', 'خبر', 'غزة | العاصفة الثالثة: أزمة مأوى', t, 1.0, 46.7);
    // «واللي» from words/s11.json — s=100.32
    lower('l2', 'تحليل', 'اللي دخل مش كفاية', t, 100.32, 109.0);

    section(t, 'غزة | الشتا والخيام + المناشدة', '');
    bug(t, 'الأسبوع على الخريطة | ١٠ ديسمبر ٢٠٢٦');
    attribution();
    return post;
  },
};
})();

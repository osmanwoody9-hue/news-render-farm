# تراخيص أصول الوحدات العسكرية (news/library/units)

**كل ملفات PNG في الفولدر ده من رسم أصلي للمشروع**، اتعملت بـ
`news/engine/dev/make-unit-sprites.js` (رسم Canvas 256×256، من فوق، واجهة +x)،
مش صور فوتوغرافية ومش مولّدة بالـ AI. صاحب المشروع بيهديها للمشروع تحت
**CC0 1.0 (Public Domain Dedication)** — استخدام تجاري على يوتيوب مسموح.

- تاريخ التوليد: 2026-12-11
- أداة التوليد: `news/engine/dev/make-unit-sprites.js`
- الأصل: رسم متجهي أصلي 100% (بدون تكستشرات أو صور خارجية)
- الرخصة: CC0 1.0 — https://creativecommons.org/publicdomain/zero/1.0/

## الملفات

| الملف | الوصف | المصدر | الرخصة |
|---|---|---|---|
| `jet.png` | مقاتلة من فوق (واجهة +x) | رسم أصلي — `make-unit-sprites.js` | CC0 1.0 |
| `heli.png` | هليكوبتر من فوق بدون المروحة (واجهة +x) | رسم أصلي — `make-unit-sprites.js` | CC0 1.0 |
| `heli-rotor.png` | مروحة الهليكوبتر كطبقة منفصلة (حوالي 240px) | رسم أصلي — `make-unit-sprites.js` | CC0 1.0 |
| `drone.png` | مسيّرة دلتا (شاهد) من فوق (واجهة +x) | رسم أصلي — `make-unit-sprites.js` | CC0 1.0 |
| `quad.png` | كوادكوبتر من فوق (واجهة +x) | رسم أصلي — `make-unit-sprites.js` | CC0 1.0 |
| `tank.png` | بدن دبابة من فوق من غير البرج (واجهة +x) | رسم أصلي — `make-unit-sprites.js` | CC0 1.0 |
| `turret.png` | برج الدبابة بمدفع (طبقة منفصلة، واجهة +x) | رسم أصلي — `make-unit-sprites.js` | CC0 1.0 |
| `truck.png` | شاحنة نقل عسكرية من فوق (واجهة +x) | رسم أصلي — `make-unit-sprites.js` | CC0 1.0 |
| `soldier.png` | جندي من فوق (واجهة +x، بيتكرر للفصيل) | رسم أصلي — `make-unit-sprites.js` | CC0 1.0 |

السبائك الذهبية مش صورة: بترسم بالكود في `news/engine/units/units.js`
(`goldBars`) بـ Gradients، فمفيش ملف أو رخصة خارجية لها.

## حزم اتفحصت واترفضت (للتوثيق)

- Kenney — **Top-down Tanks Remastered** (CC0): https://kenney.nl/assets/top-down-tanks-remastered
  - اتفحصت: tank sprite حوالي 38×36px — أصغر من اللازم للمقاس النهائي.
- Kenney — **Topdown Shooter** (CC0): https://kenney.nl/assets/topdown-shooter
  - اتفحصت: soldier حوالي 52×43px؛ جودة أقل من المطلوب على خريطة 1080p.
- Kenney — **Scribble Planes** (CC0): https://kenney.nl/assets/scribble-planes
  - اتفحصت: ستايل خطوط (outline) مش مناسب لطابع Generals؛ 128×128.
- Kenney — **Tower Defense (top-down)** (CC0): https://kenney.nl/assets/tower-defense-top-down
  - اتفحصت ضمن البحث العام، مش مستخدمة.
- Quaternius (CC0): https://quaternius.com
  - موديلات 3D بس؛ الرندر لـ sprites محتاج أدوات إضافية، فرسم Canvas الأصلي كان أنسب وأخف.

كل سبرايت بيتحمّل مرة واحدة في `UNITS.load()` من `/news/library/units/<name>.png`.

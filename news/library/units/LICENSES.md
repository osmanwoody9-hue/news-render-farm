# مصادر/تراخيص صور الوحدات (news/library/units)

## sprites الحالية (fallback جاهز)
الملفات PNG الحالية (jet/heli/heli-rotor/drone/quad/tank/turret/truck/soldier) مرسومة كوديا
بسكربت `news/engine/dev/make-unit-sprites.js` (Canvas 2D) — CC0 1.0.
- تاريخ: 2026-12-11
- ترخيص: CC0 1.0 — https://creativecommons.org/publicdomain/zero/1.0/

## sprites الواقعية المستهدفة (Generals-style) — CC0
الهدف: شكل واقعي مظلل شبه "C&C: Generals" (منظور علوي ~50 درجة، إضاءة شمس دافئة، ظل ناعم).
الطريقة: رندر موديلات glTF CC0 إلى PNG شفاف 512px عبر `news/engine/dev/render-unit-sprites.js`
(three.js + puppeteer-core headless). السكربت جاهز؛ تشغيله على GitHub Actions (لا يُشغَّل على جهاز المالك البطيء).

### النماذج المستخدمة في السكربت (كلها CC0 1.0)

| الوحدة (اسم الملف) | المصدر | المؤلف | الرابط | الترخيص | ملاحظات |
|---|---|---|---|---|---|
| `tank.png` (بدن) + `turret.png` (برج) | tevy.dev — Main Battle Tank (glTF) | tevy (CC0 collection) | https://tevy.dev/models/main-battle-tank | CC0 1.0 | أجزاء turret/gun مفصولة — يُرندر البرج لوحده |
| `jet.png` | tevy.dev — Stealth Fighter (glTF) | tevy | https://tevy.dev/models/stealth-fighter | CC0 1.0 | منظور علوي؛ إخفاء canopy للتبسيط |
| `heli.png` + `heli-rotor.png` | tevy.dev — Twin-Engine Utility Helicopter (glTF) | tevy | https://tevy.dev/models/utility-helicopter | CC0 1.0 | الهيكل بدون rotor، والrotor يُرندر منفصل للتدوير في الكود |
| `quad.png` | tevy.dev — Quad-Rotor Recon Drone (glTF) | tevy | https://tevy.dev/models/quad-rotor-recon-drone | CC0 1.0 | درون رباعي واقعي |
| `drone.png` (شاهد/دلتا) | توليد إجرائي 3D داخل سكربت الرندر (Three.js primitives) | المشروع (هذا الريبو) | `news/engine/dev/render-unit-sprites.js` (makeShahed) | CC0 1.0 | شكل دلتا بسيط بديل حتى يتوفر موديل شاهد CC0 صريح |
| `truck.png` | tevy.dev — Armoured Scrap Truck (glTF) | tevy | https://tevy.dev/models/armoured-scrap-truck | CC0 1.0 | بديل شاحنة عسكرية/وعرة |
| `soldier.png` | توليد إجرائي 3D داخل سكربت الرندر (Three.js primitives) | المشروع (هذا الريبو) | `news/engine/dev/render-unit-sprites.js` (makeSoldier) | CC0 1.0 | جندي low-poly بسيط (لا يوجد موديل جندي واقعي CC0 مناسب لمنظور علوي) |

### بدائل CC0 تم فحصها (احتياط)
- Kenney "Top-down Tanks Redux / Tanks Remastered" (CC0) — https://kenney.nl/assets/top-down-tanks-redux — مسطح top-down (أقل واقعية من Generals) لكن CC0 ومضمون.
- Quaternius (CC0) — https://quaternius.com / https://poly.pizza/u/Quaternius — موديلات low-poly CC0 (جنود/مركبات).
- "Tank" by Quaternius (CC0) — https://poly.pizza/m/j59k7ctnZM
- "Animated Tank Pack" by Quaternius (CC0) — https://poly.pizza/bundle/Animated-Tank-Pack-0tfvbeAJkU
- tevy.dev (CC0 1.0 لكل الموديلات) — https://tevy.dev/models — المصدر الأساسي المختار لأنه PBR واقعي ومقسم أجزاء.

### ملاحظة CC-BY
لو استُبدل أي نموذج بنموذج CC-BY لاحقا: لازم نكتب اسم المؤلف + رابط المصدر + نوع الرخصة هنا وفي وصف الفيديو (credit). حاليا كل المختار CC0 فلا يلزم نسب.

## الذهب
سبائك الذهب تُرسم كوديا (procedural canvas) داخل `news/engine/units/units.js` (`goldBars`) — CC0 1.0.
النسخة الحالية: سبيكة 3D بزوايا bevel + تدرج معدني + specular highlight + ختم 999.9 + ظل تماس ناعم.

## أمر التشغيل (على GitHub Actions)
```bash
node news/engine/dev/render-unit-sprites.js
# الناتج: news/library/units/*.png + contact-sheet.png
```


## الحالة (11 ديسمبر، Claude)
الصور PNG الحالية في الفولدر ده اترندرت من موديلات tevy.dev على GitHub Actions (المصدر بيقول «All assets are CC0 1.0»، وصفحة الدبابة فيها license CC0-1.0، اتفحصت من جيت هب). الجندي والمسيّرة الدلتا 3D إجرائي من السكريبت نفسه.

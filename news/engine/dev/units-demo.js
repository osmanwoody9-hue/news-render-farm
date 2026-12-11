// مشهد تجربة 6 ثواني: كل الوحدات + سبائك الذهب حوالين البحر الأحمر (للمراجعة من Claude).
// الرندر:  node news/engine/render.cjs news/engine/dev/units-demo.js units-demo.mp4
// أو كادرات: node news/engine/render.cjs news/engine/dev/units-demo.js x.mp4 --step 0.5 --frames frames
// ملحوظة: الوحدات رمزية (رسم توضيحي) — مش مواقع أو أعداد حقيقية.
(() => {
  const loadUnits = async () => {
    if (!window.UNITS) {
      await new Promise((res, rej) => {
        const s = document.createElement('script');
        s.src = '/news/engine/units/units.js';
        s.onload = res;
        s.onerror = () => rej(new Error('units.js failed to load'));
        document.head.appendChild(s);
      });
    }
    await window.UNITS.load();
  };

  window.SCENE = {
    duration: 6,
    async init() {
      await loadUnits();
      // تسخين أول كادر: بعض نسخ كروم بترجع كادر أسود أول مرة مع swiftshader.
      if (window.frame) await window.frame(0);
    },
    camera: camPath([
      { t: 0, c: [38.2, 22.2], z: 5.5, p: 0, b: 0 },
      { t: 6, c: [38.0, 22.0], z: 5.65, p: 0, b: 0, ease: E.lin },
    ]),
    draw(t) {
      const post = {};
      const U = window.UNITS;

      // ذهب مصر: سبائك لميعة + حبيبات (زي جدول المؤثرات في الحلقة ٢)
      U.goldBars([35.0, 22.5], 0.9, { t, scale: 1.45, seed: 17 });

      // طيارتان: مسار سريع، ميل في اللفة، كونترايل، ظل تحتهم
      U.path('jet', [[34.5, 27.0], [41.6, 18.4]], 0.4, 4.6, { t, fade: .5, phase: 1.1 });
      U.path('jet', [[44.0, 26.6], [37.2, 19.0]], 0.8, 5.2, { t, fade: .5, phase: 2.6 });

      // هليكوبتر: بتتحرك وبتوقف تحوم في النص (المروحة بتلف باستمرار)
      U.path('heli', [[35.2, 26.0], [36.6, 24.9]], 0.6, 5.6, { t, hover: { t: 2.9, dur: 1.5 }, phase: .7 });

      // مسيّرة دلتا (شاهد): بتحوم دايرة وبعدين هجوم مستقيم
      U.path('drone', [[38.0, 19.0], [41.0, 18.0]], 1.0, 5.0, {
        t, loiter: { center: [38.0, 19.0], rKm: 45, turns: 1.2, dur: 2.2, showCircle: true }, phase: .3,
      });

      // كوادكوبتر: تحوم فوق منطقة صغيرة
      U.path('quad', [[42.0, 19.5], [42.0, 19.5]], 1.2, 5.6, {
        t, loiter: { center: [42.0, 19.5], rKm: 34, turns: 1.6, dur: 4.4, showCircle: false }, phase: 1.4,
      });

      // دبابة: على طريق ساحلي، البرج بيصوّب على هدف مستقل، وعجلة تراب ورا
      U.path('tank', [[33.9, 26.4], [35.1, 25.3]], 0.4, 5.5, { t, aimAt: [35.4, 24.6], fireAt: 4.4, phase: .2 });

      // شاحنة نقل عسكرية
      U.path('truck', [[36.8, 23.8], [38.5, 22.7]], 0.5, 5.6, { t, phase: 1.9 });

      // فصيل مشاة (6 أفراد) بيتحرك بتشكيل
      U.path('soldiers', [[38.6, 21.4], [39.3, 20.7]], 0.5, 5.6, { t, count: 6, phase: .4 });

      // انفجار عند الهدف بعد مسار الطيارة الأولى
      U.impact([41.6, 18.4], t, 4.6, { scale: .9, seed: 7 });
      U.impact([41.0, 18.0], t, 5.0, { scale: .8, seed: 21 });

      // شارة صغيرة ثابتة: الوحدات رسم توضيحي
      U.note(t, 0, 6);

      section(t, 'البحر الأحمر | تجربة الوحدات', '');
      bug(t, 'وحدات رمزية | مش مواقع حقيقية');
      attribution();
      return post;
    },
  };
})();

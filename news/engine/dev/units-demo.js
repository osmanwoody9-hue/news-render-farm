// Demo 6s: units + moving gold bars (for Claude review).
// Render: node news/engine/render.cjs news/engine/dev/units-demo.js units-demo.mp4
// Frames: node news/engine/render.cjs news/engine/dev/units-demo.js x.mp4 --step 0.5 --frames frames
// Note: smaller map-scale units; ground units stay on land.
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
    // pre-load land polygons so ground-path water warnings work during render
    if (window.UNITS.loadLand) window.UNITS.loadLand().catch(() => {});
  };

  window.SCENE = {
    duration: 6,
    async init() {
      await loadUnits();
      // warm-up frame: loads tiles and path
      if (window.frame) await window.frame(0);
    },
    // مقرّب على منطقة السودان–إريتريا–اليمن (z 6.8) علشان الوحدات تبان واضحة
    camera: camPath([
      { t: 0, c: [39.0, 16.4], z: 6.8, p: 0, b: 0 },
      { t: 6, c: [39.2, 16.3], z: 6.92, p: 0, b: 0, ease: E.lin },
    ]),
    draw(t) {
      const post = {};
      const U = window.UNITS;

      // Gold: land in Sudan, inset card + pin (kept clear of every unit)
      U.goldBars([37.4, 18.0], 0.9, { t, stack: false, card: true, seed: 17 });

      // Jets: air paths (air can cross sea/land)
      U.path('jet', [[35.6, 18.4], [41.6, 14.2]], 0.4, 4.6, { t, fade: .5, phase: 1.1 });
      U.path('jet', [[42.2, 17.5], [37.2, 14.0]], 0.8, 5.2, { t, fade: .5, phase: 2.6 });

      // Helicopter: hover over Eritrea/Sudan land
      U.path('heli', [[38.6, 17.3], [39.6, 16.4]], 0.6, 5.6, { t, hover: { t: 2.9, dur: 1.5 }, phase: .7 });

      // Shahed-like drone (air): loiter over Yemen
      U.path('drone', [[42.8, 15.1], [43.4, 15.0]], 1.0, 5.0, {
        t, loiter: { center: [42.8, 15.1], rKm: 35, turns: 1.2, dur: 2.2, showCircle: true }, phase: .3,
      });

      // Quadcopter: hover off the Yemen coast (air)
      U.path('quad', [[41.6, 15.7], [41.6, 15.7]], 1.2, 5.6, {
        t, loiter: { center: [41.6, 15.7], rKm: 18, turns: 1.6, dur: 4.4, showCircle: false }, phase: 1.4,
      });

      // Tank: on land in central Sudan
      U.path('tank', [[35.0, 17.1], [35.7, 16.4]], 0.4, 5.5, { t, aimAt: [36.2, 16.0], fireAt: 4.4, phase: .2 });

      // Truck on a land road in Sudan
      U.path('truck', [[35.8, 18.2], [36.5, 17.5]], 0.5, 5.6, { t, phase: 1.9 });

      // Infantry squad (7) on land right next to the tank (Sudan), clear of the aim line
      U.path('soldiers', [[34.6, 16.8], [35.0, 16.5]], 0.5, 5.6, { t, count: 7, phase: .4 });

      // Illustrative impacts over land
      U.impact([41.6, 14.2], t, 4.6, { scale: .7, seed: 7 });
      U.impact([42.8, 15.1], t, 5.0, { scale: .6, seed: 21 });

      // Fixed illustrative label: not a real event
      U.note(t, 0, 6);

      section(t, 'عرض وحدات | نموذج توضيحي', '');
      bug(t, 'نموذج تجريبي | لا يمثل حدثا حقيقيا');
      attribution();
      return post;
    },
  };
})();

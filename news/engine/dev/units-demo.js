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
    camera: camPath([
      { t: 0, c: [38.2, 22.2], z: 5.5, p: 0, b: 0 },
      { t: 6, c: [38.0, 22.0], z: 5.65, p: 0, b: 0, ease: E.lin },
    ]),
    draw(t) {
      const post = {};
      const U = window.UNITS;

      // Gold: on land (north Saudi near Tabuk)
      U.goldBars([37.8, 27.0], 0.9, { t, scale: 0.95, seed: 17 });

      // Jets: air paths (air can cross sea/land)
      U.path('jet', [[36.5, 27.0], [41.6, 21.0]], 0.4, 4.6, { t, fade: .5, phase: 1.1 });
      U.path('jet', [[43.0, 25.6], [38.2, 20.0]], 0.8, 5.2, { t, fade: .5, phase: 2.6 });

      // Helicopter: hover over land (Saudi)
      U.path('heli', [[39.0, 24.8], [40.2, 23.8]], 0.6, 5.6, { t, hover: { t: 2.9, dur: 1.5 }, phase: .7 });

      // Shahed-like drone (air): loiter over land (Yemen)
      U.path('drone', [[44.5, 15.5], [45.2, 15.0]], 1.0, 5.0, {
        t, loiter: { center: [44.5, 15.5], rKm: 35, turns: 1.2, dur: 2.2, showCircle: true }, phase: .3,
      });

      // Quadcopter: hover over land
      U.path('quad', [[43.2, 16.2], [43.2, 16.2]], 1.2, 5.6, {
        t, loiter: { center: [43.2, 16.2], rKm: 18, turns: 1.6, dur: 4.4, showCircle: false }, phase: 1.4,
      });

      // Tank: on land in eastern Egypt desert (west of Red Sea)
      U.path('tank', [[33.0, 27.2], [34.2, 26.2]], 0.4, 5.5, { t, aimAt: [34.8, 25.8], fireAt: 4.4, phase: .2 });

      // Truck on coastal land road (inside Sudan)
      U.path('truck', [[35.2, 20.2], [36.2, 19.2]], 0.5, 5.6, { t, phase: 1.9 });

      // Infantry squad (6) on land in Yemen
      U.path('soldiers', [[43.6, 14.8], [44.2, 14.3]], 0.5, 5.6, { t, count: 6, phase: .4 });

      // Illustrative impacts over land
      U.impact([41.6, 21.0], t, 4.6, { scale: .7, seed: 7 });
      U.impact([45.2, 15.0], t, 5.0, { scale: .6, seed: 21 });

      // Fixed illustrative label: not a real event
      U.note(t, 0, 6);

      section(t, 'عرض وحدات | نموذج توضيحي', '');
      bug(t, 'نموذج تجريبي | لا يمثل حدثا حقيقيا');
      attribution();
      return post;
    },
  };
})();

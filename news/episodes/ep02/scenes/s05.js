// الحلقة ٢ — المشهد ٠٥: مصر — الذهب (البند ٤)
// t=0 هو الثانية 192.04 في التسجيل ("وفي مصر، الملف اللي كان في الحلقة الأولى..."). التوقيتات من words/s05.json.
// الذهب: UNITS.goldBars بدبوس + كارت (السبيكة مرسومة على الكانفاس — مفيش gold.png في المكتبة).
(() => {
const CAIRO = [31.24, 30.04];
const GOLD_PIN = [33.8, 25.0]; // الصحراء الشرقية — تقريبي، على اليابسة

const cam = camPath([
  { t: 0,     c: [31.5, 26.5], z: 4.5, p: 0,  b: 0 },
  { t: 8,     c: GOLD_PIN,     z: 6.5, p: 15, b: 0,  ease: E.inOut },
  { t: 61.55, c: [34.0, 24.8], z: 6.8, p: 18, b: -3, ease: E.lin },
]);

// ٢٧ بلوك في الصحراء الشرقية — ١٢ منهم ذهب. مواقع ثابتة من rng (نفسها كل كادر).
const _r = rng(20261211);
const BLOCKS = Array.from({ length: 27 }, (_, i) => ({
  lng: 33.0 + _r() * 1.1, lat: 24.0 + _r() * 2.6, gold: i < 12, // الصندوق مضغوط غرباً عشان ولا نقطة تقع في البحر
}));

async function loadUnits() {
  if (!window.UNITS) {
    await new Promise((res, rej) => {
      const s = document.createElement('script');
      s.src = '/news/engine/units/units.js';
      s.onload = res; s.onerror = () => rej(new Error('units.js failed to load'));
      document.head.appendChild(s);
    });
  }
  await window.UNITS.load();
}

// كارت أرقام على الخريطة (سطر ثاني يظهر لاحقاً)
function numCard(t, tin, tout, line1, line2, t2) {
  if (t < tin || t > tout + 0.4) return;
  const o = seg(t, tin, tin + 0.5) * (1 - seg(t, tout, tout + 0.4));
  if (o <= 0.02) return;
  const c = uctx, w = 640, h = 190, x = 1160, y = 280;
  c.save(); c.globalAlpha = o;
  c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 30; c.shadowOffsetY = 10;
  const g = c.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, 'rgba(14,22,36,.94)'); g.addColorStop(1, 'rgba(6,10,18,.92)');
  rrect(c, x, y, w, h, 16); c.fillStyle = g; c.fill(); c.shadowColor = 'transparent';
  c.lineWidth = 1.5; c.strokeStyle = 'rgba(255,211,77,.45)'; c.stroke();
  font(c, 900, 42); c.direction = 'rtl'; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillStyle = '#ffd34d'; c.fillText(line1, x + w / 2, y + 62);
  const o2 = t2 != null ? seg(t, t2, t2 + 0.5) : 1;
  if (o2 > 0.02) {
    c.save(); c.globalAlpha = o2;
    font(c, 900, 34); c.fillStyle = '#fff'; c.fillText(line2, x + w / 2, y + 132);
    c.restore();
  }
  c.restore();
}

window.SCENE = {
  duration: 61.55,
  async init() { await loadUnits(); },
  camera: cam,
  draw(t) {
    const post = {};

    // ---------- التمييز: مصر ----------
    const hl = seg(t, 0, 1) * (1 - seg(t, 60, 61.55));
    highlight(['Egypt'], 0.15 * hl, 0.8 * hl);

    label('cairo', CAIRO, 'القاهرة', t, 0.5, 8, { dy: -46 });

    // ---------- الذهب: سبيكة + كارت ----------
    // «وزارة» from words/s05.json — s=8.66
    const U = window.UNITS;
    if (U) U.goldBars(GOLD_PIN, 8.66, { t, card: true, tout: 25.2 }); // بيختفي قبل كارت الأرقام (25.74) عشان ما يغطيهوش

    // ---------- خريطة البلوكات: ٢٧ بلوك، ١٢ منهم ذهب ----------
    // «27» from words/s05.json — s=12.63
    if (t > 12.63) {
      const fade = 1 - seg(t, 50, 51);
      for (let i = 0; i < BLOCKS.length; i++) {
        const b = BLOCKS[i];
        const a = seg(t, 12.63 + i * 0.07, 12.93 + i * 0.07) * fade;
        if (a <= 0.02) continue;
        const p = P([b.lng, b.lat]);
        ctx.save(); ctx.globalAlpha = a;
        ctx.beginPath(); ctx.arc(p[0], p[1], b.gold ? 9 : 7, 0, Math.PI * 2);
        ctx.fillStyle = b.gold ? '#ffd34d' : 'rgba(255,255,255,.6)';
        if (b.gold) { ctx.shadowColor = 'rgba(255,211,77,.9)'; ctx.shadowBlur = 14; }
        ctx.fill(); ctx.restore();
      }
    }
    label('shield', [34.6, 26.8], 'الدرع العربي النوبي', t, 12.63, 61.55, { dy: -46, color: '#ffd34d' });

    // ---------- تشيب: ٢٧ بلوك لـ١١ شركة ----------
    // «27» from words/s05.json — s=12.63
    if (t > 12.63 && t < 25) {
      const o = seg(t, 12.63, 13.2) * (1 - seg(t, 24.2, 25));
      chip(uctx, '٢٧ بلوك تعدين لـ١١ شركة', 200, 230, { ax: 0, ay: 0.5, o, px: 30, color: '#fff', bg: 'rgba(8,14,24,.78)', border: 'rgba(255,255,255,.22)' });
    }

    // ---------- كارت الأرقام: ١٧ مليون أوقية + أنجلو جولد ----------
    // «بتستهدف» from words/s05.json — s=25.74
    // «انجلو» from words/s05.json — s=31.55
    numCard(t, 25.74, 40, '١٧ مليون أوقية', 'أنجلو جولد أشانتي: ٧ بلوكات', 31.55);

    // ---------- شرائط الخبر ----------
    lower('l1', 'خبر', 'مصر | التعدين ينتقل من ورق لمشاريع', t, 1.0, 24.0);
    // «الفرق» from words/s05.json — s=34.73
    lower('l2', 'تحليل', 'من تنظيم ورق لمشاريع', t, 34.73, 50);

    section(t, 'مصر | الذهب', '');
    bug(t, 'الأسبوع على الخريطة | ١٠ ديسمبر ٢٠٢٦');
    attribution();
    return post;
  },
};
})();

(() => {
const CAIRO = [31.24, 30.04];
const DAMASCUS = [36.29, 33.51];
const FARASAN = [41.95, 16.7];
const RIYADH = [46.68, 24.71];
const DOHA = [51.53, 25.29];

const S_DAMASCUS = 4.46;    // "دمشق"
S_FARASAN = 13.24;          // "فرسان"
S_RIYADH = 16.58;           // "الرياض"
S_QUESTION = 17.62;         // "إزاي"
S_DOHA_INTRO = 36.8;        // "النهاردة"
S_ABDELATTY = 40.42;        // "العاطي"
S_ARAGHCHI = 45.92;         // "عراقجي"
S_EGYPT_BOTH = 54.64;       // "الطرفين"
S_SOUTH = 65.74;            // "الجنوب"

const portraits = {};

const cam = camPath([
  { t: 0,   c: [35, 28], z: 3.3, p: 0,  b: 0 },
  { t: 3.5, c: [34.5, 32], z: 5.5, p: 15, b: -5, ease: E.inOut },
  { t: 6.5, c: [40, 22],   z: 5.0, p: 10, b: 0,  ease: E.inOut },
  { t: 10,  c: [38, 25],   z: 4.2, p: 5,  b: 0,  ease: E.inOut },
  { t: 14,  c: [35, 28],   z: 3.5, p: 0,  b: 0,  ease: E.out },
  { t: 20,  c: [50, 26],   z: 7.5, p: 20, b: -5, ease: E.inOut },
  { t: 28,  c: [51.5, 25.3], z: 9.0, p: 30, b: -8, ease: E.out },
  { t: 50,  c: [42, 26],   z: 5.5, p: 15, b: 0,  ease: E.inOut },
  { t: 56,  c: [33, 28],   z: 7.0, p: 25, b: -5, ease: E.inOut },
  { t: 66.6, c: [32, 26],  z: 6.5, p: 20, b: 0,  ease: E.lin },
]);

window.SCENE = {
  duration: 66.6,
  async init() {
    portraits.abdelatty = await loadPortrait('بدر-عبد-العاطي');
    portraits.araghchi = await loadPortrait('عباس-عراقجي');
  },
  camera: cam,
  draw(t) {
    const post = {};

    // ---------- Highlight countries ----------
    if (t < 10) {
      const k = seg(t, 0.5, 2) * (1 - seg(t, 9, 10));
      highlight(['Syria'], 0.15 * k, 0.9 * k);
      highlight(['Saudi Arabia'], 0.15 * seg(t, 10, 11) * (1 - seg(t, 9, 10)), 0.9 * seg(t, 10, 11) * (1 - seg(t, 9, 10)));
    } else if (t > 18 && t < 52) {
      const k = seg(t, 19, 21) * (1 - seg(t, 50, 52));
      highlight(['Qatar'], 0.2 * k, 1 * k, '#3ddc84');
    } else if (t > 52) {
      const k = seg(t, 53, 55) * (1 - seg(t, 65, 66.6));
      highlight(['Egypt'], 0.25 * k, 1 * k, '#ffd34d');
    } else {
      highlight([], 0, 0);
    }

    // ---------- Damascus pulse & arrow from Cairo ----------
    if (t > 2 && t < 14) {
      const o = seg(t, 2.5, 3.5) * (1 - seg(t, 13, 14));
      pulse(DAMASCUS, t, { r: 40, alpha: o, rings: 2 });
      const kArrow = E.inOut(seg(t, 3, 5));
      const arr = arc(CAIRO, DAMASCUS, kArrow, { color: '#ff4040', width: 3, dash: [14, 12], lift: 0.15, alpha: o, head: true });
      if (arr && t > 4) chip(uctx, 'طيارة مصرية', arr.mid[0] + 20, arr.mid[1] - 10, { o: seg(t, 4, 4.5) * (1 - seg(t, 13, 13.5)), color: '#ffb3b3', s: 0.8 });
      label('damascus', DAMASCUS, 'دمشق', t, 4.5, 13.5, { dy: -35, color: '#ffb3b3' });
    }

    // ---------- Farasan pulse & arrow to Riyadh ----------
    if (t > 10.5 && t < 18) {
      const o = seg(t, 11, 12) * (1 - seg(t, 17, 18));
      pulse(FARASAN, t, { r: 35, alpha: o, rings: 2, color: '#ff6060' });
      const kArrow = E.inOut(seg(t, 11.5, 13.5));
      const arr = arc(FARASAN, RIYADH, kArrow, { color: '#ff6060', width: 3, dash: [14, 12], lift: 0.15, alpha: o, head: true });
      if (arr && t > 12.5) chip(uctx, 'صاروخ حوثي', arr.mid[0] - 60, arr.mid[1] - 15, { o: seg(t, 12.5, 13) * (1 - seg(t, 17, 17.5)), color: '#ffb3b3', s: 0.8 });
      label('farasan', FARASAN, 'جزر فرسان', t, 13.5, 17.5, { dy: -35, color: '#ffb3b3' });
      label('riyadh', RIYADH, 'تهديد الرياض', t, 16.5, 17.5, { dy: 40, color: '#ff6060', dot: false });
    }

    // ---------- Question screen ----------
    if (t > 17.6 && t < 21) {
      const k = seg(t, 17.6, 18.2) * (1 - seg(t, 20.5, 21));
      const cx = 960, cy = 540;
      uctx.save();
      uctx.fillStyle = `rgba(0,0,0,${0.7 * k})`;
      uctx.fillRect(0, 0, 1920, 1080);
      uctx.font = 'bold 72px "Cairo", sans-serif';
      uctx.fillStyle = `rgba(255,255,255,${k})`;
      uctx.textAlign = 'center';
      uctx.fillText('إزاي ده كله مع بعض؟', cx, cy);
      uctx.restore();
    }

    // ---------- Doha section ----------
    if (t > 19 && t < 52) {
      const o = seg(t, 19.5, 21) * (1 - seg(t, 50, 52));
      pulse(DOHA, t, { r: 30, alpha: o, rings: 2, color: t > 41 ? '#3ddc84' : '#ffd500' });
      label('doha', DOHA, 'الدوحة', t, 21, 50, { dy: -35, color: '#3ddc84' });
      stamp('doha-date', 960, 200, '٥ ديسمبر', t, 21.5, 49, 0);
      bug(t, 'منتدى الدوحة');
    }

    // ---------- Portraits: Abdelatty & Araghchi ----------
    if (t > 39 && t < 52) {
      const o1 = seg(t, 39.5, 40.5) * (1 - seg(t, 50, 51));
      const o2 = seg(t, 45.5, 46.5) * (1 - seg(t, 50, 51));
      const [dx, dy] = P(DOHA);
      portrait('abdelatty', { x: dx - 280, y: dy + 180, t, tin: 39.5, tout: 51, name: 'بدر عبد العاطي', role: 'وزير خارجية مصر', tag: 'يلتقي الطرفين', img: portraits.abdelatty, acc: '#ffd500', anchor: [dx, dy] });
      portrait('araghchi', { x: dx + 280, y: dy + 180, t, tin: 45.5, tout: 51, name: 'عباس عراقجي', role: 'وزير خارجية إيران', tag: 'مفاوضات نووية', img: portraits.araghchi, acc: '#3ddc84', anchor: [dx, dy] });
      // Double arrow between them
      if (t > 46) {
        const k = E.inOut(seg(t, 46, 47.5)) * (1 - seg(t, 50, 51));
        const x1 = dx - 120, x2 = dx + 120, y = dy + 180;
        uctx.save();
        uctx.strokeStyle = `rgba(61,220,132,${k})`;
        uctx.lineWidth = 3;
        uctx.setLineDash([10, 8]);
        uctx.beginPath();
        uctx.moveTo(x1, y);
        uctx.lineTo(x2, y);
        uctx.stroke();
        // arrow heads
        uctx.setLineDash([]);
        uctx.beginPath();
        uctx.moveTo(x2 - 15, y - 8);
        uctx.lineTo(x2, y);
        uctx.lineTo(x2 - 15, y + 8);
        uctx.stroke();
        uctx.beginPath();
        uctx.moveTo(x1 + 15, y - 8);
        uctx.lineTo(x1, y);
        uctx.lineTo(x1 + 15, y + 8);
        uctx.stroke();
        uctx.restore();
      }
    }

    // ---------- Egypt sits with both sides ----------
    if (t > 53 && t < 66.6) {
      const o = seg(t, 53.5, 55) * (1 - seg(t, 65, 66.6));
      pulse(CAIRO, t, { r: 45, alpha: o, rings: 2, color: '#ffd34d' });
      // Arrow from Doha to Cairo
      const kArrow = E.inOut(seg(t, 53, 56));
      const arr = arc(DOHA, CAIRO, kArrow, { color: '#ffd34d', width: 4, dash: [14, 12], lift: 0.2, alpha: o, head: true });
      if (arr && t > 55) chip(uctx, 'مصر تقعد مع الكل', arr.mid[0] + 30, arr.mid[1] - 20, { o: seg(t, 55, 55.5) * (1 - seg(t, 65, 65.5)), color: '#ffe066', s: 0.85 });
      label('cairo', CAIRO, 'القاهرة', t, 56, 66, { dy: -40, color: '#ffd34d' });
      if (t > 63) {
        lower('south', 'تحليل', 'أقرب نار لينا في الجنوب', t, 63.2, 66.6);
      }
    }

    // ---------- Lower thirds ----------
    lower('l1', 'خبر', 'طيارة مصرية في دمشق لأول مرة من ١٤ سنة', t, 3, 10);
    lower('l2', 'خبر', 'صاروخ حوثي يضرب جزر فرسان | تهديد للرياض', t, 11, 18);
    lower('l3', 'خبر', 'النهارده في منتدى الدوحة: عبد العاطي يقابل السعودي والإيراني', t, 37, 52);
    lower('l4', 'تحليل', 'مصر قاعدة مع الطرفين في نفس اليوم: السعودية وإيران', t, 53, 63);

    // ---------- Titles ----------
    section(t, 'مصر والدوحة', '');
    attribution();

    return post;
  },
};
})();

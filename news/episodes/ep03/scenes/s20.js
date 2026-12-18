// الحلقة ٣ — المشهد ٢٠: الخاتمة — الأسبوع على الخريطة
(() => {
const NILA = [24.88, 12.03];
const HORMUZ = [56.5, 26.5];
const KHARTOUM = [32.53, 15.5];
const ETHIOPIA = [40.0, 9.0];

window.SCENE = {
  duration: 51.272,
  camera: CAM([
    { at: [42.0, 26.0], z: 4.0, from: 0.0, to: 0.2 },
    { at: [42.0, 26.0], z: 3.8, from: 1.8, to: 51.272 },
  ]),
  strikes: [],
  cards: [
    { text: 'حصيلة نيالا', side: 'R', from: 4.86, to: 8.4, row: 0, s: 0.82, color: '#ffd0a0', border: 'rgba(255,180,120,.5)' },
    { text: 'ما اتأكدش', side: 'L', from: 4.86, to: 8.4, row: 0, kind: 'stamp' },
    { text: 'ناقلات هرمز — روايتين', side: 'R', from: 10.08, to: 13.6, row: 0, s: 0.82, color: '#ffd0a0', border: 'rgba(255,180,120,.5)' },
    { text: 'الخرطوم — من إثيوبيا؟', side: 'L', from: 14.26, to: 16.9, row: 0, s: 0.82, color: '#dff3ff', border: 'rgba(120,180,255,.6)' },
    { text: 'ما اتأكدش', side: 'R', from: 17.78, to: 19.7, row: 0, kind: 'stamp' },
    { text: 'إعلان مشترك ولا بيان رئاسة؟', side: 'L', from: 21.08, to: 25.0, row: 1, s: 0.8, color: '#eee', border: 'rgba(200,200,200,.45)' },
    { text: 'خبر من طرف واحد', side: 'R', from: 26.36, to: 30.4, row: 0, s: 0.82, color: '#ffd34d', border: 'rgba(255,211,77,.6)' },
    { text: 'خانة ما اتأكدش', side: 'L', from: 29.28, to: 31.0, row: 0, kind: 'stamp' },
    { text: 'الجملة اللي وعدتك بيها', side: 'R', from: 32.32, to: 34.9, row: 0, s: 0.82, color: '#fff', border: 'rgba(255,255,255,.5)' },
    { text: 'الخطة على الورق', side: 'L', from: 35.88, to: 38.7, row: 1, s: 0.82, color: '#dff3ff', border: 'rgba(120,180,255,.6)' },
    { text: 'اللي حصل على الأرض', side: 'R', from: 39.0, to: 41.6, row: 0, s: 0.82, color: '#ffd0a0', border: 'rgba(255,180,120,.5)' },
    { text: 'شرارات كتير على الخريطة', side: 'L', from: 44.78, to: 46.7, row: 0, s: 0.82, color: '#ffd34d', border: 'rgba(255,211,77,.6)' },
    { text: 'الأسبوع الجاي', side: 'R', from: 46.58, to: 49.92, row: 1, s: 0.82, color: '#fff', border: 'rgba(255,255,255,.5)' },
  ],
  draw(t) {
    const post = {};

    label('nila', NILA, 'نيالا', t, 4.86, 8.4, { dy: -80, color: '#fff', dot: true });
    label('hormuz', HORMUZ, 'هرمز', t, 10.08, 13.6, { dy: -80, color: '#fff', dot: true });
    label('khartoum', KHARTOUM, 'الخرطوم', t, 14.26, 16.9, { dy: -80, color: '#fff', dot: true });
    label('ethiopia', ETHIOPIA, 'إثيوبيا', t, 14.26, 16.9, { dy: -80, color: '#dff3ff', dot: true });

    drawStrikes(t, post);
    drawCards(t);
    section(t, 'الخاتمة | الأسبوع على الخريطة', '');
    bug(t, 'الأسبوع على الخريطة | 11–16 ديسمبر 2026');
    attribution();
    return post;
  },
};
})();

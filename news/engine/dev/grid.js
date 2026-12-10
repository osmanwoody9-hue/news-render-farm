window.SCENE = {
  duration: 1,
  camera: () => ({ c: [20.05, 32.108], z: 13.6, p: 0, b: 0 }),
  draw(t) {
    ctx.font = '14px Cairo'; ctx.fillStyle = '#ff0'; ctx.strokeStyle = 'rgba(255,255,0,.5)';
    for (let lng = 20.02; lng <= 20.09; lng += 0.005) for (let lat = 32.09; lat <= 32.13; lat += 0.0025) {
      const [x, y] = P([lng, lat]); ctx.fillRect(x - 2, y - 2, 4, 4); ctx.fillText(lng.toFixed(3) + ',' + lat.toFixed(4), x + 3, y - 3);
    }
    return {};
  }
};

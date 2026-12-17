// رندر مشهد خريطة: node render.cjs <ملف المشهد.js> <out.mp4> [--from ث --to ث] [--times 1,2.5] [--step ث --frames فولدر] [--collect tiles.txt]
// بيشغّل سيرفر محلي صغير، يفتح globe.html في كروم، يرسم كل كادر بالزمن ويبعته لـ ffmpeg.
const fs = require('fs'), path = require('path'), http = require('http'), { spawn } = require('child_process');
const { createRequire } = require('module');
const ROOT = process.env.NEWS_ROOT || 'D:/Image_Video_Models';
let puppeteer; try { puppeteer = require('puppeteer-core'); } catch (e) { puppeteer = createRequire(ROOT + '/2D/package.json')('puppeteer'); }
const ENGINE = __dirname;
const FPS = 30;
const GLMODE = (process.argv.includes('--gl') ? process.argv[process.argv.indexOf('--gl') + 1] : process.env.NEWS_GL) || 'swiftshader';

const args = process.argv.slice(2);
const sceneFile = path.resolve(args[0]); const outFile = path.resolve(args[1] || 'out.mp4');
const opt = k => { const i = args.indexOf('--' + k); return i > -1 ? args[i + 1] : null; };
const FROM = +(opt('from') || 0), TO = opt('to') != null ? +opt('to') : null, STEP = +(opt('step') || 0), FRAMES_DIR = opt('frames');

const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.woff2': 'font/woff2', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml' };
function serve() {
  return new Promise(res => {
    const srv = http.createServer((q, r) => {
      let u = decodeURIComponent(q.url.split('?')[0]);
      const tm = u.match(/^\/tiles\/(\d+)\/(\d+)\/(\d+)\.jpg$/);
      if (tm) return tile(+tm[1], +tm[2], +tm[3], r);
      let f = u.startsWith('/scene/') ? path.join(path.dirname(sceneFile), u.slice(7)) : u.startsWith('/news/') ? path.join(ROOT, 'news', u.slice(6)) : path.join(ENGINE, u);
      if (u === '/') f = path.join(ENGINE, 'globe.html');
      fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': MIME[path.extname(f).toLowerCase()] || 'application/octet-stream' }); r.end(d); });
    });
    srv.listen(0, '127.0.0.1', () => res(srv));
  });
}
// بلاطات الستالايت: كاش على الديسك (أول مرة من EOX، بعد كده من الجهاز على طول)
const TILE_DIR = path.join(ROOT, 'news', 'cache', 'tiles', 's2cloudless2016');
const https = require('https');
const agent = new https.Agent({ keepAlive: true, maxSockets: 24 });
const inflight = new Map();
let tileHits = 0, tileNet = 0;
function tile(z, y, x, r) {
  const f = path.join(TILE_DIR, String(z), String(y), x + '.jpg');
  const send = (d) => { if (!d) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': 'image/jpeg' }); r.end(d); };
  fs.readFile(f, (e, d) => {
    if (!e) { tileHits++; return send(d); }
    const key = f;
    if (!inflight.has(key)) inflight.set(key, new Promise(res => {
      const get = (tries) => https.get(`https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/g/${z}/${y}/${x}.jpg`, { agent }, rs => {
        if (rs.statusCode !== 200) { rs.resume(); return tries > 0 && rs.statusCode >= 500 ? setTimeout(() => get(tries - 1), 500) : res(null); }
        const ch = []; rs.on('data', c => ch.push(c)); rs.on('end', () => { const d = Buffer.concat(ch); tileNet++; fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFile(f, d, () => {}); res(d); });
      }).on('error', () => tries > 0 ? setTimeout(() => get(tries - 1), 500) : res(null));
      get(3);
    }).finally(() => setTimeout(() => inflight.delete(key), 1000)));
    inflight.get(key).then(send);
  });
}
function chromePath() { if (process.env.CHROME) return process.env.CHROME; const p = path.join(ROOT, '2D/tools/portable/chrome/chrome-win64/chrome.exe'); return fs.existsSync(p) ? p : undefined; }
const ffmpegBin = () => { const p = path.join(ROOT, '2D/tools/portable/ffmpeg/bin/ffmpeg.exe'); return fs.existsSync(p) ? p : 'ffmpeg'; };

(async () => {
  const srv = await serve(); const port = srv.address().port;
  const browser = await puppeteer.launch({
    headless: opt('headful') ? false : true, executablePath: chromePath(),
    args: [...(GLMODE === 'gpu' ? ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] : GLMODE === 'gl' ? ['--use-angle=gl', '--ignore-gpu-blocklist'] : GLMODE === 'default' ? ['--ignore-gpu-blocklist'] : ['--use-angle=swiftshader', '--enable-unsafe-swiftshader']), '--enable-webgl', '--disable-web-security', '--window-size=1920,1080', '--hide-scrollbars'],
    defaultViewport: { width: 1920, height: 1080, deviceScaleFactor: 1 },
  });
  const page = await browser.newPage();
  page.on('console', m => { const t = m.text(); if (!/tile|Failed to load resource/i.test(t)) console.log('[page]', t); });
  page.on('pageerror', e => console.log('[pageerror]', e.message));
  await page.goto(`http://127.0.0.1:${port}/`, { waitUntil: 'load' });
  await page.evaluate(() => window.ready);
  await page.addScriptTag({ url: '/units/units.js' });   // وحدات جنرالز (rules.js بيستخدم UNITS) — ١٧ ديسمبر
  await page.evaluate(async () => { if (window.UNITS && UNITS.load) await UNITS.load(); });
  await page.addScriptTag({ url: '/rules.js' });   // أدوات القواعد (CAM / strikes / cards) — ١٧ ديسمبر ٢٠٢٦
  await page.addScriptTag({ url: `/scene/${path.basename(sceneFile)}` });
  await page.evaluate(async () => { if (window.SCENE.init) await window.SCENE.init(); });
  const dur = await page.evaluate(() => window.SCENE.duration);
  const end = TO != null ? Math.min(TO, dur) : dur;
  const times = [];
  if (opt('times')) times.push(...opt('times').split(',').map(Number));
  else if (STEP) for (let t = FROM; t <= end + 1e-6; t += STEP) times.push(+t.toFixed(3));
  else for (let f = Math.round(FROM * FPS); f < Math.round(end * FPS); f++) times.push(f / FPS);
  console.log('GPU:', await page.evaluate(() => { const g = document.createElement('canvas').getContext('webgl2'); const d = g && g.getExtension('WEBGL_debug_renderer_info'); return d ? g.getParameter(d.UNMASKED_RENDERER_WEBGL) : 'n/a'; }));
  console.log(`مشهد ${dur.toFixed(2)}ث — ${times.length} كادر`);

  if (opt('collect')) {
    const all = new Set();
    for (let i = 0; i < times.length; i++) { for (const k of await page.evaluate(tt => window.collect(tt), times[i])) all.add(k); if (i % 50 === 0) console.log('collect', i, all.size); }
    fs.writeFileSync(opt('collect'), [...all].join('\n') + '\n'); console.log('tiles:', all.size); await browser.close(); srv.close(); return;
  }
  let ff = null;
  if (FRAMES_DIR) fs.mkdirSync(FRAMES_DIR, { recursive: true });
  else {
    ff = spawn(ffmpegBin(), ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '16', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', outFile], { stdio: ['pipe', 'inherit', 'inherit'] });
  }
  let lastThumb = null, glitches = 0;
  const thumbDiff = (a, b) => { let s = 0; for (let k = 0; k < a.length; k++) s += Math.abs(a[k] - b[k]); return s / a.length; };
  const t0 = Date.now();
  for (let i = 0; i < times.length; i++) {
    const t = times[i];
    const tf = Date.now(); await page.evaluate(tt => window.frame(tt), t); const tfe = Date.now() - tf;
    const ts = Date.now();
    let buf = Buffer.from(await page.evaluate(() => window.grab(0.94)), 'base64');
    // حماية من «الكادر المخطوف»: أحياناً الخريطة بتطلع بكاميرا البداية (الكرة من بعيد) لكادر واحد.
    // لو الكادر اختلف جامد عن اللي قبله، نعيده مرة ونقارن؛ لو الإعادة رجعت شبه اللي قبله يبقى الأول كان مضروب.
    { const th = await page.evaluate(() => window.thumb()); const d = lastThumb ? thumbDiff(th, lastThumb) : 0;
      if (d > 22) { await page.evaluate(tt => window.frame(tt), t); const th2 = await page.evaluate(() => window.thumb());
        if (thumbDiff(th2, lastThumb) < d * 0.5) { buf = Buffer.from(await page.evaluate(() => window.grab(0.94)), 'base64'); glitches++; console.log('كادر مخطوف اتصلح عند', t.toFixed(2)); lastThumb = th2; } else lastThumb = th; }
      else lastThumb = th; }
    if (FRAMES_DIR) fs.writeFileSync(path.join(FRAMES_DIR, `f_${t.toFixed(2).padStart(7, '0')}.jpg`), buf);
    else if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if (process.env.NEWS_TIMING || opt('timing')) console.log('t', t.toFixed(2), 'frame', tfe, 'shot', Date.now() - ts, JSON.stringify(await page.evaluate(() => window.TIMING)));
    if (i % 15 === 0) console.log(`كادر ${i}/${times.length}  t=${t.toFixed(2)}  ${((Date.now() - t0) / 1000).toFixed(0)}ث  بطيء=${await page.evaluate(() => window.SLOW || 0)}  كاش=${tileHits} نت=${tileNet}`);
  }
  if (ff) { ff.stdin.end(); await new Promise(r => ff.on('close', r)); }
  await browser.close(); srv.close();
  console.log('تم:', FRAMES_DIR || outFile, '| كادرات مخطوفة اتصلحت:', glitches);
})().catch(e => { console.error(e); process.exit(1); });

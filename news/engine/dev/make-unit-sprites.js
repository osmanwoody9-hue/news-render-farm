// يولد أصول الوحدات (PNG شفافة 256×256) اللي بيحمّلها news/engine/units/units.js.
// الأصول مرسومة هنا بالكانفس (رسوم متجهية) — مش صور مولّدة بالذكاء الاصطناعي، وبنفس أسلوب أيقونات الألعاب.
// التشغيل:  node news/engine/dev/make-unit-sprites.js
// مخرجات:  news/library/units/<name>.png  +  contact-sheet.png (للمراجعة البصرية)
'use strict';
const fs = require('fs'), path = require('path'), { createRequire } = require('module');
const ROOT = path.resolve(__dirname, '..', '..', '..');
const OUT = path.join(ROOT, 'news', 'library', 'units');

let puppeteer;
try { puppeteer = createRequire(path.join(ROOT, '2D', 'package.json'))('puppeteer-core'); }
catch (e) { puppeteer = createRequire(path.join(ROOT, '2D', 'package.json'))('puppeteer'); }
const CHROME = path.join(ROOT, '2D', 'tools', 'portable', 'chrome', 'chrome-win64', 'chrome.exe');

const PAGE_CODE = String.raw`
const cvs = document.getElementById('c');
const c = cvs.getContext('2d');
const CX = 128, CY = 128;
function reset() { c.clearRect(0, 0, 256, 256); c.save(); c.translate(CX, CY); c.lineJoin = 'round'; c.lineCap = 'round'; }
function done() { c.restore(); }
function lin(x0, y0, x1, y1, stops) { const g = c.createLinearGradient(x0, y0, x1, y1); for (const s of stops) g.addColorStop(s[0], s[1]); return g; }
function rad(x0, y0, r0, x1, y1, r1, stops) { const g = c.createRadialGradient(x0, y0, r0, x1, y1, r1); for (const s of stops) g.addColorStop(s[0], s[1]); return g; }
function shape(fn, fill, stroke, lw) { c.beginPath(); fn(); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw || 6; c.stroke(); } }

function jet() {
  reset(); c.scale(.9, .9);
  // wings
  const wing = () => {
    c.moveTo(28, -14); c.lineTo(-58, -98); c.lineTo(-86, -88); c.lineTo(-36, -14); c.closePath();
    c.moveTo(28, 14); c.lineTo(-58, 98); c.lineTo(-86, 88); c.lineTo(-36, 14); c.closePath();
  };
  shape(wing, lin(0, -98, 0, 98, [[0, '#75846a'], [.5, '#93a183'], [1, '#4d5a43']]), '#131a10', 6);
  // tailplanes
  const tail = () => {
    c.moveTo(-74, -12); c.lineTo(-116, -50); c.lineTo(-124, -42); c.lineTo(-94, -9); c.closePath();
    c.moveTo(-74, 12); c.lineTo(-116, 50); c.lineTo(-124, 42); c.lineTo(-94, 9); c.closePath();
  };
  shape(tail, lin(0, -50, 0, 50, [[0, '#6b7a62'], [1, '#414d38']]), '#131a10', 5);
  // fuselage
  const fus = () => {
    c.moveTo(124, 0); c.quadraticCurveTo(92, -22, 44, -22); c.lineTo(-84, -17);
    c.quadraticCurveTo(-108, -11, -112, 0); c.quadraticCurveTo(-108, 11, -84, 17); c.lineTo(44, 22);
    c.quadraticCurveTo(92, 22, 124, 0); c.closePath();
  };
  shape(fus, lin(0, -22, 0, 22, [[0, '#cfd8c2'], [.35, '#b3bda6'], [.62, '#8e9980'], [1, '#5c674e']]), '#131a10', 6);
  // spine highlight
  c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 3;
  c.beginPath(); c.moveTo(96, -6); c.quadraticCurveTo(20, -13, -92, -9); c.stroke();
  // intakes
  c.fillStyle = '#2a3127';
  c.beginPath(); c.ellipse(14, -16, 18, 5, .08, 0, 7); c.fill();
  c.beginPath(); c.ellipse(14, 16, 18, 5, -.08, 0, 7); c.fill();
  // canopy
  c.beginPath(); c.ellipse(64, 0, 34, 12, 0, 0, 7);
  c.fillStyle = lin(0, -12, 0, 12, [[0, '#a9d7ee'], [.35, '#4d86ad'], [1, '#102435']]); c.fill();
  c.strokeStyle = '#1a242b'; c.lineWidth = 4; c.stroke();
  c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.ellipse(58, -4, 14, 3.6, -.15, 0, 7); c.fill();
  // nose radome
  c.beginPath(); c.moveTo(124, 0); c.quadraticCurveTo(110, -9, 98, -8); c.lineTo(98, 8); c.quadraticCurveTo(110, 9, 124, 0); c.closePath();
  c.fillStyle = '#3c4537'; c.fill(); c.strokeStyle = '#131a10'; c.lineWidth = 3; c.stroke();
  // engine nozzles
  for (const yy of [-13, 13]) {
    c.beginPath(); c.arc(-101, yy, 10, 0, 7);
    c.fillStyle = rad(-101, yy, 0, -101, yy, 10, [[0, '#0c0e0b'], [.6, '#3b4038'], [1, '#6f7768']]);
    c.fill(); c.strokeStyle = '#151a12'; c.lineWidth = 3; c.stroke();
  }
  // panel lines
  c.strokeStyle = 'rgba(25,32,22,.35)'; c.lineWidth = 2;
  for (const yy of [-11, 11]) { c.beginPath(); c.moveTo(-86, yy); c.lineTo(36, yy); c.stroke(); }
  c.beginPath(); c.moveTo(-36, -15); c.lineTo(-36, 15); c.stroke();
  // neutral tail chevron
  c.strokeStyle = 'rgba(232,195,90,.85)'; c.lineWidth = 4;
  c.beginPath(); c.moveTo(-104, -7); c.lineTo(-94, 0); c.lineTo(-104, 7); c.stroke();
  done();
}

function heli() {
  reset(); c.scale(.87, .87);
  // skids behind
  c.strokeStyle = '#242a21'; c.lineWidth = 6; c.lineCap = 'round';
  for (const yy of [-34, 34]) {
    c.beginPath(); c.moveTo(-16, yy); c.lineTo(78, yy); c.stroke();
    c.lineWidth = 4;
    c.beginPath(); c.moveTo(12, yy); c.lineTo(20, yy > 0 ? 18 : -18); c.stroke();
    c.beginPath(); c.moveTo(60, yy); c.lineTo(52, yy > 0 ? 18 : -18); c.stroke();
    c.lineWidth = 6;
  }
  // tail boom
  const boom = () => { c.moveTo(-6, -10); c.lineTo(-108, -5); c.lineTo(-124, 0); c.lineTo(-108, 5); c.lineTo(-6, 10); c.closePath(); };
  shape(boom, lin(0, -10, 0, 10, [[0, '#8d9a7c'], [1, '#4d5a42']]), '#131a10', 5);
  // tail fin
  const fin = () => { c.moveTo(-100, -4); c.lineTo(-132, -30); c.lineTo(-138, -26); c.lineTo(-118, -2); c.closePath(); };
  shape(fin, '#65735a', '#131a10', 4);
  // body
  c.beginPath(); c.ellipse(28, 0, 64, 33, 0, 0, 7);
  c.fillStyle = lin(0, -33, 0, 33, [[0, '#a9b596'], [.4, '#879672'], [1, '#4d5b40']]); c.fill();
  c.strokeStyle = '#131a10'; c.lineWidth = 6; c.stroke();
  // engine hump
  c.beginPath(); c.ellipse(-6, 0, 30, 24, 0, 0, 7);
  c.fillStyle = lin(0, -24, 0, 24, [[0, '#8e9c7c'], [1, '#556246']]); c.fill();
  c.strokeStyle = '#1b2218'; c.lineWidth = 3; c.stroke();
  // cockpit
  c.beginPath(); c.ellipse(66, -2, 26, 21, 0, 0, 7);
  c.fillStyle = lin(0, -21, 0, 21, [[0, '#b7def2'], [.35, '#5d93b6'], [1, '#132837']]); c.fill();
  c.strokeStyle = '#1a242b'; c.lineWidth = 4; c.stroke();
  c.fillStyle = 'rgba(255,255,255,.5)'; c.beginPath(); c.ellipse(58, -9, 11, 4, -.3, 0, 7); c.fill();
  // rotor mast + hub
  c.beginPath(); c.arc(18, 0, 12, 0, 7); c.fillStyle = '#343a30'; c.fill();
  c.strokeStyle = '#171c14'; c.lineWidth = 3; c.stroke();
  // exhaust
  c.beginPath(); c.ellipse(-40, 0, 10, 7, 0, 0, 7); c.fillStyle = '#24291f'; c.fill();
  // panel lines
  c.strokeStyle = 'rgba(30,38,26,.35)'; c.lineWidth = 2;
  c.beginPath(); c.moveTo(-58, 8); c.lineTo(8, 10); c.stroke();
  done();
}

function heliRotor() {
  reset();
  c.globalAlpha = 1;
  // faint disc
  c.fillStyle = rad(0, 0, 10, 0, 0, 122, [[0, 'rgba(220,226,220,.10)'], [.8, 'rgba(220,226,220,.05)'], [1, 'rgba(220,226,220,0)']]);
  c.beginPath(); c.arc(0, 0, 122, 0, 7); c.fill();
  for (let i = 0; i < 4; i++) {
    c.save(); c.rotate(i * Math.PI / 2);
    const g = lin(0, -6, 0, 6, [[0, '#9aa68e'], [.5, '#4c5745'], [1, '#2a3126']]);
    c.beginPath(); c.moveTo(8, -7); c.quadraticCurveTo(70, -11, 118, -4); c.lineTo(118, 4); c.quadraticCurveTo(70, 11, 8, 7); c.closePath();
    c.fillStyle = g; c.fill(); c.strokeStyle = 'rgba(18,24,15,.65)'; c.lineWidth = 2; c.stroke();
    c.fillStyle = 'rgba(232,195,90,.85)'; c.fillRect(104, -5, 10, 10);
    c.restore();
  }
  c.beginPath(); c.arc(0, 0, 15, 0, 7); c.fillStyle = '#3a4135'; c.fill();
  c.strokeStyle = '#171c14'; c.lineWidth = 3; c.stroke();
  c.beginPath(); c.arc(0, 0, 5, 0, 7); c.fillStyle = '#8d9682'; c.fill();
  done();
}

function drone() {
  reset();
  // delta wing
  const w = () => {
    c.moveTo(112, 0); c.lineTo(-50, -88); c.lineTo(-92, -66); c.lineTo(-42, 0);
    c.lineTo(-92, 66); c.lineTo(-50, 88); c.closePath();
  };
  shape(w, lin(0, -88, 0, 88, [[0, '#c2c9cf'], [.45, '#98a1a9'], [1, '#5d666e']]), '#262b2f', 6);
  // center spine
  const sp = () => { c.moveTo(112, 0); c.quadraticCurveTo(60, -13, -60, -10); c.lineTo(-60, 10); c.quadraticCurveTo(60, 13, 112, 0); c.closePath(); };
  shape(sp, lin(0, -10, 0, 10, [[0, '#dbe0e4'], [.5, '#aab2b9'], [1, '#77818a']]), '#262b2f', 4);
  // warhead
  const wh = () => { c.moveTo(112, 0); c.lineTo(78, -15); c.lineTo(64, 0); c.lineTo(78, 15); c.closePath(); };
  shape(wh, lin(0, -15, 0, 15, [[0, '#4d555c'], [1, '#20262a']]), '#151a1d', 4);
  // tail fin
  const fin = () => { c.moveTo(-54, -8); c.lineTo(-88, -34); c.lineTo(-98, -30); c.lineTo(-72, -6); c.closePath(); };
  shape(fin, '#707a83', '#262b2f', 4);
  // prop hub
  c.beginPath(); c.arc(-86, 0, 9, 0, 7); c.fillStyle = '#2c3236'; c.fill();
  // panel lines
  c.strokeStyle = 'rgba(40,48,54,.35)'; c.lineWidth = 2;
  c.beginPath(); c.moveTo(40, -40); c.lineTo(-40, -62); c.stroke();
  c.beginPath(); c.moveTo(40, 40); c.lineTo(-40, 62); c.stroke();
  done();
}

function quad() {
  reset();
  // arms
  for (const [dx, dy] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
    c.save(); c.rotate(Math.atan2(dy, dx));
    c.beginPath(); c.roundRect ? c.roundRect(0, -8, 66, 16, 8) : c.rect(0, -8, 66, 16);
    c.fillStyle = lin(0, -8, 0, 8, [[0, '#77816c'], [1, '#333a2d']]); c.fill();
    c.strokeStyle = '#141911'; c.lineWidth = 4; c.stroke();
    c.restore();
  }
  // motors
  for (const [dx, dy] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
    c.beginPath(); c.arc(dx * 62, dy * 62, 15, 0, 7);
    c.fillStyle = rad(dx * 62 - 4, dy * 62 - 4, 0, dx * 62, dy * 62, 15, [[0, '#b6bdb0'], [.6, '#5f6855'], [1, '#2b3127']]);
    c.fill(); c.strokeStyle = '#141911'; c.lineWidth = 3; c.stroke();
  }
  // body
  c.beginPath(); c.roundRect ? c.roundRect(-26, -20, 56, 40, 10) : c.rect(-26, -20, 56, 40);
  c.fillStyle = lin(0, -20, 0, 20, [[0, '#a7b197'], [.5, '#7c8869'], [1, '#454f39']]); c.fill();
  c.strokeStyle = '#141911'; c.lineWidth = 5; c.stroke();
  // battery/bump
  c.beginPath(); c.roundRect ? c.roundRect(-12, -13, 24, 26, 5) : c.rect(-12, -13, 24, 26);
  c.fillStyle = '#3b4334'; c.fill(); c.strokeStyle = '#171c13'; c.lineWidth = 2; c.stroke();
  // camera gimbal
  c.beginPath(); c.arc(26, 0, 10, 0, 7); c.fillStyle = '#171c1e'; c.fill();
  c.beginPath(); c.arc(28, 0, 5, 0, 7); c.fillStyle = '#3d78a6'; c.fill();
  c.fillStyle = 'rgba(255,255,255,.5)'; c.beginPath(); c.arc(30, -2, 1.8, 0, 7); c.fill();
  done();
}

function tank() {
  reset();
  // tracks
  for (const yy of [-44, 44]) {
    c.beginPath(); c.roundRect ? c.roundRect(-88, yy - 17, 176, 34, 15) : c.rect(-88, yy - 17, 176, 34);
    c.fillStyle = lin(0, yy - 17, 0, yy + 17, [[0, '#4b5143'], [.5, '#2a2f25'], [1, '#191d16']]); c.fill();
    c.strokeStyle = '#10140d'; c.lineWidth = 4; c.stroke();
    c.strokeStyle = 'rgba(120,128,104,.45)'; c.lineWidth = 2;
    for (let x = -78; x <= 78; x += 13) { c.beginPath(); c.moveTo(x, yy - 13); c.lineTo(x, yy + 13); c.stroke(); }
  }
  // hull
  const hull = () => {
    c.moveTo(94, 0); c.lineTo(64, -36); c.lineTo(-50, -44); c.lineTo(-82, -30);
    c.lineTo(-90, -14); c.lineTo(-90, 14); c.lineTo(-82, 30); c.lineTo(-50, 44);
    c.lineTo(64, 36); c.closePath();
  };
  shape(hull, lin(0, -44, 0, 44, [[0, '#a7b18e'], [.42, '#87936f'], [1, '#4b573a']]), '#12170f', 6);
  // front glacis
  const glacis = () => { c.moveTo(94, 0); c.lineTo(64, -36); c.lineTo(30, -34); c.lineTo(30, 34); c.lineTo(64, 36); c.closePath(); };
  shape(glacis, lin(0, -36, 0, 36, [[0, '#b7c09c'], [1, '#7b8762']]), 'rgba(18,23,15,.8)', 3);
  // turret ring
  c.beginPath(); c.arc(0, 0, 31, 0, 7); c.fillStyle = '#3c4632'; c.fill();
  c.strokeStyle = '#151b12'; c.lineWidth = 3; c.stroke();
  // side bolts
  c.fillStyle = 'rgba(35,42,29,.55)';
  for (const x of [-62, -30, 2, 34]) for (const yy of [-30, 30]) { c.beginPath(); c.arc(x, yy, 3, 0, 7); c.fill(); }
  // panel seams
  c.strokeStyle = 'rgba(28,35,23,.35)'; c.lineWidth = 2;
  c.beginPath(); c.moveTo(-86, -22); c.lineTo(-52, -26); c.stroke();
  c.beginPath(); c.moveTo(-86, 22); c.lineTo(-52, 26); c.stroke();
  done();
}

function turret() {
  reset(); c.scale(.87, .87);
  // barrel
  c.beginPath(); c.roundRect ? c.roundRect(24, -9, 106, 18, 7) : c.rect(24, -9, 106, 18);
  c.fillStyle = lin(0, -9, 0, 9, [[0, '#a5b08a'], [.5, '#6a7553'], [1, '#3a4530']]); c.fill();
  c.strokeStyle = '#12170f'; c.lineWidth = 4; c.stroke();
  // muzzle brake
  c.beginPath(); c.roundRect ? c.roundRect(112, -13, 18, 26, 5) : c.rect(112, -13, 18, 26);
  c.fillStyle = '#4f5a40'; c.fill(); c.strokeStyle = '#12170f'; c.lineWidth = 3; c.stroke();
  c.strokeStyle = 'rgba(30,38,24,.5)'; c.lineWidth = 2;
  c.beginPath(); c.moveTo(121, -13); c.lineTo(121, 13); c.stroke();
  // turret body
  const tb = () => {
    c.moveTo(46, 0); c.lineTo(32, -34); c.lineTo(-10, -43); c.lineTo(-46, -22);
    c.lineTo(-46, 22); c.lineTo(-10, 43); c.lineTo(32, 34); c.closePath();
  };
  shape(tb, lin(0, -43, 0, 43, [[0, '#c0c9a4'], [.45, '#96a178'], [1, '#55603f']]), '#12170f', 6);
  // hatch
  c.beginPath(); c.arc(-8, -13, 15, 0, 7); c.fillStyle = rad(-12, -17, 0, -8, -13, 16, [[0, '#aab48e'], [1, '#5d6846']]); c.fill();
  c.strokeStyle = '#1a2116'; c.lineWidth = 3; c.stroke();
  c.fillStyle = '#2f3827'; c.beginPath(); c.arc(-8, -13, 4, 0, 7); c.fill();
  // coax mg
  c.fillStyle = '#2b3225'; c.beginPath(); c.roundRect ? c.roundRect(28, 13, 44, 7, 3) : c.rect(28, 13, 44, 7); c.fill();
  // antenna
  c.strokeStyle = '#20261b'; c.lineWidth = 2.5;
  c.beginPath(); c.moveTo(-38, -16); c.lineTo(-62, -48); c.stroke();
  c.fillStyle = '#20261b'; c.beginPath(); c.arc(-62, -48, 3, 0, 7); c.fill();
  // smoke grenades
  c.fillStyle = 'rgba(40,48,32,.8)';
  for (const x of [12, 18, 24]) { c.beginPath(); c.arc(x, -27, 3.2, 0, 7); c.fill(); }
  done();
}

function truck() {
  reset();
  // wheels
  for (const yy of [-42, 42]) for (const x of [-64, -8, 52]) {
    c.beginPath(); c.roundRect ? c.roundRect(x - 15, yy - 13, 30, 26, 10) : c.rect(x - 15, yy - 13, 30, 26);
    c.fillStyle = lin(0, yy - 13, 0, yy + 13, [[0, '#3a3f34'], [1, '#151912']]); c.fill();
    c.strokeStyle = '#0e110b'; c.lineWidth = 3; c.stroke();
  }
  // chassis
  c.fillStyle = '#2b3126'; c.fillRect(-104, -24, 210, 48);
  // cargo cover
  c.beginPath(); c.roundRect ? c.roundRect(-104, -38, 126, 76, 12) : c.rect(-104, -38, 126, 76);
  c.fillStyle = lin(0, -38, 0, 38, [[0, '#9fa985'], [.5, '#7c8763'], [1, '#4a553a']]); c.fill();
  c.strokeStyle = '#12170f'; c.lineWidth = 5; c.stroke();
  c.strokeStyle = 'rgba(30,38,25,.4)'; c.lineWidth = 2;
  for (let x = -96; x <= 14; x += 16) { c.beginPath(); c.moveTo(x, -34); c.lineTo(x, 34); c.stroke(); }
  // cab
  const cab = () => { c.moveTo(22, -34); c.lineTo(70, -34); c.lineTo(104, -16); c.lineTo(104, 16); c.lineTo(70, 34); c.lineTo(22, 34); c.closePath(); };
  shape(cab, lin(0, -34, 0, 34, [[0, '#aeb794'], [.5, '#8b9770'], [1, '#545f3f']]), '#12170f', 5);
  // windshield
  const ws = () => { c.moveTo(66, -30); c.lineTo(82, -17); c.lineTo(82, 17); c.lineTo(66, 30); c.closePath(); };
  shape(ws, lin(0, -30, 0, 30, [[0, '#a9d3e7'], [.4, '#4f83a4'], [1, '#142734']]), '#1a242b', 3);
  // grill + headlights
  c.fillStyle = '#39412f'; c.fillRect(96, -14, 8, 28);
  c.fillStyle = '#f2e6b0';
  c.beginPath(); c.arc(102, -20, 4, 0, 7); c.fill();
  c.beginPath(); c.arc(102, 20, 4, 0, 7); c.fill();
  // fuel can detail
  c.fillStyle = '#5d6845'; c.fillRect(0, 20, 14, 12);
  done();
}

function soldier() {
  reset();
  // backpack
  c.beginPath(); c.roundRect ? c.roundRect(-30, -15, 30, 30, 7) : c.rect(-30, -15, 30, 30);
  c.fillStyle = lin(0, -15, 0, 15, [[0, '#8a7650'], [1, '#5a4a2d']]); c.fill();
  c.strokeStyle = '#211c10'; c.lineWidth = 3; c.stroke();
  // shoulders/vest
  c.beginPath(); c.ellipse(0, 0, 24, 18, 0, 0, 7);
  c.fillStyle = lin(0, -18, 0, 18, [[0, '#8e9a74'], [.5, '#6d7a55'], [1, '#3f4a30']]); c.fill();
  c.strokeStyle = '#161b10'; c.lineWidth = 3.5; c.stroke();
  // arms
  c.fillStyle = '#7c8863';
  c.beginPath(); c.ellipse(12, -12, 8, 6, -.4, 0, 7); c.fill();
  c.beginPath(); c.ellipse(16, 10, 8, 6, .5, 0, 7); c.fill();
  // rifle
  c.save(); c.rotate(.04);
  c.fillStyle = '#23281d'; c.fillRect(6, 3, 44, 5);
  c.fillStyle = '#3d4532'; c.fillRect(34, 0, 12, 10);
  c.restore();
  // hands
  c.fillStyle = '#c7a982'; c.beginPath(); c.arc(34, 9, 4, 0, 7); c.fill(); c.beginPath(); c.arc(44, 10, 4, 0, 7); c.fill();
  // helmet
  c.beginPath(); c.arc(8, 0, 14, 0, 7);
  c.fillStyle = rad(2, -5, 0, 8, 0, 15, [[0, '#aab58c'], [.55, '#77845d'], [1, '#414b32']]); c.fill();
  c.strokeStyle = '#161b10'; c.lineWidth = 3.5; c.stroke();
  c.strokeStyle = 'rgba(30,37,22,.5)'; c.lineWidth = 2;
  c.beginPath(); c.arc(8, 0, 8, .3, 2.8); c.stroke();
  // helmet rim light
  c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 2;
  c.beginPath(); c.arc(6, -3, 11, 3.5, 5.1); c.stroke();
  done();
}

const DRAW = { jet, heli, 'heli-rotor': heliRotor, drone, quad, tank, turret, truck, soldier };
window.renderSprite = function (name) {
  DRAW[name]();
  const d = c.getImageData(0, 0, 256, 256).data;
  let minX = 999, minY = 999, maxX = -1, maxY = -1, used = 0;
  for (let y = 0; y < 256; y++) for (let x = 0; x < 256; x++) {
    const a = d[(y * 256 + x) * 4 + 3];
    if (a > 8) { used++; if (x < minX) minX = x; if (x > maxX) maxX = x; if (y < minY) minY = y; if (y > maxY) maxY = y; }
  }
  return { png: cvs.toDataURL('image/png'), used, minX, minY, maxX, maxY };
};
`;

(async () => {
  if (!fs.existsSync(CHROME)) { console.error('chrome not found:', CHROME); process.exit(1); }
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await puppeteer.launch({
    headless: 'new', executablePath: CHROME,
    args: ['--no-sandbox', '--disable-gpu', '--allow-file-access-from-files'],
  });
  const page = await browser.newPage();
  await page.setContent(`<!doctype html><html><body style="margin:0;background:transparent"><canvas id="c" width="256" height="256"></canvas><script>${PAGE_CODE}</script></body></html>`, { waitUntil: 'load' });
  const names = ['jet', 'heli', 'heli-rotor', 'drone', 'quad', 'tank', 'turret', 'truck', 'soldier'];
  for (const name of names) {
    const r = await page.evaluate(n => window.renderSprite(n), name);
    const buf = Buffer.from(r.png.slice(r.png.indexOf(',') + 1), 'base64');
    fs.writeFileSync(path.join(OUT, name + '.png'), buf);
    console.log(name.padEnd(12), String(buf.length).padStart(7), 'bytes  used=' + r.used,
      `bbox=[${r.minX},${r.minY}..${r.maxX},${r.maxY}]`);
  }
  await browser.close();
  console.log('saved to', OUT);
})().catch(e => { console.error(e); process.exit(1); });

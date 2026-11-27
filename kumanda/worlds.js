// worlds.js — her paralel evrene bir palet, yaratıklar, portal
// Sahne: 1920×1080, zemin y≈900; arka planlar kaydırma/itme payı için geniş çizilir
import { clamp, lerp, hash, vnoise, TAU } from '/core/lib.js';
import { INK, push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, arc, spline, rr, rect, noodle, dot, text, bands } from './toon.js';
import { eye, mouth, remote, tv, teapotGen, PAL } from './chars.js';

const X0 = -1600, X1 = 3600;
export const GLOW = 'rgba(199,125,255,';   // portalın rengi: başka hiçbir şey kullanmaz

// ———— Portal (mor-pembe, cıvatalı halka) ————
export function portal(cx, cy, r, t, { open = 1, sx = .74, spin = 1, wash = true } = {}) {
  if (open <= .001) return;
  const R = r * open;
  push(); translate(cx, cy); scale(sx, 1);
  if (wash) { fillOnly(ell(0, 0, R * 1.55, R * 1.45, 48), GLOW + '.14)', { boil: .6 }); fillOnly(ell(0, 0, R * 1.28, R * 1.22, 48), GLOW + '.2)', { boil: .6 }); }
  const rim = [], N = 22;
  for (let i = 0; i < N; i++) { const a = i / N * TAU, k = 1 + .08 * (vnoise(i * 1.7 + t * 3) - .5) * 2 + .04 * Math.sin(a * 5 + t * 6); rim.push([Math.cos(a) * R * k, Math.sin(a) * R * k]); }
  shape(spline(rim), {
    fill: '#9b3fe0', lw: 8, shade: () => {
      fillOnly(ell(0, 0, R * .9, R * .9, 40), '#c77dff', { boil: .3 });
      for (let k = 0; k < 6; k++) {
        const pts = [], pts2 = [];
        for (let j = 0; j <= 22; j++) {
          const u = j / 22, rr_ = R * (1 - u) * .95, a = k / 6 * TAU + u * 3.4 - t * 2.8 * spin;
          pts.push([Math.cos(a) * rr_, Math.sin(a) * rr_]);
          const a2 = a + .5 * (1 - u * .7); pts2.push([Math.cos(a2) * rr_, Math.sin(a2) * rr_]);
        }
        fillOnly([...pts, ...pts2.reverse()], k % 2 ? '#ffb3f5' : '#7a1fb8', { boil: .4 });
      }
      fillOnly(ell(0, 0, R * .3, R * .3, 24), '#ffd6fb', { boil: .5 });
      fillOnly(ell(0, 0, R * .13, R * .13, 16), '#ffffff', { boil: .5 });
    }
  });
  for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + t * .4; shape(ell(Math.cos(a) * R * 1.0, Math.sin(a) * R * 1.0, 11, 11, 12), { fill: '#d9d4e8', lw: 5 }); }   // cıvatalar
  for (let i = 0; i < 10; i++) { const a = hash(i) * TAU - t * (1.5 + hash(i + 4) * 2), d = R * (1.12 + .25 * ((t * .8 + hash(i + 9)) % 1)); dot(Math.cos(a) * d, Math.sin(a) * d, 5 + hash(i + 2) * 4, i % 3 ? '#f0c4ff' : '#ffffff'); }
  pop();
}

// ———— EV: salon, cuma akşamı (adaçayı duvar, hardal halı, kahve ahşap) ————
export function home(t, { gen = 1, wash = 0 } = {}) {
  fillOnly(rect(X0, -1200, X1 - X0, 2100), '#a7c3b1', { boil: 0 });
  for (let x = -1400; x < 3600; x += 120) fillOnly(rect(x, -1200, 40, 2060), '#9bb8a5', { boil: 0 });   // çizgili duvar kâğıdı
  fillOnly(rect(X0, 790, X1 - X0, 70), '#7f9c89', { boil: 0 });
  shape(rect(X0, 770, X1 - X0, 24), { fill: '#7a4a2a', lw: 6 });   // süpürgelik
  shape(rect(X0, 860, X1 - X0, 900), { fill: '#8a5a36', lw: 6 });
  for (let k = 0; k < 4; k++) stroke([[X0, 900 + k * 60 + k * k * 12], [X1, 900 + k * 60 + k * k * 12]], 4, { line: '#6e4628' });
  shape(spline([[260, 880], [1400, 870], [1480, 960], [1380, 1060], [200, 1070], [120, 960]]), { fill: '#e0a83a', lw: 7, shade: () => { for (let k = 0; k < 3; k++) stroke(arc(800, 965, 540 - k * 120, 70 - k * 18, 0, TAU, 40), 4, { line: '#c48a26' }); } });
  // pencere: gece, ay, uzak bloklar
  shape(rr(420, 120, 520, 360, 10), { fill: '#24305e', lw: 8, shade: () => { fillOnly(ell(820, 200, 46, 46, 24), '#f6efc8', { boil: .2 }); for (let i = 0; i < 7; i++) fillOnly(rect(430 + i * 74, 340 - hash(i) * 120, 60, 200), '#1a2246', { boil: .2 }); for (let i = 0; i < 14; i++) dot(450 + hash(i * 2) * 470, 260 + hash(i * 5) * 200, 4, '#ffe08a'); } });
  stroke([[680, 120], [680, 480]], 6); stroke([[420, 300], [940, 300]], 6);
  shape(rr(400, 470, 560, 26, 6), { fill: '#7a4a2a', lw: 6 });
  // tablo: balık
  shape(rr(1020, 170, 220, 160, 6), { fill: '#e9d9b4', lw: 8, shade: () => { fillOnly(rect(1032, 182, 196, 136), '#7fb7c9', { boil: .2 }); } });
  shape(spline([[1070, 250], [1120, 220], [1170, 240], [1200, 225], [1196, 275], [1170, 260], [1120, 280]]), { fill: '#ef7d57', lw: 5 }); dot(1092, 245, 4);
  // lambader
  stroke([[200, 860], [200, 300]], 8); shape(spline([[130, 300], [270, 300], [240, 180], [160, 180]]), { fill: '#f2d39a', lw: 7 }); shape(ell(200, 860, 60, 14, 20), { fill: '#3b3230', lw: 6 });
  // yan sehpa + çaydanlık jeneratör + kablo
  shape(rr(250, 650, 230, 26, 6), { fill: '#7a4a2a', lw: 6 }); for (const lx of [270, 460]) shape(rr(lx - 8, 670, 16, 200, 4), { fill: '#5a3520', lw: 5 });
  if (gen) { teapotGen(365, 652, t); stroke(spline([[480, 600], [700, 840], [1100, 860], [1300, 720]], false), 6, { line: '#3b3230' }); }
  // TV dolabı + TV
  shape(rr(1480, 640, 360, 230, 10), { fill: '#7a4a2a', lw: 7, shade: () => fillOnly(rect(1700, 640, 160, 240), '#5a3520', { boil: .3 }) });
  stroke([[1660, 650], [1660, 860]], 5);
  tv(1640, 650, t);
  if (wash > 0) fillOnly(rect(X0, -1200, X1 - X0, 3000), GLOW + (.12 * wash) + ')', { boil: 0 });
}

// ———— BEJ: şüphe verecek kadar normal salon ————
export function beige(t, { tvScreen = null } = {}) {
  fillOnly(rect(X0, -1200, X1 - X0, 2100), '#efe3c8', { boil: 0 });
  shape(rect(X0, 770, X1 - X0, 24), { fill: '#b8a27e', lw: 6 });
  shape(rect(X0, 860, X1 - X0, 900), { fill: '#c9b38c', lw: 6 });
  for (let k = 0; k < 4; k++) stroke([[X0, 900 + k * 60 + k * k * 12], [X1, 900 + k * 60 + k * k * 12]], 4, { line: '#b39c74' });
  shape(rr(420, 150, 520, 330, 10), { fill: '#e4d6b8', lw: 8 });   // boş çerçeve: bej resim
  shape(rr(1040, 190, 180, 130, 6), { fill: '#d8c7a4', lw: 7 });
  // duvar saati (tik tak)
  push(); translate(1340, 200); shape(ell(0, 0, 60, 60, 36), { fill: '#f7efdc', lw: 7 });
  const sA = Math.floor(t) / 60 * TAU - Math.PI / 2; stroke([[0, 0], [Math.cos(-1.2) * 30, Math.sin(-1.2) * 30]], 7); stroke([[0, 0], [Math.cos(.6) * 44, Math.sin(.6) * 44]], 5); stroke([[0, 0], [Math.cos(sA) * 48, Math.sin(sA) * 48]], 2.5, { line: '#a08566' }); dot(0, 0, 6); pop();
  // bej bitki
  shape(rr(170, 780, 80, 80, 8), { fill: '#a08566', lw: 6 }); for (let k = 0; k < 4; k++) shape(spline([[210, 790], [180 + k * 22, 680 - k * 10], [196 + k * 22, 690 - k * 10]]), { fill: '#b8a27e', lw: 5 });
  shape(rr(1480, 640, 360, 230, 10), { fill: '#c4ab84', lw: 7, shade: () => fillOnly(rect(1700, 640, 160, 240), '#a8906a', { boil: .3 }) });
  return tv(1640, 650, t, { col: '#d8c7a4', colS: '#b8a27e', scr: '#8f8470', screen: tvScreen });
}

// ———— EVREN #417: kumanda tapınağı (ultramarin + altın) ————
export function temple(t) {
  bands(['#1d1580', '#2a1f9e', '#3a2bb8', '#4b3dd0'], -1000, 760);
  for (let i = 0; i < 18; i++) dot(hash(i) * 3000 - 600, hash(i + 5) * 600 - 100, 4 + hash(i + 9) * 4, '#ffd54a');
  shape(rect(X0, 760, X1 - X0, 1000), { fill: '#1d1580', lw: 7 });
  for (let k = 0; k < 6; k++) stroke([[X0, 800 + k * 40], [X1, 800 + k * 40]], 4, { line: '#2a1f9e' });
  for (const cx of [-100, 2000]) { shape(rr(cx - 70, 100, 140, 680, 10), { fill: '#e9b730', lw: 8, shade: () => fillOnly(rect(cx + 20, 90, 60, 700), '#c08f1c', { boil: .3 }) }); shape(rr(cx - 100, 70, 200, 50, 8), { fill: '#e9b730', lw: 7 }); }
  // sunak + kumanda (pil kapağı yok) + altın ışınlar (düz şeritler)
  push(); translate(1460, 760);
  for (let k = 0; k < 9; k++) { const a = -Math.PI / 2 + (k - 4) * .22 + Math.sin(t * .8) * .03; fillOnly([[0, -300], [Math.cos(a - .05) * 900, -300 + Math.sin(a - .05) * 900], [Math.cos(a + .05) * 900, -300 + Math.sin(a + .05) * 900]], 'rgba(255,213,74,.16)', { boil: .3 }); }
  shape(spline([[-150, 0], [150, 0], [120, -170], [-120, -170]]), { fill: '#e9b730', lw: 8, shade: () => fillOnly(rect(40, -180, 140, 190), '#c08f1c', { boil: .3 }) });
  shape(rr(-170, -200, 340, 40, 10), { fill: '#ffd54a', lw: 7 });
  pop();
  remote(1460, -270 + 760 - 40 + Math.sin(t * 2) * 6, -.12, 1.35, { cover: false });
}
// Tapınak yaratığı: tüylü mor damla, tek göz, tapınırken eğilir (sözsüz)
export function blob(x, y, s, t, { bow = 0, look = [0, 0], blink = false } = {}) {
  push(); translate(x, y); scale(s, Math.abs(s) * (1 - bow * .12));
  rotate(-bow * .18 * Math.sign(s));
  const fur = []; for (let i = 0; i < 26; i++) { const a = Math.PI + i / 25 * Math.PI, r = 100 + (i % 2) * 12; fur.push([Math.cos(a) * r * 1.1, -10 + Math.sin(a) * r]); }
  fur.push([112, 0], [-112, 0]);
  shape(spline(fur), { fill: '#b14fd8', lw: 7, shade: () => fillOnly(ell(50, -60, 60, 70, 20), '#8a34b0', { boil: .4 }) });
  eye(0, -66, 34, 34, { look, pupil: 6, closed: blink, lw: 6, skin: '#b14fd8' });
  stroke(arc(0, -24, 22, 10, Math.PI * .15, Math.PI * .85, 10), 5);
  for (const sx of [-1, 1]) shape(noodle([sx * 90, -50], [sx * 130, -110 - bow * 30], sx * 10, 20, 14), { fill: '#b14fd8', lw: 6 });
  pop();
}

// ———— EVREN #52B: kumanda seni zaplar (nane + mercan) ————
export function zapWorld(t) {
  bands(['#ff6f61', '#ff8a7a', '#ffa596', '#ffc2b5'], -1000, 760);
  for (let i = 0; i < 5; i++) { const x = -300 + i * 560; shape(spline([[x - 260, 780], [x - 120, 560 - hash(i) * 120], [x + 120, 540 - hash(i + 3) * 120], [x + 260, 780]]), { fill: '#7fd8b6', lw: 7, shade: () => fillOnly(rect(x + 40, 400, 300, 400), '#5cbf9c', { boil: .3 }) }); }
  shape(rect(X0, 760, X1 - X0, 1000), { fill: '#4aa98a', lw: 7 });
  // dev kanallar: zemine dikili ekran tabelaları
  for (const [x, k] of [[220, 0], [1720, 1]]) { shape(rr(x - 110, 520, 220, 160, 14), { fill: '#f4f1ea', lw: 7, shade: () => { fillOnly(rect(x - 96, 534, 192, 132), k ? '#ff6f61' : '#7fd8b6', { boil: .3 }); text(k ? 'KANAL 2' : 'KANAL 1', x, 600, { font: '400 44px VT323', fill: '#fff' }); } }); stroke([[x, 680], [x, 780]], 8); }
}
// Dev uçan kumanda yaratığı: tek göz, ışın atar
export function zapper(x, y, t, { zap = 0, look = [0, 0] } = {}) {
  const b = Math.sin(t * 3) * 14;
  if (zap > 0) {   // ışın: düz kalın çizgiler (parlama değil)
    const k = Math.floor(t * 24) % 2;
    stroke([[x - 40, y + b + 40], [x - 520, y + b + 220 + (k ? 10 : -10)]], 18 * zap, { line: '#fff36a' });
    stroke([[x - 40, y + b + 40], [x - 520, y + b + 220 + (k ? 10 : -10)]], 6 * zap, { line: '#ff6f61' });
  }
  remote(x, y + b, -.9, 2.1, { eye_: true, look, press: zap > .5 ? 1 : 0 });
  for (const sx of [-1, 1]) stroke(spline([[x + sx * 60, y + b - 40], [x + sx * 120, y + b - 80 + Math.sin(t * 20) * 14], [x + sx * 160, y + b - 50]], false), 6);   // kanat çırpma çizgileri
}

// ———— EVREN #9: herkes penguen (buz mavisi + kırmızı) ————
export function peng(t) {
  bands(['#bfe6ff', '#a6dcff', '#8fd0fb', '#79c3f5'], -1000, 760);
  shape(rect(X0, 760, X1 - X0, 1000), { fill: '#e8f6ff', lw: 7 });
  for (let i = 0; i < 4; i++) penguin(1250 + i * 170, 860 + (i % 2) * 16, .8, t + i);
}
function penguin(x, y, s, t) {
  push(); translate(x, y); scale(s);
  shape(ell(0, -110, 70, 110, 30), { fill: '#c8102e', lw: 7, shade: () => fillOnly(ell(14, -90, 46, 80, 24), '#f4f1ea', { boil: .3 }) });
  eye(-8, -170, 16, 18, { look: [-.8, 0], pupil: 4, skin: '#c8102e', lw: 5 });
  shape(spline([[-40, -146], [-74, -136], [-40, -128]]), { fill: '#f2a03d', lw: 5 });
  for (const sx of [-1, 1]) shape(ell(sx * 26, -4, 26, 10, 14), { fill: '#f2a03d', lw: 5 });
  pop();
}
// ———— EVREN #X: bulutlar kedi (altın + siyah) ————
export function catWorld(t) {
  bands(['#111111', '#1c1a12', '#2a2614', '#3a3416'], -1000, 760);
  for (let i = 0; i < 3; i++) catCloud(400 + i * 620, 200 + (i % 2) * 90, .9 + (i % 2) * .2, t + i);
  shape(rect(X0, 760, X1 - X0, 1000), { fill: '#f2c230', lw: 7 });
  for (let i = 0; i < 20; i++) fillOnly(rect(-800 + i * 220, 760, 110, 400), '#111111', { boil: .2 });
}
function catCloud(x, y, s, t) {
  push(); translate(x + Math.sin(t) * 20, y); scale(s);
  const c = []; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; c.push([Math.cos(a) * (150 + (i % 2) * 20), Math.sin(a) * (80 + (i % 2) * 12)]); }
  shape(spline(c), { fill: '#f2c230', lw: 7 });
  for (const sx of [-1, 1]) shape([[sx * 60, -70], [sx * 100, -150], [sx * 120, -60]], { fill: '#f2c230', lw: 7 });
  for (const sx of [-1, 1]) eye(sx * 44, -10, 18, 20, { look: [0, .3], pupil: 4, skin: '#f2c230', lw: 5 });
  stroke([[-10, 30], [0, 38], [10, 30]], 5);
  for (const sx of [-1, 1]) for (let k = 0; k < 2; k++) stroke([[sx * 70, 26 + k * 14], [sx * 150, 18 + k * 22]], 4);
  pop();
}

// KUMANDA — Sci-Fi Sitcom Toon tarzında kısa film
import { clamp, lerp, seg, ss, eo, ei, back, hash, TAU } from '/core/lib.js';
import { W, H, INK, init, frame, g, push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, arc, rr, rect, spline, dot, text, screenRect, reset } from './toon.js';
import { hikmet, tuncay, couch, remote, hand, PAL } from './chars.js';
import * as Wd from './worlds.js';
import { DUR, q, VO, SHOTS, shotAt, WIPES, TAGS, T, CUES } from './story.js';

init(document.getElementById('c'));
const J = async f => { try { const r = await fetch(f); if (r.ok) return await r.json(); } catch (e) { } return null; };
const LINES = await J('lines.json'), DURS = (await J('voices/dur.json')) || {}, LIPS = (await J('voices/lips.json')) || {};
const LINE = Object.fromEntries(LINES.map(l => [l.id, l]));
const vdur = id => DURS[id] ?? LINE[id].text.length * .07;

// —— dudak senkronu (12 fps adım) ——
function talk(who, t) {
  const tq = q(t);
  for (const [id, t0] of Object.entries(VO)) {
    if (LINE[id].who !== who) continue;
    if (tq >= t0 && tq < t0 + vdur(id)) {
      const k = Math.floor((tq - t0) * 24), lp = LIPS[id];
      const o = lp ? (lp.o[k] ?? 0) : .4, b = lp ? (lp.b[k] ?? .5) : .5;
      return { o, w: .8 + .45 * b - .2 * o, talking: true };
    }
  }
  return { o: 0, w: 1, talking: false };
}
const blinkAt = (t, list, d = .12) => list.some(b => t >= b && t < b + d);
const tBlinks = t => { const k = Math.floor(t * 12), h = hash(Math.floor(k / 26) * 7.1) > .4; return h && (k % 26 === 0 || k % 26 === 1); };
const popOpen = x => x <= 0 ? 0 : back(clamp(x / .32), 1.7);   // ~%12 aşma
function cam(cx, cy, z, rot = 0, shake = 0, t = 0) {
  reset(); translate(W / 2, H / 2);
  if (shake) { const f = Math.floor(t * 24); translate((hash(f) - .5) * shake * 2, (hash(f + 77) - .5) * shake * 2); }
  scale(z); if (rot) rotate(rot); translate(-cx, -cy);
}
const walkLegs = (tq, on, amp = 22) => on ? [[Math.sin(tq * 14) * amp, -Math.max(0, Math.cos(tq * 14)) * 14], [-Math.sin(tq * 14) * amp, -Math.max(0, -Math.cos(tq * 14)) * 14]] : [[0, 0], [0, 0]];
const landSq = (t, tl) => { const u = t - tl; if (u < 0 || u > .5) return 1; return 1 - .22 * Math.exp(-u * 9) * Math.cos(u * 30); };

// —— poz varsayılanları ——
const SX = 820, FLOOR = 900, HX = 180, TX = -180;
function Hk(t, o = {}) {
  const m = talk('HİKMET', t), tq = q(t);
  return { x: HX, y: 0, face: -1, lid: .58, look: [0, 0], mouth: { o: m.o, w: m.w, sm: -.3 }, sq: 1 + .008 * Math.sin(tq * 2.3), headTilt: .06 + (m.talking ? (m.o - .3) * .06 : 0), ...o };
}
function Tn(t, o = {}) {
  const m = talk('TUNCAY', t), tq = q(t);
  return { x: TX, y: 0, face: 1, t, sit: 1, nerv: .5, look: [.5, -.1], blink: tBlinks(t), mouth: { o: m.o * 1.15, w: m.w, sm: -.5 }, sq: 1 + .012 * Math.sin(tq * 3.1), headTilt: m.talking ? (m.o - .3) * .1 : Math.sin(tq * 1.7) * .03, ...o };
}
const PRESS_ARM = { h: [108, 70], bend: -20 };   // face=1 iken sağ kolçak düğmesi
// Koltuk grubu: koltuk + oturan oyuncular, birlikte uçar
function sofa(t, o = {}) {
  push(); translate(SX + (o.dx || 0), FLOOR + (o.dy || 0)); rotate(o.rot || 0); scale(o.s ?? 1, (o.s ?? 1) * (o.sq ?? 1));
  couch(0, 0, t, { flame: o.flame || 0 });
  if (o.T) tuncay(o.T);
  if (o.H) hikmet(o.H);
  couch(0, 0, t, { front: true, press: o.press || 0, panelLight: o.light || 0 });
  pop();
}
const hover = (t, a = 16) => Math.sin(q(t) * 5) * a;
// Portala emilme: konum portala, ölçek küçülür
function suckG(G, t, t0, t1, px, py) {
  const u = ei(seg(t, t0, t1)); if (u <= 0) return G;
  return { ...G, dx: lerp(G.dx || 0, px - SX, u), dy: lerp(G.dy || 0, py - FLOOR + 120, u), s: (G.s ?? 1) * (1 - u * .95), rot: (G.rot || 0) + u * .5 };
}
// Portaldan fırlama: yay + iniş esnemesi
function spitG(G, t, t0, tl, from, h = 120) {
  if (t < t0) return null;
  if (t < tl) { const u = seg(t, t0, tl); return { ...G, dx: lerp(from[0] - SX, G.dx || 0, u), dy: lerp(from[1] - FLOOR, G.dy || 0, u) - Math.sin(u * Math.PI) * h, s: (G.s ?? 1) * lerp(.35, 1, eo(u * 1.6)), rot: (1 - u) * -.35, sq: 1.15 - u * .15 }; }
  return { ...G, sq: landSq(t, tl) };
}

// ———————————————— planlar ————————————————
const SH = {};
const PX = 1320, PY = 500;   // salondaki portal
SH.open = (t, tq) => {
  cam(960, 540, lerp(1.0, 1.04, seg(t, 0, 4.9)), 0, 2.5, t);
  Wd.home(t, { wash: .8 });
  Wd.portal(PX, PY, 190, t);
  sofa(t, { H: Hk(t, { face: 1, look: [.6, 0], lid: .6 }) });
  // Tuncay koşarak girer, portalı gösterir
  const run = ss(seg(tq, T.run[0], T.run[1])), running = tq < T.run[1];
  const lg = walkLegs(tq, running);
  const flail = Math.sin(tq * 16) * 18;
  tuncay(Tn(t, { x: lerp(-120, 380, run), y: FLOOR, sit: 0, nerv: 1.1, eyeS: 1.15, pupil: 3, sweat: t * 1.4, legL: lg[0], legR: lg[1], lean: running ? .12 : 0, look: [.8, -.3], brow: 1.4,
    armR: running ? { h: [40, 60], bend: 10 } : { h: [150, -60 + flail], bend: -20 }, armL: running ? { h: [-40, 60], bend: -10 } : { h: [-60, -90 - flail], bend: 30 }, mouth: { o: talk('TUNCAY', t).o * 1.3, w: 1, sm: -.9 }, mouthS: 1.3 }));
};
SH.hCU1 = (t, tq) => {
  cam(1010, 400, 2.45);
  Wd.home(t, { wash: .8 });
  sofa(t, { H: Hk(t, { look: [.2, 0], lid: .62 }) });
};
SH.two = (t, tq) => {
  cam(760, 520, 1.32);
  Wd.home(t, { wash: .8 });
  sofa(t, { H: Hk(t, { look: [.3, .2], lid: .58 }) });
  const pt = seg(tq, 8.2, 8.6);   // koltuğun altını gösterir
  tuncay(Tn(t, { x: 420, y: FLOOR, sit: 0, nerv: .8, look: [.7, -.2], lean: .1 + pt * .1, armR: { h: [lerp(120, 170, pt), lerp(-30, 110, pt)], bend: -10 }, armL: { h: [-30, 100], bend: -20 }, sweat: t }));
};
SH.launch = (t, tq) => {
  const ign = tq >= T.ignite, shk = ign ? 9 : 0;
  cam(lerp(900, 1000, ss(seg(t, 14.6, 15.3))), lerp(540, 480, ss(seg(t, 14.6, 15.3))), lerp(1.1, 1.0, seg(t, 9.9, 15.3)), 0, shk, t);
  Wd.home(t, { wash: .8 });
  Wd.portal(PX, PY, 190, t);
  const turned = tq >= T.armUp;
  const reach = ss(seg(tq, T.armUp, T.press));
  const pressed = tq >= T.press && tq < T.press + .25 ? 1 : 0;
  const Hp = Hk(t, turned ? { face: 1, look: [.3, 0], lid: .6, armR: { h: [lerp(-40, PRESS_ARM.h[0], reach), lerp(196, PRESS_ARM.h[1], reach)], bend: -20 } } : { look: [.3, .1] });
  // Tuncay: ateşlemede koltuğa sıçrar
  const hop = seg(tq, T.tHop[0], T.tHop[1]);
  let G = { dx: 0, dy: 0, flame: ign ? lerp(.3, 1, seg(t, T.ignite, T.lift[1])) : 0, press: pressed, light: ign ? 1 : 0, H: Hp };
  const lift = ss(seg(t, T.lift[0], T.lift[1]));
  G.dy = -lift * 140 + (ign ? hover(t, 6) : 0);
  if (hop >= 1) G.T = Tn(t, { nerv: 1.4, eyeS: 1.25, pupil: 2.6, look: [.6, -.4], brow: 1.6, sweat: t * 2, mouth: { o: .8, w: .9, sm: -1 }, sq: landSq(tq, T.tHop[1]), armR: { h: [60, -120], bend: 20 }, armL: { h: [-40, -120], bend: -20 } });
  G = suckG(G, t, T.fly[0], T.fly[1], PX, PY);
  sofa(t, G);
  if (hop < 1) {
    const x = lerp(420, SX + TX, eo(hop)), y = lerp(FLOOR, FLOOR + G.dy, hop) - Math.sin(hop * Math.PI) * 150;
    const pt = seg(tq, 8.2, 8.6);
    tuncay(Tn(t, { x, y, sit: hop, nerv: 1.1, look: [.7, -.2], eyeS: hop > 0 ? 1.25 : 1, sweat: t * 1.5,
      armR: hop > 0 ? { h: [70, -130], bend: 20 } : { h: [120, -20], bend: -10 }, armL: hop > 0 ? { h: [-60, -120], bend: -20 } : { h: [-30, 100], bend: -20 }, mouth: hop > 0 ? { o: .9, w: 1, sm: -1 } : Tn(t).mouth }));
  }
};
SH.rush = (t) => {
  const u = ei(seg(t, 15.3, 15.6));
  cam(PX, PY, lerp(1.0, 7, u));
  Wd.home(t, { wash: 1 });
  Wd.portal(PX, PY, 190, t);
};
// —— EVREN #417 ——
const TEMPLE_G = { dx: -260, dy: -60 };
function templeScene(t, tq, G) {
  Wd.temple(t);
  const bw = seg(t, T.bow[0], T.bow[0] + 99) > 0 ? .5 + .5 * Math.sin(q(t) * 5) : 0;
  Wd.blob(1150, 840, 1.15, t, { bow: bw, look: [.8, -.6] });
  Wd.blob(1780, 850, -1.1, t, { bow: .5 + .5 * Math.sin(q(t) * 5 + 1.5), look: [-.8, -.6] });
  Wd.blob(1320, 960, 1.3, t, { bow: .5 + .5 * Math.sin(q(t) * 5 + .7), look: [.6, -.7], blink: blinkAt(tq, [17.4, 18.9], .12) });
  if (G) sofa(t, G);
}
SH.tWide = (t, tq) => {
  cam(960, 540, lerp(1.0, 1.06, seg(t, 15.6, 19.4)));
  const op = t < 16.3 ? popOpen(t - 15.6) : 1 - ei(seg(t, 16.3, 16.6));
  const m = talk('TUNCAY', t), pt = seg(tq, 16.5, 16.8);
  const base = { ...TEMPLE_G, dy: TEMPLE_G.dy + hover(t), flame: .35,
    H: Hk(t, { face: 1, look: [.8, -.2], lid: .62 }),
    T: Tn(t, { nerv: 1.1, eyeS: 1.2, pupil: 2.8, look: [.9, -.1], sweat: t * 1.3, brow: 1.4, armR: { h: [lerp(-10, 170, pt), lerp(110, -40, pt)], bend: -10 }, mouth: { o: m.o * 1.25, w: m.w, sm: -.8 } }) };
  const G = spitG(base, tq, T.tArrive, T.tArrive + .45, [260, 360], 100);
  templeScene(t, tq, null);
  Wd.portal(260, 360, 150, t, { open: op });
  if (G) sofa(t, G);
};
SH.hCU2 = (t, tq) => {
  const hx = SX + TEMPLE_G.dx + HX + 30, hy = FLOOR + TEMPLE_G.dy - 520;
  cam(hx, hy + 40, 2.35);
  const reach = ss(seg(tq, T.pressT - .3, T.pressT));
  const G = { ...TEMPLE_G, dy: TEMPLE_G.dy + hover(t, 4), flame: .35, press: tq >= T.pressT ? 1 : 0, light: tq >= T.pressT ? 1 : 0,
    H: Hk(t, { face: 1, look: [.9, -.15], lid: .64, brow: -.2, blink: blinkAt(tq, [19.55], .09), armR: { h: [lerp(-40, PRESS_ARM.h[0], reach), lerp(196, PRESS_ARM.h[1], reach)], bend: -20 } }),
    T: Tn(t, { nerv: 1, look: [.9, -.1] }) };
  templeScene(t, tq, G);
};
// —— EVREN #52B ——
const ZAP_G = { dx: -160, dy: -40 };
const ZAPPAL = [null, { suit: '#ff4fa3', suitS: '#c8327e', hair: '#9df03c', hairS: '#6fb820', skinT: '#7fd8f5', skinTs: '#55b4d4' },
  { suit: '#ffd23c', suitS: '#d4a820', hair: '#3a2bb8', hairS: '#241b80', skinT: '#c4f07a', skinTs: '#9ccc52' },
  { suit: '#8a8a8a', suitS: '#5e5e5e', hair: '#3a3a3a', hairS: '#222', skinT: '#d8d8d8', skinTs: '#b0b0b0', stripe: '#fff', shoe: '#fff' }];
function zapState(t) { return T.zaps.filter(z => t >= z + .12).length; }
function zapScene(t, tq, Hover) {
  Wd.zapWorld(t);
  const zi = T.zaps.findIndex(z => t >= z && t < z + .25);
  Wd.zapper(1500, 300, t, { zap: zi >= 0 ? 1 : 0, look: [-.8, .5] });
  const k = zapState(t), m = talk('TUNCAY', t);
  const tk = Tn(t, { pal: ZAPPAL[k], s: k === 2 ? .7 : 1, nerv: 1.2 + k * .2, eyeS: 1.2, pupil: 2.6, look: [.9, -.5], sweat: t * 1.5, brow: 1.5, mouth: { o: m.o * 1.25, w: m.w, sm: -.9 }, armR: { h: [60, -110], bend: 20 }, armL: { h: [-40, -110], bend: -20 } });
  sofa(t, { ...ZAP_G, dy: ZAP_G.dy + hover(t), flame: .35, H: Hk(t, { face: 1, look: [.7, -.5], lid: .6, ...Hover }), T: tk, press: tq >= T.pressZ ? 1 : 0, light: tq >= T.pressZ ? 1 : 0 });
  if (zi >= 0) screenRect('#fff36a', .25);   // zap flaşı (düz)
}
SH.zap = (t, tq) => {
  cam(960, 540, 1.0, 0, T.zaps.some(z => t >= z && t < z + .2) ? 10 : 0, t);
  const op = t < 23.0 ? popOpen(t - 22.4) : 1 - ei(seg(t, 23.0, 23.3));
  Wd.portal(240, 380, 150, t, { open: op });
  if (t < 22.85) { const G = spitG({ ...ZAP_G, flame: .35, H: Hk(t, { face: 1 }), T: Tn(t, { nerv: 1.2 }) }, tq, 22.4, 22.85, [240, 380], 90); Wd.zapWorld(t); Wd.zapper(1500, 300, t, {}); Wd.portal(240, 380, 150, t, { open: op }); if (G) sofa(t, G); return; }
  zapScene(t, tq, {});
  Wd.portal(240, 380, 150, t, { open: op });
};
SH.zapH = (t, tq) => {
  const hx = SX + ZAP_G.dx + HX + 30, hy = FLOOR + ZAP_G.dy - 520;
  cam(hx, hy + 40, 2.3);
  const reach = ss(seg(tq, T.pressZ - .3, T.pressZ));
  zapScene(t, tq, { look: [-.2, 0], lid: .68, armR: { h: [lerp(-40, PRESS_ARM.h[0], reach), lerp(196, PRESS_ARM.h[1], reach)], bend: -20 } });
};
// —— hızlı kurgu: aynı kadraj, sadece dünya değişir ——
function montage(t, tq, world, tc, press) {
  cam(960, 540, lerp(1.0, 1.05, seg(t, tc, tc + 1.3)));
  world(t);
  const reach = ss(seg(tq, press - .25, press));
  sofa(t, { dx: 0, dy: -50 + hover(t), flame: .35, press: tq >= press ? 1 : 0, light: 1,
    H: Hk(t, { face: 1, look: [.6, 0], lid: .68, armR: { h: [lerp(-40, PRESS_ARM.h[0], reach), lerp(196, PRESS_ARM.h[1], reach)], bend: -20 } }),
    T: Tn(t, { nerv: 1.4, eyeS: 1.25, pupil: 2.4, look: [.8, -.2], sweat: t * 2, brow: 1.6, mouth: { o: .5, w: .7, sm: -1 } }) });
}
SH.m1 = (t, tq) => montage(t, tq, Wd.peng, 27.3, T.pressM1);
SH.m2 = (t, tq) => montage(t, tq, Wd.catWorld, 28.6, T.pressM2);
// —— BEJ: normal salon ——
function beigeTV(t) {
  if (t < T.tvOpen) return null;
  return () => { const u = popOpen(t - T.tvOpen); Wd.portal(1605, 450, 120, t, { open: u, sx: 1, wash: false }); };
}
SH.bej = (t, tq) => {
  cam(lerp(900, 860, ss(seg(t, 30, 36.9))), 540, lerp(1.0, 1.14, ss(seg(t, 30, 36.9))));
  Wd.beige(t);
  const land = seg(t, 29.9, 30.0), G = { dx: 0, dy: lerp(-60, 0, ei(land)), sq: landSq(t, 30.0) };
  const m = talk('TUNCAY', t);
  const lookAround = tq < 31.0 ? [-.9, -.3] : tq < 32.2 ? [.9, -.3] : [.6, -.1];
  const sh = seg(tq, T.shift, T.shift + .35), squirm = sh > 0 && sh < 1 ? Math.sin(sh * Math.PI * 3) * 8 : 0;
  const reach = ss(seg(tq, T.shift + .3, 36.9));
  sofa(t, { ...G,
    H: Hk(t, { face: tq < 33.4 ? 1 : -1, look: tq < 33.4 ? [.4, 0] : [.3, .1], lid: .6 }),
    T: Tn(t, { nerv: .5, look: tq >= T.shift ? [-.4, .8] : lookAround, lid: .1, bob: squirm, brow: tq >= T.shift ? .3 : 1, mouth: { o: m.o, w: m.w, sm: tq >= T.shift ? -.2 : -.4 },
      armL: { h: [lerp(10, -10, reach), lerp(110, 150, reach)], bend: -16 } }) });
};
SH.insert = (t, tq) => {
  cam(545, 650, lerp(3.0, 3.15, seg(t, 36.9, 39.6)));
  Wd.beige(t);
  sofa(t, { H: Hk(t, { face: -1 }), T: Tn(t, { nerv: .2, look: [-.4, .8] }) });
  // minder aralığından çıkan kumanda
  const pu = eo(seg(tq, T.pull[0], T.pull[1])), rc = ss(seg(tq, T.reach[0], T.reach[1]));
  const gx = 535, gy = 712;
  const hy = lerp(gy - 80, gy - 10, rc) - pu * 150;
  remote(gx, hy + 40, -.15 + pu * .1, .9, {});
  shape(rr(gx - 50, gy - 14, 100, 46, 16), { fill: PAL.couch, lw: 7 });   // minder dudağı kumandanın altını örter
  hand(gx + 6, hy + 10, Math.PI / 2 + .3, 26, PAL.skinT, { fist: true });
  if (tq >= T.hold) for (let k = 0; k < 3; k++) { const a = -Math.PI / 2 + (k - 1) * .6; stroke([[gx + Math.cos(a) * 110, hy - 40 + Math.sin(a) * 110], [gx + Math.cos(a) * 150, hy - 40 + Math.sin(a) * 150]], 7); }   // "tadaa" çizgileri
};
const T_HOLD = { h: [40, -70], bend: 20, hold: 'remote', ra: .1 };
SH.dead = (t, tq) => {
  cam(820, 520, lerp(1.25, 1.4, ss(seg(t, 39.6, 42.6))));
  Wd.beige(t);
  sofa(t, { H: Hk(t, { face: 1, look: [.2, 0], lid: .62 }), T: Tn(t, { nerv: 0, look: [.9, -.2], lid: .15, blink: blinkAt(tq, [41.1], .09), mouth: { o: 0, w: .7, sm: -.6 }, armR: T_HOLD, brow: .5 }) });
};
SH.hCU3 = (t, tq) => {
  cam(1010, 400, 2.5);
  Wd.beige(t);
  const lk = tq < 42.75 ? [.2, 0] : [-.95, 0];   // göz bebekleri Tuncay'a kayar, yüz kıpırdamaz
  sofa(t, { H: Hk(t, { face: 1, look: lk, lid: .64 }), T: Tn(t, { nerv: 0, armR: T_HOLD }) });
};
function whip(t, a, b, t0, d) { const u = ss(seg(t, t0, t0 + d)); return [lerp(a[0], b[0], u), lerp(a[1], b[1], u), u]; }
SH.tCU = (t, tq) => {
  const [cx, cy, u] = whip(t, [1010, 400], [650, 470], 44.0, .2);
  const shk = t > 44.3 && t < 44.75 ? 14 : 0;
  cam(cx, cy, 2.4, 0, shk, t);
  Wd.beige(t);
  const m = talk('TUNCAY', t);
  sofa(t, { H: Hk(t, { face: 1, look: [-.95, 0], lid: .64 }), T: Tn(t, { nerv: 1.6, eyeS: 1.3, pupil: 2.2, look: [.9, -.2], sweat: t * 1.8, brow: 1.8, mouthS: 1.6, mouth: { o: Math.min(1, m.o * 1.4), w: m.w * 1.1, sm: -1 },
    armR: { h: [70, -100], bend: 20, hold: 'remote', ra: Math.sin(q(t) * 14) * .2 }, armL: { h: [-60, -110], bend: -30 } }) });
  if (u > 0 && u < 1) { reset(); for (let k = 0; k < 14; k++) { const y = hash(k) * H; fillOnly(rect(0, y, W, 6 + hash(k + 3) * 10), 'rgba(239,227,200,.85)', { boil: 0 }); } }
};
SH.hCU4 = (t, tq) => {
  cam(1012, 395, lerp(3.0, 3.15, seg(t, 48.6, 51.0)));
  Wd.beige(t);
  const shr = seg(tq, 49.9, 50.4), sh = shr > 0 && shr < 1 ? Math.sin(shr * Math.PI) : 0;
  sofa(t, { H: Hk(t, { face: 1, look: [-.9, 0], lid: .7, bob: -sh * 12, brow: sh * .4 }), T: Tn(t, { nerv: .3, armR: T_HOLD }) });
};
SH.final = (t, tq) => {
  const ign = tq >= T.ign2;
  cam(lerp(1000, 1180, ss(seg(t, 54.5, 55.1))), lerp(540, 480, ss(seg(t, 54.5, 55.1))), 1.0, 0, ign ? 8 : 0, t);
  const tvS = beigeTV(t);
  Wd.beige(t, { tvScreen: tvS });
  const opBig = t < 54.45 ? 0 : popOpen(t - 54.45);
  Wd.portal(1500, 470, 210, t, { open: opBig });
  const gv = seg(tq, T.give[0], T.give[1]), has = tq >= 51.4;
  const aimU = ss(seg(tq, 53.4, T.aim[1]));
  const Hp = Hk(t, has
    ? { face: tq >= 52.0 ? 1 : -1, look: tq >= 52.0 ? [.9, -.1] : [.5, 0], lid: .6, holdR: 'remote', press: tq >= T.click && tq < T.click + .25 ? 1 : 0,
        armR: tq >= 52.0 ? { h: [lerp(40, 160, aimU), lerp(150, -50, aimU)], bend: -20, ra: lerp(0, 1.2, aimU) } : { h: [60, 120], bend: 20 } }
    : { face: -1, look: [.6, .1], armR: { h: [lerp(-40, 90, gv), lerp(196, 120, gv)], bend: 20 } });
  let G = { dx: 0, dy: 0, flame: ign ? lerp(.3, 1, seg(t, T.ign2, T.lift2[1])) : 0, light: ign ? 1 : 0, H: Hp,
    T: Tn(t, { nerv: ign ? 1.4 : .3, eyeS: ign ? 1.25 : 1, look: tq >= 52.0 ? [.9, -.3] : [.9, -.1], lid: ign ? 0 : .2, mouth: { o: ign ? .8 : 0, w: .8, sm: -.8 }, brow: ign ? 1.6 : .4,
      armR: has ? { h: [-10, 110], bend: 16 } : { h: [lerp(40, 140, gv), lerp(-70, -20, gv)], bend: 20, hold: 'remote', ra: .1 }, armL: ign ? { h: [-40, -120], bend: -20 } : undefined }) };
  G.dy = -ss(seg(t, T.lift2[0], T.lift2[1])) * 120 + (ign ? hover(t, 6) : 0);
  G = suckG(G, t, T.fly2[0], T.fly2[1], 1500, 470);
  sofa(t, G);
};
SH.rush2 = (t) => {
  const u = ei(seg(t, 55.1, 55.4));
  cam(1500, 470, lerp(1.0, 7, u));
  Wd.beige(t, { tvScreen: beigeTV(t) });
  Wd.portal(1500, 470, 210, t);
};

// ———————————————— ekran katmanı ————————————————
function wipe(t) {
  for (const [tc, hw] of WIPES) {
    const d = Math.abs(t - tc); if (d > hw) continue;
    const u = 1 - d / hw, R = 1350 * Math.pow(u, .6);
    reset(); Wd.portal(960, 540, R, t, { open: 1, sx: 1, spin: 2.2 });
    if (d < .03) screenRect('#ffd6fb', .7);
  }
}
function tagInfo(t) {
  for (const tg of TAGS) { const [a, b] = tg; if (t >= a && t < b) return tg; } return null;
}
function tag(t) {
  const tg = tagInfo(t); if (!tg) return;
  const [a, b, id, desc, bg, fg] = tg;
  const u = t - a, n = Math.floor(u * (b - a < 1.5 ? 110 : 40)), s1 = id.slice(0, n), s2 = desc.slice(0, Math.max(0, n - id.length));
  reset();
  const pop_ = back(seg(t, a, a + .18), 2.2);
  push(); translate(60, 52); scale(pop_);
  g.font = '400 40px VT323'; const w1 = Math.max(g.measureText(desc).width + 60, 330);
  shape(rr(0, 0, w1, 112, 12), { fill: bg, lw: 7 });
  text('▶ ' + s1 + (n < id.length && Math.floor(t * 6) % 2 ? '█' : ''), 22, 36, { font: '400 52px VT323', fill: fg, align: 'left' });
  text(s2, 24, 82, { font: '400 40px VT323', fill: fg, align: 'left' });
  pop();
}
// Altyazı: beyaz yuvarlak kalın yazı + kalın siyah kontur + konuşmacı rengi etiket
const WHO_COL = { 'HİKMET': '#8a2c3e', 'TUNCAY': '#1fa6a0' };
const WORLD_CUTS = [15.6, 22.4, 27.3, 28.6, 29.9, 39.6, 55.4];
export const SUBS = Object.entries(VO).map(([id, t0]) => {
  const L = LINE[id], d = vdur(id);
  let t1 = t0 + Math.max(d + .35, .9 + L.text.length / 17);
  const nxt = Object.entries(VO).map(([, s]) => s).filter(s => s > t0).sort((a, b) => a - b)[0];
  const cut = WORLD_CUTS.find(c => c > t0 + .1); if (cut && t1 > cut) t1 = Math.max(cut - .02, t0 + d + .2);
  return { id, t0, t1: +t1.toFixed(3), who: L.who, text: L.text };
});
function wrapSub(str) {
  g.setTransform(1, 0, 0, 1, 0, 0); g.font = '800 50px "Baloo 2"';
  if (g.measureText(str).width < 1300) return [str];
  const mid = str.length / 2; let best = -1;
  for (let i = 0; i < str.length; i++) if (str[i] === ' ' && (best < 0 || Math.abs(i - mid) < Math.abs(best - mid))) best = i;
  return [str.slice(0, best), str.slice(best + 1)];
}
function subs(t) {
  const act = SUBS.filter(s => t >= s.t0 && t < s.t1).slice(-2);
  let y = H - 92;
  for (let i = act.length - 1; i >= 0; i--) {
    const s = act[i], a = i === act.length - 1 ? 1 : .7, lines = wrapSub(s.text);
    const pop_ = back(seg(t, s.t0, s.t0 + .12), 2);
    g.setTransform(1, 0, 0, 1, 0, 0); g.font = '800 50px "Baloo 2"';
    const tw = Math.max(...lines.map(l => g.measureText(l).width)); g.font = '800 26px "Baloo 2"'; const nw = g.measureText(s.who).width + 34;
    const total = nw + 22 + tw, x0 = (W - total) / 2, y0 = y - (lines.length - 1) * 66;
    reset(); g.globalAlpha = a;
    push(); translate(x0 + nw / 2, y0 - 4); scale(pop_); translate(-nw / 2, 0);
    shape(rr(0, -22, nw, 44, 14), { fill: WHO_COL[s.who], lw: 5 });
    text(s.who, nw / 2, 2, { font: '800 26px "Baloo 2"', fill: '#fff' });
    pop();
    lines.forEach((l, k) => text(l, x0 + nw + 22, y0 + k * 66, { font: '800 50px "Baloo 2"', fill: '#fff', align: 'left', outlineW: 11 }));
    g.globalAlpha = 1;
    y = y0 - 84;
  }
}
// Başlık kartı: 70'ler TV harfleri, krem dolgu + mercan sert gölge; arkada küçülen koltuk
function endCard(t) {
  reset(); screenRect('#163a3a');
  for (let k = 0; k < 6; k++) fillOnly(rect(0, k * 180, W, 90), 'rgba(255,255,255,.035)', { boil: 0 });
  const k = t - T.end;
  // final gag: koltuk sonsuzlukta süzülür, Hikmet kumandayla zaplamaya devam
  push(); translate(lerp(-300, 2200, seg(t, T.end + 1.0, DUR)), 760 + Math.sin(k * 2) * 20); scale(.38);
  translate(-SX, -FLOOR);
  sofa(t, { flame: .4, H: Hk(t, { face: 1, holdR: 'remote', armR: { h: [160, -50], bend: -20, ra: 1.2 }, press: Math.floor(k * 2) % 2, lid: .62 }), T: Tn(t, { nerv: 1, look: [.5, -.3], sweat: t }) });
  pop();
  const s = back(seg(q(t), T.end, T.end + .3), 2.2);
  reset(); translate(960, 380); scale(s); rotate(-.04);
  text('KUMANDA', 14, 14, { font: '400 210px Bungee', fill: '#ff6f61', outlineW: 26, outlineCol: INK });
  text('KUMANDA', 0, 0, { font: '400 210px Bungee', fill: '#fff3d6', outlineW: 26, outlineCol: INK });
  reset();
  const b = ss(seg(t, T.end + .5, T.end + 1));
  g.globalAlpha = b;
  text('BİR KOLTUK · SONSUZ EVREN', 960, 560, { font: '400 64px VT323', fill: '#ffd54a', outlineW: 9 });
  g.globalAlpha = 1;
}

function render(t) {
  frame(t);
  screenRect('#000');
  const [, , name] = shotAt(t), tq = q(t);
  if (name === 'end') endCard(t); else SH[name](t, tq);
  wipe(t);
  tag(t);
  subs(t);
}
// readcheck: ekrandaki yazılar
window.TEXTS = t => {
  const out = [], tg = tagInfo(t);
  if (tg) out.push({ id: 'tag' + tg[0], text: tg[2] + ' ' + tg[3], x0: 60, y0: 52, x1: 600, y1: 164, pass: !!tg[6] });
  if (t >= T.end) out.push({ id: 'title', text: 'KUMANDA', x0: 360, y0: 260, x1: 1560, y1: 480 }, ...(t >= T.end + .5 ? [{ id: 'sub', text: 'BİR KOLTUK · SONSUZ EVREN', x0: 560, y0: 520, x1: 1360, y1: 600 }] : []));
  return out;
};

// —— ses olayları (mix.py / score.py için) ——
function events() {
  const ev = [], add = (type, t, o = {}) => ev.push({ type, t: +t.toFixed(3), ...o });
  for (const [id, t0] of Object.entries(VO)) add('vo', t0, { id });
  for (const c of CUES) add('cue', c.t0, c);
  let cur = null;
  for (const [a, b, , w] of SHOTS) { if (cur && cur.w === w && Math.abs(cur.b - a) < .01) cur.b = b; else { if (cur) add('amb', cur.a, { w: cur.w, d: +(cur.b - cur.a).toFixed(3) }); cur = { a, b, w }; } }
  add('amb', cur.a, { w: cur.w, d: +(cur.b - cur.a).toFixed(3) });
  // ev
  add('portalHum', 0, { d: 15.6 });
  [.3, .5, .7, .9].forEach(x => add('step', x, { v: .6 }));
  add('squeak', 8.3, { v: .4 });
  add('click', T.press); add('ignite', T.ignite); add('rocket', T.ignite + .05, { d: 15.3 - T.ignite }); add('boing', T.tHop[1], { v: .6 });
  add('suck', T.fly[0]); add('whooshBig', 15.25);
  for (const [tc] of WIPES) add('portalWhoosh', tc - .16);
  // tapınak
  add('portalOpen', 15.65, { v: .6 }); add('pop', T.tArrive); add('portalClose', 16.55, { v: .5 }); add('rocket', 15.7, { d: 6.7, v: .3 });
  [16.0, 16.4, 16.8, 17.2, 17.6, 18.0, 18.4, 18.8].forEach((x, i) => add('glorp', x, { v: .35 + (i % 2) * .1 }));
  add('chime', 16.1); add('chime', 18.1, { v: .6 }); add('click', T.pressT);
  // zap
  add('portalOpen', 22.42, { v: .6 }); add('pop', 22.85); add('portalClose', 23.25, { v: .5 }); add('rocket', 22.5, { d: 4.8, v: .3 });
  T.zaps.forEach(x => { add('zap', x); add('boing', x + .12, { v: .5 }); });
  add('blip', 22.7, { v: .6 }); add('click', T.pressZ);
  // hızlı kurgu
  add('rocket', 27.3, { d: 2.6, v: .3 }); add('click', T.pressM1); add('click', T.pressM2); add('honk', 27.7, { v: .5 }); add('meow', 29.0, { v: .5 });
  // bej
  add('thud', 30.0); add('rocketOff', 30.0);
  add('rustle', T.shift); add('rustle', T.reach[0], { v: .7 }); add('squeak', T.pull[0], { v: .5 }); add('tada', T.hold, { v: .5 });
  add('blip', 41.1, { v: .4 });
  add('swish', 44.0);
  add('click', T.click); add('tvOn', T.click + .03); add('portalOpen', 54.45); add('ignite', T.ign2); add('rocket', T.ign2 + .05, { d: 55.1 - T.ign2 }); add('suck', T.fly2[0]); add('whooshBig', 55.0);
  add('slam', T.end, { v: .8 });
  return ev.sort((a, b) => a.t - b.t);
}

window.render = render; window.DUR = DUR; window.EV = events(); window.SUBS = SUBS;
for (const f of ['800 50px "Baloo 2"', '400 60px Bungee', '400 40px VT323']) await document.fonts.load(f, 'ĞŞİığş');
render(parseFloat(new URLSearchParams(location.search).get('t') ?? '2.5'));
window.READY = true;

// chars.js — özgün oyuncular: HİKMET dayı (soğukkanlı mucit), TUNCAY (panik yeğen) + aksesuarlar (roketli koltuk, kumanda, TV, çaydanlık jeneratör)
// Karakter yerel koordinatı: başlangıç ayak hizasında yerde, y aşağı; face=1 sağa bakar (3/4), -1 aynalar
import { clamp, lerp, hash, TAU } from '/core/lib.js';
import { INK, push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, arc, spline, rr, rect, noodle, quad, dot, text } from './toon.js';

export const PAL = {
  skinH: '#e8b48a', skinHs: '#c98f66', robe: '#8a2c3e', robeS: '#651d2c', lapel: '#f1e2c4', stache: '#e4ded4', stacheS: '#b9b0a3',
  col: '#b9c0c8', colS: '#8f98a3', slip: '#3a6ea5', slipS: '#2a5280', pj: '#e9c46a', pjS: '#c9a24a',
  skinT: '#f2c7a2', skinTs: '#d9a682', suit: '#1fa6a0', suitS: '#157a76', stripe: '#f4f1ea', hair: '#5a3424', hairS: '#3e2318', shoe: '#f4f1ea', shoeS: '#d8d0c2',
  mouthIn: '#4a1a2a', tongue: '#e8637a', white: '#ffffff',
  couch: '#d0643a', couchS: '#a84a28', couchDot: '#f6e3c2', wood: '#7a4a2a', woodS: '#5a3520', metal: '#9aa3ad', metalS: '#6f7883',
};

// —— yüz parçaları ——
export function eye(cx, cy, rx, ry, { lid = 0, look = [0, 0], pupil = 4.5, skin = PAL.skinH, closed = false, lw = 6, jitter = 0, lower = 0 } = {}) {
  if (closed) { stroke(arc(cx, cy + ry * .15, rx * .8, ry * .45, Math.PI * .1, Math.PI * .9, 14), lw); return; }
  shape(ell(cx, cy, rx, ry, 36), {
    fill: PAL.white, lw, shade: () => {
      dot(cx + look[0] * rx * .55 + jitter, cy + look[1] * ry * .5, pupil);
      if (lid > 0) {
        const yl = cy - ry + lid * 2 * ry;
        fillOnly([[cx - rx * 1.3, cy - ry * 1.4], [cx + rx * 1.3, cy - ry * 1.4], [cx + rx * 1.3, yl], [cx - rx * 1.3, yl + ry * .08]], skin, { boil: .5 });
        stroke([[cx - rx * 1.2, yl + ry * .08], [cx + rx * 1.2, yl]], lw);
      }
      if (lower > 0) { const yb = cy + ry - lower * 2 * ry; fillOnly([[cx - rx * 1.3, yb], [cx + rx * 1.3, yb], [cx + rx * 1.3, cy + ry * 1.4], [cx - rx * 1.3, cy + ry * 1.4]], skin, { boil: .5 }); stroke([[cx - rx * 1.2, yb], [cx + rx * 1.2, yb]], lw * .8); }
    }
  });
}
export function mouth(cx, cy, mw, { o = 0, w = 1, sm = 0, skew = 0, lw = 6, teeth = true, tongue = true } = {}) {
  const hw = mw * w / 2, k = mw * .22, lc = [cx - hw, cy - sm * k + skew * k], rc = [cx + hw, cy - sm * k - skew * k];
  if (o < .07) { stroke(quad(lc, [cx, cy + sm * k * 1.2], rc, 12), lw); return; }
  const h = o * mw * .62;
  const P = [...quad(lc, [cx, cy - h * .25 + sm * k * .4], rc, 12), ...quad(rc, [cx, cy + h + sm * k * .6], lc, 14)];
  shape(P, {
    fill: PAL.mouthIn, lw, shade: () => {
      if (teeth && o > .22) fillOnly(rect(cx - hw * 1.2, cy - h, hw * 2.4, h * .32 + (cy - Math.min(lc[1], rc[1])) * .2 + 6), PAL.white, { boil: .3 });
      if (tongue) fillOnly(ell(cx + hw * .15, cy + h * .95, hw * .6, h * .45, 20), PAL.tongue, { boil: .3 });
    }
  });
}
export function hand(x, y, ang, r = 21, col = PAL.skinH, { fist = false, lw = 6 } = {}) {
  push(); translate(x, y); rotate(ang);
  const pts = fist ? spline([[-r * .6, -r * .8], [r * .7, -r * .9], [r * 1.1, -r * .1], [r * .8, r * .8], [-r * .5, r * .9], [-r * .9, 0]])
    : spline([[-r * .5, -r * .85], [r * .5, -r * 1.05], [r * 1.35, -r * .75], [r * 1.05, -r * .3], [r * 1.5, -r * .1], [r * 1.1, r * .3], [r * 1.35, r * .7], [r * .6, r * .95], [-r * .6, r * .8], [-r * .95, 0]]);
  shape(pts, { fill: col, lw });
  stroke([[r * .2, -r * .15], [r * .75, -r * .45]], lw * .6);
  pop();
}
export const sweat = (x, y, s = 1) => shape(spline([[x, y - 16 * s], [x + 9 * s, y + 4 * s], [x, y + 12 * s], [x - 9 * s, y + 4 * s]]), { fill: '#bfe9ff', lw: 5 });

// —— aksesuarlar ——
// Kumanda: koyu kahve, turuncu tuşlar, kırmızı güç tuşu. cover=false → pil kapağı yok (piller görünür)
export function remote(x, y, a = 0, s = 1, { press = 0, cover = true, eye_ = false, look = [0, 0], blink = false } = {}) {
  push(); translate(x, y); rotate(a); scale(s);
  shape(rr(-26, -88, 52, 176, 18), { fill: '#3b3230', lw: 7, shade: () => fillOnly(rect(8, -96, 26, 190), '#2a2321', { boil: .3 }) });
  shape(ell(0, -60 + press * 2, 13, 11 - press * 3, 18), { fill: press ? '#ff7b6b' : '#e8392b', lw: 5 });
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) shape(rr(-18 + c * 13, -36 + r * 15, 10, 9, 3), { fill: '#f2a03d', lw: 3 });
  if (!cover) {
    shape(rr(-19, 26, 38, 56, 5), { fill: '#1a1515', lw: 5 });
    for (const bx of [-9, 9]) shape(rr(bx - 7, 30, 14, 48, 4), { fill: '#e9c43a', lw: 4, shade: () => fillOnly(rect(bx - 9, 30, 20, 16), INK, { boil: 0 }) });
  } else stroke([[-18, 30], [18, 30]], 4, { line: '#5a4b48' });
  if (eye_) eye(0, -60, 22, 22, { look, pupil: 5, closed: blink, lw: 5, skin: '#3b3230' });
  pop();
}
// Roketli koltuk: başlangıç ön-orta yer noktası; flame 0..1 alev; front=true sadece kolçaklar (karakterlerin önü)
export function couch(x, y, t, { flame = 0, front = false, press = 0, panelLight = 0 } = {}) {
  push(); translate(x, y);
  if (!front) {
    // roket iticiler (koltuğun altında)
    for (const rx of [-220, 220]) {
      if (flame > 0) {
        const fl = 50 + flame * 90 + Math.sin(t * 40 + rx) * 14 * flame;
        shape(spline([[rx - 30, 30], [rx + 30, 30], [rx + 18, 30 + fl * .55], [rx, 30 + fl], [rx - 18, 30 + fl * .55]]), { fill: '#ff9a2e', lw: 6, shade: () => fillOnly(spline([[rx - 16, 26], [rx + 16, 26], [rx + 8, 30 + fl * .45], [rx, 30 + fl * .7], [rx - 8, 30 + fl * .45]]), '#ffe066', { boil: .5 }) });
      }
      shape(rr(rx - 40, -60, 80, 92, 14), { fill: PAL.metal, lw: 7, shade: () => fillOnly(rect(rx + 10, -70, 40, 110), PAL.metalS, { boil: .3 }) });
      shape(rr(rx - 32, 22, 64, 18, 4), { fill: '#4a4f58', lw: 5 });
    }
    // sırt
    shape(rr(-340, -400, 680, 270, 60), { fill: PAL.couch, lw: 8, shade: () => { fillOnly(rect(-360, -180, 720, 60), PAL.couchS, { boil: .3 }); fabric(-330, -390, 660, 250); } });
    stroke([[0, -390], [0, -170]], 5);
    // oturma minderleri + taban
    shape(rr(-330, -150, 660, 110, 20), { fill: PAL.couchS, lw: 7 });
    for (const cx of [-160, 160]) shape(rr(cx - 160, -215, 320, 78, 22), { fill: PAL.couch, lw: 7, shade: () => { fillOnly(rect(cx - 170, -160, 340, 30), PAL.couchS, { boil: .3 }); fabric(cx - 150, -210, 300, 60); } });
    for (const lx of [-280, 280]) shape(rr(lx - 14, -44, 28, 44, 6), { fill: PAL.wood, lw: 6 });
  } else {
    for (const ax of [-1, 1]) {
      shape(rr(ax * 360 - 50, -300, 100, 250, 40), { fill: PAL.couch, lw: 8, shade: () => { fillOnly(rect(ax * 360 + (ax > 0 ? 0 : -60), -300, 60, 260), PAL.couchS, { boil: .3 }); fabric(ax * 360 - 40, -290, 80, 230); } });
    }
    // sağ kolçakta kontrol paneli + büyük kırmızı düğme
    shape(rr(320, -332, 84, 40, 8), { fill: '#d9d4c8', lw: 6 });
    shape(ell(362, -318 + press * 3, 18, 11 - press * 4, 18), { fill: press ? '#ff7b6b' : '#e8392b', lw: 5 });
    for (let i = 0; i < 2; i++) dot(334 + i * 56, -312, 5, panelLight && Math.floor(t * 8) % 2 === i ? '#ffe066' : '#5a5a5a');
  }
  pop();
}
function fabric(x, y, w, h) {   // çiçekli kumaş
  for (let i = 0; i < Math.floor(w * h / 5200); i++) {
    const px = x + hash(i * 3.3 + x) * w, py = y + hash(i * 5.7 + y) * h;
    for (let k = 0; k < 4; k++) { const a = k / 4 * TAU; dot(px + Math.cos(a) * 6, py + Math.sin(a) * 6, 4, PAL.couchDot); }
    dot(px, py, 3, '#f2a03d');
  }
}
// Çaydanlık jeneratör (sehpada): iki katlı çaydanlık + antenler + bobin
export function teapotGen(x, y, t, { on = 1 } = {}) {
  push(); translate(x, y);
  shape(spline([[-70, 0], [70, 0], [84, -40], [62, -96], [-62, -96], [-84, -40]]), { fill: '#c9ccd2', lw: 7, shade: () => fillOnly(rect(20, -110, 80, 120), '#a3a8b1', { boil: .3 }) });
  shape(noodle([78, -60], [130, -110], 14, 22, 12), { fill: '#c9ccd2', lw: 6 });
  shape(rr(-52, -110, 104, 18, 6), { fill: '#a3a8b1', lw: 5 });
  shape(spline([[-40, -110], [40, -110], [48, -140], [28, -176], [-28, -176], [-48, -140]]), { fill: '#e8392b', lw: 6, shade: () => fillOnly(rect(10, -180, 50, 80), '#b8281d', { boil: .3 }) });
  shape(ell(0, -182, 14, 9, 12), { fill: '#3b3230', lw: 5 });
  for (const [ax, ay] of [[-30, -170], [30, -172]]) { stroke(spline([[ax, ay], [ax * 1.6, ay - 50], [ax * 1.2, ay - 90]], false), 5); dot(ax * 1.2, ay - 90, 8, on && Math.floor(t * 6) % 2 ? '#ffe066' : '#e8392b'); }
  for (let k = 0; k < 4; k++) stroke(arc(0, -40 + k * 8, 76, 10, 0, Math.PI, 16), 3, { line: '#b07a3a' });
  pop();
}
// Tüplü TV + tavşan kulağı anten. screen(x,y,w,h) çağrısı ekran içine çizer (kırpılmış)
export function tv(x, y, t, { col = '#7a4a2a', colS = '#5a3520', screen = null, scr = '#2f3b36' } = {}) {
  push(); translate(x, y);
  stroke([[-10, -330], [-90, -470]], 5); stroke([[10, -330], [80, -480]], 5); dot(-90, -470, 8); dot(80, -480, 8);
  shape(rr(-180, -340, 360, 300, 30), { fill: col, lw: 8, shade: () => fillOnly(rect(90, -350, 110, 320), colS, { boil: .3 }) });
  const SP = shape(rr(-150, -310, 230, 220, 40), { fill: scr, lw: 7, shade: () => { if (screen) screen(); else { fillOnly(rr(-130, -296, 60, 30, 14), 'rgba(255,255,255,.18)', { boil: .2 }); } } });
  for (let k = 0; k < 2; k++) shape(ell(130, -270 + k * 60, 20, 20, 16), { fill: '#d9d4c8', lw: 5 });
  for (let k = 0; k < 4; k++) stroke([[105, -150 + k * 12], [155, -150 + k * 12]], 4);
  for (const lx of [-140, 140]) shape(rr(lx - 12, -40, 24, 40, 5), { fill: colS, lw: 6 });
  pop();
  return SP;
}

// —— HİKMET dayı (hep oturur) ——
// P: {x,y,s,face, lid,look,brow,mouth:{o,w,sm},blink,closed, armR:{h,bend}, armL, holdR:'remote', press, headTilt, lean, sweat, cover}
export function hikmet(P) {
  const f = P.face ?? 1;
  push(); translate(P.x, P.y + (P.bob || 0)); scale((P.s ?? 1) * f, (P.s ?? 1) * (P.sq ?? 1)); translate(0, -36);
  // bacaklar: oturur; diz öne, terlik
  for (const sx of [-1, 1]) {
    shape(noodle([sx * 46, -176], [sx * 58, -28], sx * -4, 46, 40), { fill: PAL.pj, lw: 7, shade: () => { for (let k = 0; k < 4; k++) fillOnly(rect(-200, -160 + k * 34, 400, 12), PAL.pjS, { boil: .3 }); } });
    shape(spline([[sx * 58 - 38, 12], [sx * 58 - 34, -22], [sx * 58 + 10, -28], [sx * 58 + 50, -10], [sx * 58 + 44, 12]]), { fill: PAL.slip, lw: 7, shade: () => fillOnly(rect(sx * 58 - 50, 0, 110, 20), PAL.slipS, { boil: .3 }) });
    shape(ell(sx * 46, -184, 50, 30, 20), { fill: PAL.robe, lw: 7 });    // diz üstü bornoz
  }
  push(); rotate(P.lean ?? 0);
  const shB = [-82, -392], shF = [74, -388];
  const armB = P.armL || { h: [20, 196], bend: -24 }, armF = P.armR || { h: [-40, 196], bend: 24 };
  const drawArm = (sh, arm, holding) => {
    const hp = [sh[0] + arm.h[0], sh[1] + arm.h[1]];
    shape(noodle(sh, hp, arm.bend ?? 0, 46, 38), { fill: PAL.robe, lw: 7 });
    const ang = Math.atan2(hp[1] - sh[1], hp[0] - sh[0]);
    shape(ell(hp[0] - Math.cos(ang) * 4, hp[1] - Math.sin(ang) * 4, 22, 22, 20), { fill: PAL.robeS, lw: 6 });
    if (holding === 'remote') { remote(hp[0] + 6, hp[1] - 34, (arm.ra || 0) - (P.lean ?? 0), .62, { press: P.press || 0, cover: P.cover ?? true }); hand(hp[0], hp[1], ang, 21, PAL.skinH, { fist: true }); return; }
    hand(hp[0], hp[1], ang, 21, PAL.skinH, { fist: !!arm.fist });
  };
  drawArm(shB, armB, P.holdL);
  // bornoz gövde (armut)
  shape(spline([[-40, -420], [-96, -396], [-128, -290], [-138, -186], [0, -168], [136, -180], [124, -280], [96, -390], [40, -420]]), {
    fill: PAL.robe, lw: 7, shade: () => {
      fillOnly(spline([[-150, -430], [-60, -400], [-80, -280], [-70, -160], [-160, -160]]), PAL.robeS, { boil: .4 });
      fillOnly([[-26, -420], [44, -420], [20, -300], [6, -300]], PAL.pj, { boil: .4 });
    }
  });
  shape(spline([[-30, -420], [-50, -380], [-10, -300], [4, -300], [-14, -380]]), { fill: PAL.lapel, lw: 5 });   // yaka şeridi
  shape(spline([[48, -420], [64, -380], [28, -300], [18, -300], [36, -380]]), { fill: PAL.lapel, lw: 5 });
  shape(spline([[-130, -262], [0, -252], [128, -266], [126, -238], [0, -226], [-132, -236]]), { fill: PAL.robeS, lw: 6 });   // kuşak
  shape(ell(60, -244, 16, 12, 16), { fill: PAL.robeS, lw: 5 });
  shape(noodle([56, -240], [44, -186], 6, 16, 12), { fill: PAL.robeS, lw: 5 });
  // boyun + baş
  shape(noodle([16, -410], [24, -450], 4, 40, 40), { fill: PAL.skinH, lw: 6 });
  push(); translate(26, -530); rotate(P.headTilt ?? .06);
  headH(P);
  pop();
  drawArm(shF, armF, P.holdR);
  pop();
  if (P.sweat != null) sweat(140, -600 + (P.sweat % 1) * 30, 1.1);
  pop();
}
function headH(P) {
  shape(ell(-80, 10, 18, 26, 18), { fill: PAL.skinH, lw: 6, shade: () => fillOnly(ell(-76, 12, 7, 13, 12), PAL.skinHs, { boil: .3 }) });
  const HD = spline([[-20, -96], [50, -96], [92, -50], [98, 20], [84, 76], [40, 104], [-14, 104], [-62, 80], [-90, 30], [-90, -40], [-64, -86]]);
  shape(HD, { fill: PAL.skinH, lw: 7, shade: () => { fillOnly(spline([[-100, -20], [-70, -100], [-110, -110]]), PAL.skinHs, { boil: .3 }); fillOnly(ell(-60, 40, 26, 40, 16), PAL.skinHs, { boil: .3 }); } });
  // gözler (ağır kapaklı)
  const lid = P.blink ? 1 : clamp(P.lid ?? .55, 0, 1), look = P.look || [0, 0];
  eye(4, -18, 30, 32, { lid: P.closed ? 0 : lid, look, closed: P.closed, pupil: 4.5, skin: PAL.skinH });
  eye(54, -20, 24, 28, { lid: P.closed ? 0 : lid, look, closed: P.closed, pupil: 4, skin: PAL.skinH });
  for (const [ex, rx] of [[4, 24], [54, 18]]) stroke(arc(ex, 18, rx, 8, Math.PI * .15, Math.PI * .85, 10), 4);
  // kaşlar (gür, gri)
  const br = P.brow ?? 0;
  for (const [bx, bw] of [[4, 34], [56, 26]]) shape(spline([[bx - bw, -56 - br * 8], [bx, -66 - br * 12], [bx + bw, -58 - br * 6], [bx + bw, -48 - br * 6], [bx, -54 - br * 12], [bx - bw, -46 - br * 8]]), { fill: PAL.stache, lw: 5 });
  // burun (patates)
  shape(spline([[30, -14], [44, 18], [72, 34], [66, 54], [36, 54], [24, 36]]), { fill: PAL.skinH, lw: 6, shade: () => fillOnly(ell(60, 48, 14, 8, 12), PAL.skinHs, { boil: .3 }) });
  // ağız (bıyığın altında)
  const m = P.mouth || {};
  mouth(40, 80, 56, { o: m.o || 0, w: m.w ?? 1, sm: m.sm ?? -.3, skew: m.skew || 0, lw: 6 });
  // gür bıyık
  shape(spline([[-16, 64], [10, 52], [40, 58], [70, 52], [100, 66], [90, 80], [64, 72], [40, 78], [14, 72], [-8, 80]]), { fill: PAL.stache, lw: 6, shade: () => fillOnly(rect(40, 66, 70, 20), PAL.stacheS, { boil: .3 }) });
  // kevgir miğfer + anten
  const cr = [...arc(6, -64, 104, 96, Math.PI * 1.0, Math.PI * 2.0, 30), [110, -50], [-98, -50]];
  shape(cr, { fill: PAL.col, lw: 7, shade: () => { fillOnly(ell(50, -120, 60, 50, 24), PAL.colS, { boil: .3 }); for (let r = 0; r < 3; r++) for (let c = 0; c < 6 - r; c++) dot(-56 + c * 24 + r * 12, -82 - r * 30, 5, '#4a4f58'); } });
  shape(rr(-110, -66, 226, 22, 10), { fill: PAL.colS, lw: 6 });
  shape(noodle([108, -60], [140, -40], 0, 14, 10), { fill: PAL.colS, lw: 5 });   // sap
  stroke(spline([[10, -158], [24, -196], [0, -220], [18, -250]], false), 5);
  dot(18, -252, 10, '#e8392b');
}

// —— TUNCAY ——
// P: {x,y,s,face,t,sit(0 ayakta..1 oturur),nerv,look,brow,mouth,blink,armR,armL,legL,legR,lean,sweat,eyeS,pupil,mouthS,pal(zap renk takası)}
export function tuncay(P) {
  const f = P.face ?? 1, ner = P.nerv ?? 0, sit = P.sit ?? 1, C = { ...PAL, ...(P.pal || {}) };
  const jit = ner ? (hash(Math.floor((P.t || 0) * 12) * 3.3) - .5) * 6 * ner : 0;
  const ph = lerp(150, 228, sit);
  push(); translate(P.x + jit, P.y + (P.bob || 0)); scale((P.s ?? 1) * f, (P.s ?? 1) * (P.sq ?? 1));
  const legL = P.legL || [0, 0], legR = P.legR || [0, 0];
  for (const [sx, lg] of [[-1, legL], [1, legR]]) {
    const hip = [sx * 34, -ph + 10], ft = [sx * lerp(34, 46, sit) + lg[0], lerp(-16, -70, sit) + lg[1]];
    shape(noodle(hip, ft, sx * -6 * sit, lerp(40, 46, sit), 36), { fill: C.suit, lw: 7, shade: () => fillOnly(rect(sx > 0 ? 14 : -26, -200, 12, 220), C.stripe, { boil: .3 }) });
    shape(spline([[ft[0] - 30, ft[1] + 22], [ft[0] - 26, ft[1] - 6], [ft[0] + 12, ft[1] - 8], [ft[0] + 44, ft[1] + 8], [ft[0] + 40, ft[1] + 22]]), { fill: C.shoe, lw: 6, shade: () => fillOnly(rect(ft[0] - 40, ft[1] + 12, 100, 14), '#e8392b', { boil: .3 }) });
  }
  push(); translate(0, -ph); rotate(P.lean ?? 0);
  const shB = [-70, -150], shF = [70, -150];
  const armB = P.armL || { h: [10, 120], bend: -16 }, armF = P.armR || { h: [-10, 120], bend: 16 };
  const drawArm = (sh, arm) => {
    const hp = [sh[0] + arm.h[0], sh[1] + arm.h[1]];
    shape(noodle(sh, hp, arm.bend ?? 0, 32, 26), { fill: C.suit, lw: 6, shade: () => fillOnly(rect(-300, -300, 600, 600), C.suit, { boil: 0 }) });
    if (arm.hold === 'remote') { remote(hp[0], hp[1] - 30, arm.ra || 0, .62, {}); hand(hp[0], hp[1], Math.atan2(hp[1] - sh[1], hp[0] - sh[0]), 17, C.skinT, { fist: true }); return; }
    hand(hp[0], hp[1], Math.atan2(hp[1] - sh[1], hp[0] - sh[0]), 17, C.skinT, { fist: arm.fist });
  };
  drawArm(shB, armB);
  // gövde (yuvarlak eşofman)
  shape(ell(0, -88, 92, 104, 48), {
    fill: C.suit, lw: 7, shade: () => {
      fillOnly(ell(54, -70, 60, 100, 30), C.suitS, { boil: .4 });
      fillOnly(rect(-6, -200, 12, 200), C.stripe, { boil: .3 });
      fillOnly(rect(-90, -40, 180, 14), C.stripe, { boil: .3 });
    }
  });
  stroke([[0, -190], [0, -10]], 4);   // fermuar
  // cepten sarkan pil şeridi
  shape(rr(-74, -96, 40, 34, 6), { fill: C.suitS, lw: 5 });
  for (let k = 0; k < 3; k++) shape(rr(-70 + k * 12, -112 + k * 2, 10, 26, 3), { fill: '#e9c43a', lw: 3 });
  // baş
  push(); translate(4, -262); rotate(P.headTilt ?? 0);
  headT(P, ner, C);
  pop();
  drawArm(shF, armF);
  pop();
  if (P.sweat != null) { const u = P.sweat % 1; sweat(-96, -ph - 300 + u * 40, 1); sweat(100, -ph - 280 + ((u + .5) % 1) * 40, .8); }
  pop();
}
function headT(P, ner, C) {
  // saç (arka kabarık bulut)
  const hb = [];
  for (let i = 0; i < 14; i++) { const a = Math.PI * .95 + i / 13 * Math.PI * 1.1, r = 118 + (i % 2) * 18; hb.push([Math.cos(a) * r, -36 + Math.sin(a) * r * .9]); }
  hb.push([110, 10], [-110, 10]);
  shape(spline(hb), { fill: C.hair, lw: 7, shade: () => fillOnly(ell(60, -90, 60, 60, 20), C.hairS, { boil: .3 }) });
  for (const sx of [-1, 1]) shape(ell(sx * 84, 10, 15, 22, 16), { fill: C.skinT, lw: 6 });
  shape(ell(0, 6, 84, 82, 50), { fill: C.skinT, lw: 7, shade: () => fillOnly(ell(52, 36, 50, 60, 30), C.skinTs, { boil: .3 }) });
  // ön perçem bukleleri
  for (let i = 0; i < 5; i++) shape(ell(-56 + i * 28, -64 + (i % 2) * 8, 22, 18, 14), { fill: C.hair, lw: 6 });
  // kaşlar (endişeli: iç uçlar yukarı)
  const br = P.brow ?? 1;
  stroke([[-62, -26 + br * 2], [-20, -36 - br * 8]], 7); stroke([[70, -28 + br * 2], [30, -38 - br * 8]], 7);
  const look = P.look || [0, 0], shake = ner ? (hash(Math.floor((P.t || 0) * 24) * 1.7) - .5) * 3 * ner : 0, es = P.eyeS ?? 1;
  eye(-24, 8, 30 * es, 32 * es, { lid: P.blink ? 1 : (P.lid ?? 0), look, pupil: P.pupil ?? 4, skin: C.skinT, jitter: shake, lw: 6 });
  eye(36, 6, 26 * es, 30 * es, { lid: P.blink ? 1 : (P.lid ?? 0), look, pupil: P.pupil ?? 4, skin: C.skinT, jitter: shake, lw: 6 });
  shape(ell(10, 44, 12, 9, 12), { fill: C.skinTs, lw: 5 });
  const m = P.mouth || {}, ms = P.mouthS ?? 1;
  mouth(10, 70 + (ms - 1) * 10, 40 * ms, { o: m.o || 0, w: m.w ?? 1, sm: m.sm ?? -.5, skew: m.skew || 0, lw: 5 });
}

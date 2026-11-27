// story.js — tek zaman çizelgesi: görüntü, altyazı, efekt ve müzik buradan okunur
// Karakterler 12 fps (q) adımlanır; kamera, portal ve efektler her karede akıcı
export const DUR = 60.4;
export const ANIM_FPS = 12;
export const q = t => Math.floor(t * ANIM_FPS + 1e-6) / ANIM_FPS;
export const BEAT = .5;   // 120 BPM

// Replik başlangıçları (metin ve konuşmacı lines.json'dan)
export const VO = {
  L01: .45, L02: 5.15, L03: 7.1, L04: 10.1,
  L05: 16.2, L06: 19.7,
  L07: 23.1, L08: 26.2, L09: 27.6, L10: 28.9,
  L11: 31.0, L12: 33.5, L13: 37.6,
  L14: 42.8, L15: 44.3, L16: 49.2, L17: 51.9,
};

// Planlar [başlangıç, bitiş, ad, evren]
export const SHOTS = [
  [0, 4.9, 'open', 'home'], [4.9, 6.9, 'hCU1', 'home'], [6.9, 9.9, 'two', 'home'], [9.9, 15.3, 'launch', 'home'], [15.3, 15.6, 'rush', 'home'],
  [15.6, 19.4, 'tWide', 'temple'], [19.4, 22.4, 'hCU2', 'temple'],
  [22.4, 26.0, 'zap', 'zap'], [26.0, 27.3, 'zapH', 'zap'],
  [27.3, 28.6, 'm1', 'peng'], [28.6, 29.9, 'm2', 'cat'],
  [29.9, 36.9, 'bej', 'beige'], [36.9, 39.6, 'insert', 'beige'], [39.6, 42.6, 'dead', 'beige'],
  [42.6, 44.0, 'hCU3', 'beige'], [44.0, 48.6, 'tCU', 'beige'], [48.6, 51.0, 'hCU4', 'beige'],
  [51.0, 55.1, 'final', 'beige'], [55.1, 55.4, 'rush2', 'beige'],
  [55.4, DUR, 'end', 'end'],
];
export const shotAt = t => SHOTS.find(s => t >= s[0] && t < s[1]) || SHOTS[SHOTS.length - 1];

// Girdap silmeleri [tam kapanma anı, yarı genişlik]
export const WIPES = [[15.6, .2], [22.4, .2], [27.3, .16], [28.6, .12], [29.9, .16], [55.4, .22]];

// Evren etiketi [başla, bitir, kod, açıklama, zemin, yazı, pass]
export const TAGS = [
  [.9, 4.8, 'EVREN #000', 'SALON · CUMA AKŞAMI', '#5d7f6c', '#fff'],
  [15.9, 19.35, 'EVREN #417', 'KUMANDA TAPINAĞI', '#3a2bb8', '#ffd54a'],
  [22.6, 27.25, 'EVREN #52B', 'KUMANDA SENİ ZAPLAR', '#ff6f61', '#fff'],
  [27.4, 28.55, 'EVREN #9', 'HERKES PENGUEN', '#c8102e', '#fff', true],
  [28.7, 29.85, 'EVREN #X', 'BULUTLAR KEDİ', '#111', '#f2c230', true],
  [30.3, 36.85, 'EVREN #001', 'TAMAMEN NORMAL', '#a08566', '#fff'],
];

// Önemli anlar
export const T = {
  run: [.2, .9], hop: 1.0, shake: [1.0, 4.4],
  armUp: 13.95, press: 14.35, ignite: 14.45, tHop: [14.5, 14.85], lift: [14.6, 15.0], fly: [14.95, 15.3],
  tArrive: 15.6, bow: [16.0, 19.4], pressT: 21.95, tLeave: [21.95, 22.4],
  zaps: [22.95, 23.95, 24.95], pressZ: 26.95,
  pressM1: 28.35, pressM2: 29.65,
  land: 30.0, shift: 36.3, reach: [36.95, 37.35], pull: [37.35, 37.9], hold: 38.0,
  give: [51.15, 51.6], aim: [53.95, 54.05], click: 54.05, tvOpen: 54.1, ign2: 54.5, lift2: [54.6, 54.9], fly2: [54.85, 55.1],
  end: 55.4,
};

// Müzik ipuçları (music/score.py): t0 = ilk vuruş
export const CUES = [
  { name: 'theme', t0: 0.0, t1: 14.45 },
  { name: 'riser', t0: 13.45, t1: 15.6 },
  { name: 'temple', t0: 15.6, t1: 22.4 },
  { name: 'surf', t0: 22.4, t1: 27.3 },
  { name: 'stingers', t0: 27.3, t1: 29.9, hits: [27.3, 28.6] },
  { name: 'finale', t0: 54.05, t1: DUR, hit: 55.4 },
];

export const CREDITS = [
  'Seslendirme: ElevenLabs (Seyfullah Kartal, Mark) · Müzik ve efektler kodla sentezlendi',
  'Yazı tipleri: Baloo 2, Bungee, VT323 — Google Fonts, SIL OFL 1.1',
];

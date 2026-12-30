/*! holofoil v0.1.1 | MIT License | https://akshittiwari.cv */
// Building blocks for finishes: palettes, gradients, light and layers.
// A finish is up to four stacked layers. Each layer is a set of background images
// that are blended together, filtered, and then blended onto the card underneath.

const h = (hue, s = 100, l = 70) => `hsl(${hue},${s}%,${l}%)`;

export const PAL = {
  spectrum: [h(2, 100, 73), h(53, 100, 69), h(93, 100, 69), h(176, 100, 76), h(228, 100, 74), h(283, 100, 73)],
  vivid: [h(0, 100, 60), h(40, 100, 55), h(60, 100, 55), h(130, 100, 50), h(195, 100, 55), h(250, 100, 65), h(300, 100, 60)],
  pastel: [h(350, 100, 86), h(40, 100, 84), h(95, 80, 84), h(170, 80, 82), h(220, 100, 86), h(280, 100, 87)],
  neon: [h(320, 100, 55), h(190, 100, 50), h(80, 100, 55), h(280, 100, 60), h(30, 100, 55)],
  sunset: [h(350, 100, 65), h(20, 100, 62), h(45, 100, 62), h(320, 90, 62), h(280, 80, 60)],
  ocean: [h(170, 100, 60), h(190, 100, 55), h(210, 100, 60), h(235, 100, 68), h(160, 90, 65)],
  aurora: [h(150, 100, 60), h(175, 100, 55), h(200, 100, 60), h(275, 90, 68), h(310, 90, 68)],
  ember: [h(0, 100, 55), h(18, 100, 55), h(38, 100, 58), h(52, 100, 62), h(10, 100, 45)],
  violet: [h(250, 100, 68), h(275, 100, 68), h(300, 100, 70), h(325, 100, 70), h(230, 100, 70)],
  mint: [h(140, 80, 72), h(160, 90, 68), h(180, 90, 66), h(120, 70, 75), h(195, 90, 72)],
  candy: [h(330, 100, 75), h(190, 100, 72), h(50, 100, 75), h(280, 100, 78), h(150, 90, 72)],
  toxic: [h(75, 100, 55), h(110, 100, 50), h(150, 100, 50), h(60, 100, 55), h(180, 100, 45)],
  ice: [h(190, 100, 85), h(205, 100, 80), h(220, 100, 85), h(180, 80, 90), h(240, 100, 88)],
  rose: [h(340, 90, 78), h(355, 90, 80), h(15, 90, 80), h(320, 80, 80), h(30, 90, 84)],
  peacock: [h(165, 100, 45), h(190, 100, 45), h(215, 100, 50), h(265, 80, 55), h(140, 90, 45)],
  beetle: [h(130, 100, 40), h(160, 100, 40), h(280, 90, 50), h(310, 90, 50), h(45, 100, 50)],
  oil: [h(300, 90, 45), h(250, 90, 50), h(190, 100, 45), h(130, 90, 45), h(50, 100, 50), h(15, 100, 50)],
  opal: [h(180, 80, 80), h(300, 70, 84), h(45, 90, 82), h(210, 90, 82), h(130, 60, 82), h(340, 80, 84)],
  pearl: [h(40, 60, 92), h(330, 60, 90), h(200, 60, 90), h(150, 40, 90), h(270, 50, 91)],
  bismuth: [h(50, 100, 60), h(320, 90, 60), h(200, 100, 55), h(150, 90, 50), h(270, 90, 62)],
  titanium: [h(45, 90, 58), h(300, 70, 50), h(240, 80, 55), h(195, 90, 55), h(165, 70, 55)],
  dusk: [h(260, 70, 45), h(290, 70, 50), h(330, 80, 58), h(20, 90, 62), h(230, 70, 45)],
  lagoon: [h(160, 100, 55), h(175, 100, 60), h(45, 100, 70), h(190, 100, 55)],
  berry: [h(330, 90, 55), h(350, 90, 55), h(280, 80, 55), h(310, 90, 60)],
  citrus: [h(50, 100, 60), h(75, 100, 55), h(30, 100, 58), h(100, 90, 55)],
  cyber: [h(180, 100, 50), h(300, 100, 55), h(60, 100, 55), h(180, 100, 50)],
  vapor: [h(310, 100, 72), h(265, 100, 74), h(190, 100, 70), h(330, 100, 76)],
  mono: ['#fff', '#8d8d8d', '#fff', '#5c5c5c', '#e6e6e6', '#9a9a9a'],
  steel: ['#f4f7fa', '#8f9aa6', '#dfe6ec', '#56606b', '#c4ced8', '#7d8894'],
  gold: ['#fff3b0', '#d9a520', '#fff8d6', '#a8750f', '#ffe27a', '#c9920f'],
  rosegold: ['#ffe1d6', '#d98c7a', '#fff0ea', '#b3675a', '#f7c1b2', '#c97f6e'],
  copper: ['#ffd2b0', '#c96a2b', '#ffe6d2', '#8f4416', '#f2a070', '#b3581f'],
  bronze: ['#f0d6a8', '#a8742f', '#fbe9c8', '#70481a', '#d9aa63', '#8f5f24'],
  brass: ['#f7eba6', '#b99a2b', '#fdf6cf', '#7d6412', '#e6cf63', '#a3861d'],
  platinum: ['#ffffff', '#b4bcc6', '#f2f6fa', '#8a939e', '#dde4ea', '#a3acb6'],
  gunmetal: ['#aeb7c2', '#3c434c', '#cfd6de', '#22272e', '#8a94a0', '#4c545e'],
  champagne: ['#fff4dd', '#d9be8f', '#fffaf0', '#b3966a', '#f2dfba', '#c9aa7a'],
  ruby: ['#ffb0b8', '#c2132b', '#ffd9de', '#7d0a19', '#f25c6e', '#a80f24'],
  emerald: ['#b0ffd9', '#0f9e5e', '#dcfff0', '#0a5e39', '#4be3a0', '#0d8550'],
  sapphire: ['#b0cdff', '#1746c2', '#dce8ff', '#0b2470', '#5c8cf2', '#123aa8'],
  amethyst: ['#e0b8ff', '#7a24c9', '#f1dfff', '#4a1280', '#b06cf2', '#681fae'],
  jade: ['#c9f2e0', '#3c9e7a', '#e6fbf1', '#1f6e52', '#7dd1ae', '#2f8a69'],
  onyx: ['#8b8f98', '#16181c', '#b9bec7', '#000', '#5c6068', '#22252a'],
  cobalt: ['#9cc4ff', '#0f52ba', '#cfe2ff', '#082e6e', '#4d8df0', '#0c449c'],
  blush: ['#ffd1e3', '#f277a8', '#ffe8f1', '#c2457a', '#ffa3c6', '#de5c94'],
  teal: ['#b0f5f0', '#0f9e9a', '#dafcfa', '#0a5e5c', '#4be0da', '#0d8581'],
  lilac: ['#e6dbff', '#9a7de0', '#f4eeff', '#6a4fb0', '#c3adf5', '#876ad1'],
};

export const pal = (p) => (Array.isArray(p) ? p : PAL[p]);

/** Repeating colour bars, the base of most holographic finishes. */
export const bars = (deg, p, space = '5%') => {
  const c = pal(p);
  const stops = c.map((col, i) => `${col} calc(${space}*${i + 1})`);
  stops.push(`${c[0]} calc(${space}*${c.length + 1})`);
  return `repeating-linear-gradient(${deg}deg,${stops.join(',')})`;
};
/** One smooth pass through a palette. */
export const band = (deg, p) => `linear-gradient(${deg}deg,${pal(p).join(',')})`;
export const conic = (p, from = 0, at = '50% 50%') => {
  const c = pal(p);
  return `conic-gradient(from ${from}deg at ${at},${c.join(',')},${c[0]})`;
};
export const rconic = (p, step = '60deg', from = 0, at = '50% 50%') => {
  const c = pal(p);
  const n = c.length;
  return `repeating-conic-gradient(from ${from}deg at ${at},${c.map((col, i) => `${col} calc(${step}*${i}/${n})`).join(',')},${c[0]} ${step})`;
};
export const rings = (p, space = '8%', at = '50% 50%') => {
  const c = pal(p);
  const stops = c.map((col, i) => `${col} calc(${space}*${i})`);
  stops.push(`${c[0]} calc(${space}*${c.length})`);
  return `repeating-radial-gradient(circle at ${at},${stops.join(',')})`;
};
/** Hard two-tone stripes. */
export const stripes = (deg, a, b, wa = '2px', wb = '4px') => `repeating-linear-gradient(${deg}deg,${a} 0 ${wa},${b} ${wa} calc(${wa} + ${wb}))`;
/** Soft bright lines on a dark ground: the diffraction look. */
export const scan = (deg, gap = 12, dark = '#0e152e') =>
  `repeating-linear-gradient(${deg}deg,${dark} 0%,hsl(180,10%,60%) ${gap * 0.32}%,hsl(180,29%,66%) ${gap * 0.375}%,hsl(180,10%,60%) ${gap * 0.43}%,${dark} ${gap * 0.83}%,${dark} ${gap}%)`;
/** A band of metal: light, dark, light, as a sheet of foil bends. */
export const metal = (deg, p) => {
  const c = pal(p);
  return `linear-gradient(${deg}deg,${c[1]} 0%,${c[0]} 12%,${c[3]} 26%,${c[4]} 38%,${c[2]} 50%,${c[5]} 62%,${c[3]} 74%,${c[0]} 88%,${c[1]} 100%)`;
};

// Where things sit. The runtime writes --hf-px and --hf-py (each from -1 to 1).
export const at = 'var(--x) var(--y)';
export const mv = (kx, ky = kx) => `calc(50% + var(--hf-px)*${kx}%) calc(50% + var(--hf-py)*${ky}%)`;
export const mvx = (kx, y = '50%') => `calc(50% + var(--hf-px)*${kx}%) ${y}`;
export const mvy = (ky, x = '50%') => `${x} calc(50% + var(--hf-py)*${ky}%)`;
/** Use a built-in texture tile. */
export const tx = (name) => `var(--hf-t-${name})`;

/** Light that falls off from the pointer. Multiply it into a layer to make the foil catch the light. */
export const spot = (a = 0.9, b = 0.35, reach = 110) => `radial-gradient(farthest-corner circle at ${at},rgba(255,255,255,${a}) 0%,rgba(140,140,140,${(a + b) / 2}) 35%,rgba(0,0,0,${1 - b}) ${reach}%)`;
export const shade = (a = 0.1, b = 0.3) => `radial-gradient(farthest-corner circle at ${at},rgba(0,0,0,${a}) 12%,rgba(0,0,0,${(a + b) / 2}) 20%,rgba(0,0,0,${b}) 120%)`;

/**
 * One layer. images is a list of [image, size, position, blend] from top to bottom.
 * blend is how that image mixes with the images below it inside the layer.
 */
export const layer = (images, o = {}) => ({ images: images.filter(Boolean), blend: 'color-dodge', filter: '', o: 1, hue: true, ...o });

// Ready-made glare layers.
export const GLARE = {
  soft: (o = 0.8) => layer([[`radial-gradient(farthest-corner circle at ${at},hsla(0,0%,100%,.8) 10%,hsla(0,0%,100%,.65) 20%,hsla(0,0%,0%,.5) 90%)`]], { blend: 'overlay', o, glare: 1, hue: false, filter: 'brightness(.9) contrast(1.4)' }),
  spot: (o = 0.7) => layer([[`radial-gradient(circle at ${at},hsla(0,0%,100%,.95) 0%,hsla(0,0%,100%,.35) 18%,hsla(0,0%,100%,0) 46%)`]], { blend: 'soft-light', o, glare: 1, hue: false }),
  hard: (o = 0.6) => layer([[`radial-gradient(circle at ${at},#fff 0%,rgba(255,255,255,.5) 9%,rgba(255,255,255,0) 30%)`]], { blend: 'screen', o, glare: 1, hue: false }),
  streak: (o = 0.7, deg = 115) => layer([[`linear-gradient(${deg}deg,rgba(255,255,255,0) 38%,rgba(255,255,255,.75) 49%,rgba(255,255,255,.2) 53%,rgba(255,255,255,0) 62%)`, '300% 300%', mv(-70, -70)]], { blend: 'overlay', o, glare: 1, hue: false }),
  wide: (o = 0.6) => layer([[`radial-gradient(farthest-side ellipse at ${at},rgba(255,255,255,.7) 0%,rgba(255,255,255,.18) 45%,rgba(0,0,0,.35) 110%)`]], { blend: 'hard-light', o, glare: 1, hue: false }),
  gloss: (o = 0.8) => layer([
    [`radial-gradient(circle at ${at},rgba(255,255,255,.9) 0%,rgba(255,255,255,0) 28%)`],
    ['linear-gradient(168deg,rgba(255,255,255,.55) 0%,rgba(255,255,255,.12) 34%,rgba(255,255,255,0) 34.4%,rgba(255,255,255,0) 100%)'],
  ], { blend: 'screen', o, glare: 1, hue: false }),
  edge: (o = 0.7) => layer([[`radial-gradient(farthest-corner circle at ${at},rgba(255,255,255,0) 30%,rgba(255,255,255,.55) 78%,rgba(255,255,255,.9) 100%)`]], { blend: 'soft-light', o, glare: 1, hue: false }),
  none: () => null,
};
export const glare = (kind = 'soft', o) => (GLARE[kind] ? GLARE[kind](o) : null);

export { h };

// Small line patterns drawn with gradients: white marks on black, ready to be multiplied into a colour.
export const dots = (r = 30, a = '#fff', b = '#000') => `radial-gradient(circle at 50% 50%,${a} 0 ${r}%,${b} ${r + 6}%)`;
export const rays = (n = 4, w = 1, c = '50% 50%', a = '#fff', b = '#000') => `repeating-conic-gradient(from 0deg at ${c},${a} 0 ${w}deg,${b} ${w + 0.3}deg ${n}deg)`;
export const ringLines = (gap = 6, w = 1, c = '50% 50%', a = '#fff', b = '#000') => `repeating-radial-gradient(circle at ${c},${a} 0 ${w}px,${b} ${w + 0.6}px ${gap}px)`;
export const lines = (deg, gap = 5, w = 1, a = '#fff', b = '#000') => `repeating-linear-gradient(${deg}deg,${a} 0 ${w}px,${b} ${w + 0.6}px ${gap}px)`;
export const flat = (c) => `linear-gradient(${c},${c})`;
export { textureNames } from './textures.js';

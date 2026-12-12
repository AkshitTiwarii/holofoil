// Every texture in Holofoil is drawn here, in code, as a small seamless SVG tile.
// Nothing is downloaded and no image file ships with the package.

const rng = (seed) => {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};
const r1 = (v) => Math.round(v * 10) / 10;
const grey = (v) => {
  const n = Math.max(0, Math.min(255, Math.round(v * 255))).toString(16).padStart(2, '0');
  return '#' + n + n + n;
};
const svg = (w, h, body) => `<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}' viewBox='0 0 ${w} ${h}'>${body}</svg>`;
const uri = (s) => `url("data:image/svg+xml,${s.replace(/%/g, '%25').replace(/#/g, '%23').replace(/</g, '%3C').replace(/>/g, '%3E').replace(/"/g, "'")}")`;
const full = (filter) => `<rect width='100%' height='100%' filter='url(#f)'/>`;
const flt = (inner) => `<filter id='f' x='0' y='0' width='100%' height='100%' color-interpolation-filters='sRGB'>${inner}</filter>${full()}`;
const turb = (type, freq, oct, seed) => `<feTurbulence type='${type}' baseFrequency='${freq}' numOctaves='${oct}' seed='${seed}' stitchTiles='stitch'/>`;
// Grey value = c * red + b, opaque.
const mono = (c, b) => `<feColorMatrix values='${c} 0 0 0 ${b} ${c} 0 0 0 ${b} ${c} 0 0 0 ${b} 0 0 0 0 1'/>`;
// White, with alpha = c * red + b.
const alpha = (c, b) => `<feColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 ${c} 0 0 0 ${b}'/>`;
const rgb = (c, b) => `<feColorMatrix values='${c} 0 0 0 ${b} 0 ${c} 0 0 ${b} 0 0 ${c} 0 ${b} 0 0 0 0 1'/>`;
const table = (vals) => `<feComponentTransfer><feFuncR type='discrete' tableValues='${vals}'/><feFuncG type='discrete' tableValues='${vals}'/><feFuncB type='discrete' tableValues='${vals}'/></feComponentTransfer>`;

const ramp = (vals) => `<feComponentTransfer><feFuncR type='table' tableValues='${vals}'/><feFuncG type='table' tableValues='${vals}'/><feFuncB type='table' tableValues='${vals}'/></feComponentTransfer>`;

const SHAPES = {
  spark: 'M0-1Q.12-.12 1 0 .12.12 0 1-.12.12-1 0-.12-.12 0-1Z',
  star: 'M0-1 .23-.32.95-.31.38.12.59.81 0 .4-.59.81-.38.12-.95-.31-.23-.32Z',
  heart: 'M0 .9C-1.5-.1-.7-1.2 0-.4.7-1.2 1.5-.1 0 .9Z',
  bolt: 'M.25-1-.6.15h.45L-.25 1 .6-.25H.15Z',
  diamond: 'M0-1 .62 0 0 1-.62 0Z',
  moon: 'M.45-.89A1 1 0 1 0 .45.89.78.78 0 1 1 .45-.89Z',
  plus: 'M-.18-1h.36v.82H1v.36H.18V1h-.36V.18H-1v-.36h.82Z',
  leaf: 'M0-1Q1.1 0 0 1-1.1 0 0-1Z',
  hex: 'M0-1 .87-.5V.5L0 1-.87.5V-.5Z',
  tri: 'M0-1 .87.5H-.87Z',
  spade: 'M0-1C.9-.1 1.2.3.6.7.3.85.1.6 0 .45L.25 1H-.25L0 .45C-.1.6-.3.85-.6.7-1.2.3-.9-.1 0-1Z',
  club: 'M0-.95A.42.42 0 0 1 .3-.2.42.42 0 1 1 .1.5L.25 1H-.25L-.1.5A.42.42 0 1 1-.3-.2.42.42 0 0 1 0-.95Z',
  drop: 'M0-1C.7 0 .7.3.7.4A.7.7 0 0 1-.7.4C-.7.3-.7 0 0-1Z',
  dot: 'M0-1A1 1 0 0 1 0 1 1 1 0 0 1 0-1Z',
  square: 'M-.8-.8H.8V.8H-.8Z',
  check: 'M-.9 0-.6-.3-.25.1.6-.85.9-.55-.25.75Z',
  x: 'M-.9-.6-.6-.9 0-.3.6-.9.9-.6.3 0 .9.6.6.9 0 .3-.6.9-.9.6-.3 0Z',
  flake: 'M0-1V1M-.87-.5.87.5M-.87.5.87-.5M0-.55-.2-.8M0-.55.2-.8M0 .55-.2.8M0 .55.2.8',
  ring: 'M0-1A1 1 0 0 1 0 1 1 1 0 0 1 0-1ZM0-.7A.7.7 0 0 0 0 .7.7.7 0 0 0 0-.7Z',
  note: 'M-.3-.9.7-1V.45A.4.3 0 1 1 .5.2V-.55L-.1-.47V.7A.4.3 0 1 1-.3.45Z',
  crown: 'M-1-.5-.5 0 0-.8.5 0 1-.5.8.7H-.8Z',
  paw: 'M0 0A.5.45 0 0 1 .5.5.4.35 0 0 1 0 .8-.4.35 0 0 1-.5.5.5.45 0 0 1 0 0ZM-.55-.35A.2.25 0 1 1-.56-.35ZM-.2-.7A.2.25 0 1 1-.21-.7ZM.2-.7A.2.25 0 1 1 .19-.7ZM.55-.35A.2.25 0 1 1 .54-.35Z',
};

// Shapes scattered over a tile. Nothing crosses an edge, so the tile repeats cleanly.
const scatter = (shape, o = {}) => {
  const { n = 26, min = 4, max = 12, size = 220, seed = 7, spin = 1, lo = 0.35, hi = 1, stroke = 0, mix } = o;
  const R = rng(seed);
  let out = '';
  for (let i = 0; i < n; i++) {
    const s = min + (max - min) * R() ** 2;
    const x = s + R() * (size - 2 * s);
    const y = s + R() * (size - 2 * s);
    const rot = spin ? Math.round(R() * 360 * spin) : 0;
    const d = SHAPES[mix ? mix[Math.floor(R() * mix.length)] : shape];
    const v = grey(lo + (hi - lo) * R());
    const paint = stroke ? `fill='none' stroke='${v}' stroke-width='${r1(stroke / s)}'` : `fill='${v}' fill-rule='evenodd'`;
    out += `<path transform='translate(${r1(x)} ${r1(y)}) rotate(${rot}) scale(${r1(s)})' d='${d}' ${paint}/>`;
  }
  return svg(size, size, out);
};

// A jittered grid of triangles in random greys: cracked ice, shards, facets.
const shards = (o = {}) => {
  const { n = 6, jit = 0.42, size = 240, seed = 3, lo = 0.05, hi = 1, quad = 0, line = 0 } = o;
  const R = rng(seed);
  const c = size / n;
  const P = [];
  for (let i = 0; i <= n; i++) {
    P[i] = [];
    for (let j = 0; j <= n; j++) P[i][j] = [(i + (R() - 0.5) * 2 * jit) * c, (j + (R() - 0.5) * 2 * jit) * c];
  }
  for (let j = 0; j <= n; j++) P[n][j] = [P[0][j][0] + size, P[0][j][1]];
  for (let i = 0; i <= n; i++) P[i][n] = [P[i][0][0], P[i][0][1] + size];
  const pt = (p) => `${Math.round(p[0])},${Math.round(p[1])}`;
  let out = `<rect width='100%' height='100%' fill='${grey((lo + hi) / 2)}'/>`;
  const poly = (pts) => {
    const v = grey(lo + (hi - lo) * R());
    out += line ? `<polygon points='${pts.map(pt).join(' ')}' fill='none' stroke='#fff' stroke-width='${line}'/>` : `<polygon points='${pts.map(pt).join(' ')}' fill='${v}'/>`;
  };
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      const a = P[i][j], b = P[i + 1][j], d = P[i][j + 1], e = P[i + 1][j + 1];
      if (quad) poly([a, b, e, d]);
      else if (R() > 0.5) { poly([a, b, e]); poly([a, e, d]); } else { poly([a, b, d]); poly([b, e, d]); }
    }
  }
  return svg(size, size, out);
};

const cells = (o = {}) => {
  const { n = 10, size = 200, seed = 5, lo = 0, hi = 1, gap = 0, round = 0 } = o;
  const R = rng(seed);
  const c = size / n;
  let out = '';
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) out += `<rect x='${r1(i * c + gap)}' y='${r1(j * c + gap)}' width='${r1(c - 2 * gap)}' height='${r1(c - 2 * gap)}' rx='${round}' fill='${grey(lo + (hi - lo) * R())}'/>`;
  return svg(size, size, out);
};

const hexes = (o = {}) => {
  const { r = 16, cols = 6, rows = 6, seed = 9, lo = 0.1, hi = 1, line = 0 } = o;
  const R = rng(seed);
  const w = Math.sqrt(3) * r, h = 1.5 * r;
  const W = cols * w, H = rows * h;
  let out = '';
  const vals = [];
  for (let j = 0; j < rows; j++) { vals[j] = []; for (let i = 0; i < cols; i++) vals[j][i] = lo + (hi - lo) * R(); }
  for (let j = -1; j <= rows; j++) {
    for (let i = -1; i <= cols; i++) {
      const cx = i * w + (((j % 2) + 2) % 2 ? w / 2 : 0), cy = j * h;
      let pts = '';
      for (let k = 0; k < 6; k++) { const a = (Math.PI / 3) * k + Math.PI / 6; pts += `${r1(cx + r * Math.cos(a))},${r1(cy + r * Math.sin(a))} `; }
      const v = vals[((j % rows) + rows) % rows][((i % cols) + cols) % cols];
      out += line ? `<polygon points='${pts.trim()}' fill='none' stroke='#fff' stroke-width='${line}'/>` : `<polygon points='${pts.trim()}' fill='${grey(v)}'/>`;
    }
  }
  return svg(r1(W), r1(H), out);
};

// Isometric cubes with three face tones.
const cubes = (r = 18) => {
  const w = Math.sqrt(3) * r, W = w, H = 3 * r;
  let out = '';
  const cube = (cx, cy) => {
    const p = (a, k = 1) => `${r1(cx + r * k * Math.cos(a))},${r1(cy + r * k * Math.sin(a))}`;
    const A = (k) => -Math.PI / 2 + (Math.PI / 3) * k;
    out += `<polygon points='${r1(cx)},${r1(cy)} ${p(A(5))} ${p(A(0))} ${p(A(1))}' fill='#fff'/>`;
    out += `<polygon points='${r1(cx)},${r1(cy)} ${p(A(1))} ${p(A(2))} ${p(A(3))}' fill='#8a8a8a'/>`;
    out += `<polygon points='${r1(cx)},${r1(cy)} ${p(A(3))} ${p(A(4))} ${p(A(5))}' fill='#3c3c3c'/>`;
  };
  for (const [x, y] of [[0, 0], [w, 0], [w / 2, 1.5 * r], [0, 3 * r], [w, 3 * r], [-w / 2, 1.5 * r], [1.5 * w, 1.5 * r]]) cube(x, y);
  return svg(r1(W), r1(H), out);
};

const scalesT = (r = 20, line = 0) => {
  const W = 2 * r, H = 2 * r;
  let out = `<rect width='100%' height='100%' fill='#000'/>`;
  const c = (x, y) => {
    out += line
      ? `<circle cx='${x}' cy='${y}' r='${r}' fill='#000' stroke='#fff' stroke-width='${line}'/>`
      : `<circle cx='${x}' cy='${y}' r='${r}' fill='url(#g)' stroke='#000' stroke-width='1'/>`;
  };
  const defs = `<radialGradient id='g' cx='.5' cy='.2' r='.9'><stop offset='0' stop-color='#111'/><stop offset='.75' stop-color='#bbb'/><stop offset='1' stop-color='#fff'/></radialGradient>`;
  for (const y of [-r, 0, r, 2 * r]) for (const x of y % (2 * r) === 0 ? [0, 2 * r] : [-r, r, 3 * r]) c(x, y - r * 0.2);
  // Lower rows are drawn last so that they overlap the rows above them.
  return svg(W, H, defs + out);
};

const wavesT = (o = {}) => {
  const { n = 8, amp = 6, size = 160, w = 1.2, cycles = 2 } = o;
  let out = '';
  const step = size / n, L = size / cycles;
  for (let k = 0; k <= n; k++) {
    let d = `M0 ${r1(k * step)}`;
    for (let c = 0; c < cycles; c++) d += `q${r1(L / 4)} ${-amp} ${r1(L / 2)} 0t${r1(L / 2)} 0`;
    out += `<path d='${d}' fill='none' stroke='#fff' stroke-width='${w}'/>`;
  }
  return svg(size, size, out);
};

const rosette = (o = {}) => {
  const { size = 180, n = 18, rx = 0.46, ry = 0.2, w = 0.6, corners = 1 } = o;
  let out = '';
  const at = (cx, cy) => {
    for (let k = 0; k < n; k++) out += `<ellipse cx='${cx}' cy='${cy}' rx='${r1(size * rx)}' ry='${r1(size * ry)}' transform='rotate(${r1((180 / n) * k)} ${cx} ${cy})'/>`;
  };
  at(size / 2, size / 2);
  if (corners) for (const [x, y] of [[0, 0], [size, 0], [0, size], [size, size]]) at(x, y);
  return svg(size, size, `<g fill='none' stroke='#fff' stroke-width='${w}'>${out}</g>`);
};

const spiro = (o = {}) => {
  const { size = 200, R = 5, r = 3, d = 5, turns = 3, w = 0.7, k = 0.085 } = o;
  let p = '';
  const steps = 360 * turns / 3;
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * Math.PI * 2 * turns;
    const x = (R - r) * Math.cos(t) + d * Math.cos(((R - r) / r) * t);
    const y = (R - r) * Math.sin(t) - d * Math.sin(((R - r) / r) * t);
    p += `${i ? 'L' : 'M'}${r1(size / 2 + x * size * k)} ${r1(size / 2 + y * size * k)}`;
  }
  return svg(size, size, `<path d='${p}Z' fill='none' stroke='#fff' stroke-width='${w}'/>`);
};

const microtext = (text = 'HOLOFOIL GENUINE ', o = {}) => {
  const { size = 240, rows = 12, fs = 9 } = o;
  let out = '';
  const line = text.repeat(6);
  for (let i = 0; i < rows; i++) out += `<text x='${-((i * 37) % 90)}' y='${r1((i + 0.75) * (size / rows))}' fill='${grey(i % 2 ? 1 : 0.55)}'>${line}</text>`;
  return svg(size, size, `<g font-family='ui-monospace,Menlo,Consolas,monospace' font-size='${fs}' font-weight='700' letter-spacing='1.5'>${out}</g>`);
};

const maze = (o = {}) => {
  const { n = 12, size = 180, seed = 11, w = 2 } = o;
  const R = rng(seed);
  const c = size / n;
  let d = '';
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) d += R() > 0.5 ? `M${r1(i * c)} ${r1(j * c)}l${r1(c)} ${r1(c)}` : `M${r1(i * c + c)} ${r1(j * c)}l${r1(-c)} ${r1(c)}`;
  return svg(size, size, `<path d='${d}' stroke='#fff' stroke-width='${w}' stroke-linecap='square' fill='none'/>`);
};

const circuit = (o = {}) => {
  const { n = 10, size = 200, seed = 21, runs = 16 } = o;
  const R = rng(seed);
  const c = size / n;
  let d = '', dots = '';
  for (let k = 0; k < runs; k++) {
    let x = 1 + Math.floor(R() * (n - 2)), y = 1 + Math.floor(R() * (n - 2));
    d += `M${r1(x * c)} ${r1(y * c)}`;
    dots += `<circle cx='${r1(x * c)}' cy='${r1(y * c)}' r='2.6'/>`;
    for (let s = 0; s < 4; s++) {
      const len = 1 + Math.floor(R() * 3), dir = Math.floor(R() * 4);
      const nx = Math.max(1, Math.min(n - 1, x + [len, -len, 0, 0][dir])), ny = Math.max(1, Math.min(n - 1, y + [0, 0, len, -len][dir]));
      x = nx; y = ny;
      d += `L${r1(x * c)} ${r1(y * c)}`;
    }
    dots += `<circle cx='${r1(x * c)}' cy='${r1(y * c)}' r='2.6'/>`;
  }
  return svg(size, size, `<path d='${d}' fill='none' stroke='#fff' stroke-width='1.4'/><g fill='#fff'>${dots}</g>`);
};

const sequins = (o = {}) => {
  const { r = 11, cols = 8, rows = 8, seed = 31 } = o;
  const R = rng(seed);
  const W = cols * 2 * r, H = rows * 1.7 * r;
  let out = `<rect width='100%' height='100%' fill='#222'/>`;
  for (let j = rows; j >= -1; j--) {
    for (let i = -1; i <= cols; i++) {
      const cx = i * 2 * r + (((j % 2) + 2) % 2 ? r : 0) + r, cy = j * 1.7 * r + r;
      const seedV = rng(seed + ((((i % cols) + cols) % cols) * 97) + ((((j % rows) + rows) % rows) * 131))();
      const v = 0.25 + 0.75 * seedV;
      out += `<circle cx='${r1(cx)}' cy='${r1(cy)}' r='${r}' fill='${grey(v)}' stroke='#000' stroke-width='.8'/><circle cx='${r1(cx)}' cy='${r1(cy - r * 0.2)}' r='1.3' fill='#000'/>`;
    }
  }
  R();
  return svg(r1(W), r1(H), out);
};

const fingerprint = (seed = 4) =>
  svg(240, 240, `<filter id='f' x='0' y='0' width='100%' height='100%'>${turb('fractalNoise', 0.012, 2, seed)}<feDisplacementMap in='SourceGraphic' scale='70' xChannelSelector='R' yChannelSelector='G'/></filter><rect width='100%' height='100%'/><g filter='url(#f)' fill='none' stroke='#fff' stroke-width='2.2'>${Array.from({ length: 26 }, (_, i) => `<ellipse cx='120' cy='120' rx='${6 + i * 7}' ry='${8 + i * 8.5}'/>`).join('')}</g>`);

// name -> function that returns the SVG source of a tile
const T = {
  grain: () => svg(200, 200, flt(turb('fractalNoise', 0.85, 3, 2) + mono(1.6, -0.3))),
  frost: () => svg(240, 240, flt(turb('fractalNoise', 0.09, 4, 8) + mono(2.6, -0.8))),
  glitter: () => svg(240, 240, flt(turb('fractalNoise', 0.9, 1, 3) + mono(14, -9.7))),
  'glitter-fine': () => svg(200, 200, flt(turb('fractalNoise', 1.6, 1, 13) + mono(14, -9.4))),
  'glitter-chunk': () => svg(260, 260, flt(turb('fractalNoise', 0.34, 1, 5) + mono(11, -6.9))),
  'glitter-rgb': () => svg(240, 240, flt(turb('fractalNoise', 0.8, 1, 17) + rgb(13, -8.6))),
  'glitter-mask': () => svg(240, 240, flt(turb('fractalNoise', 0.9, 1, 23) + alpha(9, -5.6))),
  'dust-mask': () => svg(260, 260, flt(turb('fractalNoise', 1.4, 2, 29) + alpha(7, -4.3))),
  nebula: () => svg(320, 320, flt(turb('fractalNoise', 0.008, 4, 6) + rgb(2.4, -0.7))),
  'nebula-b': () => svg(320, 320, flt(turb('fractalNoise', 0.012, 5, 41) + rgb(3, -1))),
  clouds: () => svg(320, 320, flt(turb('fractalNoise', 0.01, 4, 14) + mono(2.8, -0.9))),
  smoke: () => svg(320, 320, flt(turb('turbulence', 0.008, 3, 19) + mono(3.2, -0.2))),
  topo: () => svg(300, 300, flt(turb('fractalNoise', 0.011, 2, 12) + mono(1, 0) + table('0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1 0 1'))),
  contour: () => svg(300, 300, flt(turb('fractalNoise', 0.009, 2, 33) + mono(1, 0) + table('0 0 1 0 0 1 0 0 1 0 0 1 0 0 1 0 0 1 0 0 1 0 0 1 0 0 1 0 0 1'))),
  veins: () => svg(320, 320, flt(turb('turbulence', 0.02, 2, 9) + mono(1, 0) + ramp('1 .75 .3 .08 0 0 0 0 0 0 0 0'))),
  cracks: () => svg(300, 300, flt(turb('turbulence', 0.045, 1, 27) + mono(1, 0) + ramp('1 .5 .1 0 0 0 0 0 0 0'))),
  brushed: () => svg(300, 200, flt(turb('fractalNoise', '.004 .9', 2, 7) + mono(2.2, -0.6))),
  'brushed-v': () => svg(200, 300, flt(turb('fractalNoise', '.9 .004', 2, 7) + mono(2.2, -0.6))),
  wood: () => svg(300, 300, flt(turb('fractalNoise', '.006 .09', 3, 16) + mono(1, 0) + table('.2 .9 .3 1 .25 .8 .35 1 .2 .9 .3 .7'))),
  zebra: () => svg(300, 300, flt(turb('fractalNoise', '.012 .05', 2, 20) + mono(1, 0) + table('0 0 0 0 0 1 1 1 1 1'))),
  leopard: () => svg(280, 280, flt(turb('fractalNoise', 0.035, 2, 25) + mono(1, 0) + table('0 0 0 0 0 0 1 0 0 0 0'))),
  camo: () => svg(300, 300, flt(turb('fractalNoise', 0.014, 2, 37) + mono(1, 0) + table('.1 .1 .1 .45 .45 .75 .75 1 1 1'))),
  leather: () => svg(220, 220, flt(turb('turbulence', 0.07, 3, 22) + mono(1.7, -0.05))),
  liquid: () => svg(320, 320, flt(turb('fractalNoise', 0.006, 2, 45) + mono(1, 0) + ramp('.05 .9 .2 1 .1 .8 .3 1 .05 .95 .2 .7 .1 1'))),
  ice: () => shards({ n: 6, jit: 0.45, seed: 3 }),
  shatter: () => shards({ n: 4, jit: 0.5, seed: 12, size: 260 }),
  facets: () => shards({ n: 9, jit: 0.3, seed: 8, size: 220 }),
  quilt: () => shards({ n: 6, jit: 0.34, seed: 15, quad: 1 }),
  crackle: () => shards({ n: 7, jit: 0.45, seed: 18, line: 1.2 }),
  mosaic: () => shards({ n: 8, jit: 0, seed: 6, size: 200 }),
  pixels: () => cells({ n: 12, seed: 5 }),
  'pixels-big': () => cells({ n: 6, seed: 9 }),
  tiles: () => cells({ n: 8, seed: 14, gap: 1.2, round: 2, lo: 0.15 }),
  hexes: () => hexes({}),
  'hex-mesh': () => hexes({ r: 12, cols: 8, rows: 8, line: 1.1 }),
  honeycomb: () => hexes({ r: 22, cols: 4, rows: 4, seed: 4, lo: 0.3 }),
  cubes: () => cubes(18),
  scales: () => scalesT(18),
  'scales-line': () => scalesT(16, 1.4),
  waves: () => wavesT({}),
  'waves-wide': () => wavesT({ n: 5, amp: 14, size: 200, w: 2.4, cycles: 1 }),
  'waves-fine': () => wavesT({ n: 20, amp: 3, size: 160, w: 0.7, cycles: 4 }),
  rosette: () => rosette({}),
  'rosette-fine': () => rosette({ n: 36, w: 0.4, size: 220, rx: 0.48, ry: 0.14 }),
  'rosette-seal': () => rosette({ n: 24, w: 0.5, size: 200, rx: 0.44, ry: 0.3, corners: 0 }),
  spiro: () => spiro({}),
  'spiro-b': () => spiro({ R: 8, r: 3, d: 6, turns: 3, k: 0.045 }),
  'spiro-c': () => spiro({ R: 7, r: 2, d: 3, turns: 2, k: 0.058 }),
  fingerprint: () => fingerprint(4),
  microtext: () => microtext(),
  'microtext-b': () => microtext('AUTHENTIC 100% ORIGINAL ', { fs: 7, rows: 16 }),
  'microtext-c': () => microtext('★ LIMITED EDITION ★ 001/100 ', { fs: 8, rows: 14 }),
  maze: () => maze({}),
  'maze-fine': () => maze({ n: 20, w: 1.1, seed: 5 }),
  circuit: () => circuit({}),
  sequins: () => sequins({}),
  sparks: () => scatter('spark', { n: 30, min: 3, max: 14, spin: 0 }),
  'sparks-big': () => scatter('spark', { n: 9, min: 14, max: 34, spin: 0.05, size: 260, seed: 3 }),
  stars: () => scatter('star', { n: 24, min: 4, max: 13 }),
  hearts: () => scatter('heart', { n: 20, min: 5, max: 13, spin: 0.1, seed: 2 }),
  bolts: () => scatter('bolt', { n: 16, min: 7, max: 16, spin: 0.08, seed: 6 }),
  gems: () => scatter('diamond', { n: 22, min: 5, max: 14, spin: 0.1, seed: 8 }),
  moons: () => scatter('moon', { n: 16, min: 5, max: 14, seed: 10 }),
  crosses: () => scatter('plus', { n: 22, min: 4, max: 9, spin: 0, seed: 12 }),
  leaves: () => scatter('leaf', { n: 22, min: 5, max: 13, seed: 14 }),
  flakes: () => scatter('hex', { n: 60, min: 2, max: 7, seed: 16 }),
  'flakes-big': () => scatter('hex', { n: 22, min: 6, max: 16, seed: 18 }),
  confetti: () => scatter('square', { n: 46, min: 2.5, max: 6, seed: 20 }),
  shreds: () => scatter('tri', { n: 40, min: 3, max: 9, seed: 22 }),
  bubbles: () => scatter('dot', { n: 22, min: 4, max: 20, seed: 24, stroke: 1.4, spin: 0 }),
  orbs: () => scatter('dot', { n: 18, min: 5, max: 22, seed: 26, spin: 0, lo: 0.15, hi: 0.8 }),
  drops: () => scatter('drop', { n: 24, min: 4, max: 11, spin: 0, seed: 28 }),
  suits: () => scatter('spade', { n: 24, min: 6, max: 12, spin: 0.06, seed: 30, mix: ['spade', 'heart', 'diamond', 'club'] }),
  checks: () => scatter('check', { n: 20, min: 5, max: 11, spin: 0.04, seed: 32 }),
  exes: () => scatter('x', { n: 22, min: 4, max: 9, spin: 0.2, seed: 34 }),
  snow: () => scatter('flake', { n: 18, min: 6, max: 16, seed: 36, stroke: 1.2 }),
  rings: () => scatter('ring', { n: 16, min: 6, max: 18, seed: 38, spin: 0 }),
  notes: () => scatter('note', { n: 18, min: 7, max: 13, spin: 0.06, seed: 40 }),
  crowns: () => scatter('crown', { n: 16, min: 7, max: 13, spin: 0.05, seed: 42 }),
  paws: () => scatter('paw', { n: 14, min: 9, max: 15, spin: 0.1, seed: 44 }),
  party: () => scatter('star', { n: 34, min: 4, max: 11, seed: 46, mix: ['star', 'heart', 'spark', 'dot', 'tri', 'square'] }),
};

const CLEAR = new Set(['glitter-mask', 'dust-mask']);
const cache = new Map();
/** The SVG source of a built-in texture tile. */
export const textureSvg = (name) => {
  if (!T[name]) throw new Error(`Holofoil has no texture named "${name}".`);
  if (!cache.has(name)) {
    // Every tile except the two masks sits on black, so it can be multiplied into a colour and dodged onto a card.
    const raw = T[name]();
    cache.set(name, CLEAR.has(name) || /^<svg[^>]*><(rect width='100%'|filter)/.test(raw) ? raw : raw.replace(/^(<svg[^>]*>)/, "$1<rect width='100%' height='100%'/>"));
  }
  return cache.get(name);
};
/** The same tile as a CSS url() value. */
export const textureUrl = (name) => uri(textureSvg(name));
export const textureNames = Object.keys(T);
/** Turn any SVG string into a CSS url() value. */
export const svgUrl = uri;

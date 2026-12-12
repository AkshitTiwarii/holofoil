// A small software renderer for finishes. It draws a finish the way a browser would
// (gradients, texture tiles, blend modes, filters) so a contact sheet can be checked
// without opening a browser. It is a development tool and is not part of the package.
import zlib from 'node:zlib';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import { textureSvg } from '../src/textures.js';
const require = createRequire(import.meta.url);
const { Resvg } = require('@resvg/resvg-js');

// ---------- values ----------
const splitTop = (s, sep) => { const out = []; let d = 0, cur = ''; for (const ch of s) { if (ch === '(') d++; if (ch === ')') d--; if (d === 0 && ch === sep) { out.push(cur.trim()); cur = ''; } else cur += ch; } if (cur.trim()) out.push(cur.trim()); return out; };
const subst = (s, env) => s.replace(/var\((--[a-z-]+)(?:,[^()]*)?\)/g, (m, n) => (n in env ? env[n] : m));
function calc(expr) { // returns {v,u}
  let i = 0; const s = expr.replace(/calc/g, '');
  const ws = () => { while (s[i] === ' ') i++; };
  const num = () => { ws(); if (s[i] === '(') { i++; const r = add(); ws(); i++; return r; } const m = /^[-+]?(\d*\.\d+|\d+\.?)(e[-+]?\d+)?/.exec(s.slice(i)); if (!m) throw new Error('calc: ' + expr); i += m[0].length; const u = /^(%|px|deg|turn)/.exec(s.slice(i)); if (u) i += u[0].length; return { v: +m[0], u: u ? u[0] : '' }; };
  const mul = () => { let a = num(); for (;;) { ws(); const op = s[i]; if (op !== '*' && op !== '/') return a; i++; const b = num(); a = op === '*' ? { v: a.v * b.v, u: a.u || b.u } : { v: a.v / b.v, u: a.u }; } };
  const add = () => { let a = mul(); for (;;) { ws(); const op = s[i]; if ((op !== '+' && op !== '-') || s[i + 1] !== ' ') return a; i++; const b = mul(); a = { v: op === '+' ? a.v + b.v : a.v - b.v, u: a.u || b.u }; } };
  return add();
}
const len = (s, ref) => { const r = calc(s); return r.u === '%' ? r.v / 100 * ref : r.u === 'turn' ? r.v * 360 : r.v; };
const NAMED = { transparent: [0, 0, 0, 0], white: [1, 1, 1, 1], black: [0, 0, 0, 1] };
function color(s) {
  s = s.trim(); if (NAMED[s]) return NAMED[s];
  if (s[0] === '#') { let h = s.slice(1); if (h.length === 3) h = [...h].map((c) => c + c).join(''); return [0, 2, 4].map((k) => parseInt(h.slice(k, k + 2), 16) / 255).concat(1); }
  const m = /^(hsla?|rgba?)\((.*)\)$/.exec(s); if (!m) throw new Error('color: ' + s);
  const a = m[2].split(/[,\s/]+/).filter(Boolean).map((x) => parseFloat(x));
  if (m[1].startsWith('rgb')) return [a[0] / 255, a[1] / 255, a[2] / 255, a[3] ?? 1];
  const h = ((a[0] % 360) + 360) % 360, sat = a[1] / 100, l = a[2] / 100; const c = (1 - Math.abs(2 * l - 1)) * sat, x = c * (1 - Math.abs((h / 60) % 2 - 1)), mm = l - c / 2;
  const [r, g, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
  return [r + mm, g + mm, b + mm, a[3] ?? 1];
}
// ---------- gradients ----------
function stops(parts, ref) {
  const st = [];
  for (const p of parts) {
    const m = /^((?:hsla?|rgba?)\([^)]*\)|#[0-9a-f]+|[a-z]+)\s*(.*)$/i.exec(p); if (!m) throw new Error('stop: ' + p);
    const c = color(m[1]); const pos = m[2] ? splitTop(m[2], ' ') : [null];
    for (const q of pos) st.push({ c, t: q == null ? null : len(q, ref) });
  }
  if (st[0].t == null) st[0].t = 0; if (st[st.length - 1].t == null) st[st.length - 1].t = ref;
  for (let i = 1; i < st.length; i++) { if (st[i].t == null) { let j = i; while (st[j].t == null) j++; const a = st[i - 1].t, b = st[j].t; for (let k = i; k < j; k++) st[k].t = a + (b - a) * (k - i + 1) / (j - i + 1); } if (st[i].t < st[i - 1].t) st[i].t = st[i - 1].t; }
  return st;
}
const sample = (st, t, rep) => {
  const a = st[0].t, b = st[st.length - 1].t;
  if (rep) { const p = b - a; if (p <= 0) return st[st.length - 1].c; t = a + ((((t - a) % p) + p) % p); }
  if (t <= a) return st[0].c; if (t >= b) return st[st.length - 1].c;
  let i = 1; while (st[i].t < t) i++;
  const s0 = st[i - 1], s1 = st[i]; const f = s1.t === s0.t ? 1 : (t - s0.t) / (s1.t - s0.t);
  const a0 = s0.c[3], a1 = s1.c[3], al = a0 + (a1 - a0) * f; if (al <= 0) return [0, 0, 0, 0];
  return [0, 1, 2].map((k) => (s0.c[k] * a0 + (s1.c[k] * a1 - s0.c[k] * a0) * f) / al).concat(al);
};
const pos2 = (s, W, H) => { const p = splitTop(s, ' '); return [len(p[0], W), len(p[1] ?? '50%', H)]; };
function gradient(src, W, H) { // returns (x,y)=>[r,g,b,a] for a W x H box
  const m = /^(repeating-)?(linear|radial|conic)-gradient\((.*)\)$/s.exec(src.trim()); if (!m) throw new Error('image: ' + src.slice(0, 60));
  const rep = !!m[1]; let parts = splitTop(m[3], ',');
  if (m[2] === 'linear') {
    let deg = 180; if (/^-?[\d.]+deg$/.test(parts[0])) { deg = parseFloat(parts[0]); parts = parts.slice(1); } else if (parts[0].startsWith('to ')) { deg = { 'to right': 90, 'to left': 270, 'to top': 0, 'to bottom': 180 }[parts[0]] ?? 180; parts = parts.slice(1); }
    const r = deg * Math.PI / 180, sx = Math.sin(r), sy = -Math.cos(r), L = Math.abs(W * sx) + Math.abs(H * sy); const st = stops(parts, L);
    return (x, y) => sample(st, (x - W / 2) * sx + (y - H / 2) * sy + L / 2, rep);
  }
  if (m[2] === 'radial') {
    let cx = W / 2, cy = H / 2, shape = 'ellipse', ext = 'farthest-corner';
    if (/circle|ellipse|at |farthest|closest/.test(parts[0])) { const h = parts[0]; if (h.includes('circle')) shape = 'circle'; const e = /(farthest|closest)-(corner|side)/.exec(h); if (e) ext = e[0]; const at = / ?at (.*)$/.exec(h); if (at) [cx, cy] = pos2(at[1], W, H); parts = parts.slice(1); }
    const dx = ext.startsWith('farthest') ? Math.max(cx, W - cx) : Math.min(cx, W - cx), dy = ext.startsWith('farthest') ? Math.max(cy, H - cy) : Math.min(cy, H - cy);
    let rx, ry; if (shape === 'circle') { rx = ry = ext.endsWith('corner') ? Math.hypot(dx, dy) : ext.startsWith('farthest') ? Math.max(dx, dy) : Math.min(dx, dy); } else { const k = ext.endsWith('corner') ? Math.SQRT2 : 1; rx = dx * k; ry = dy * k; }
    rx = Math.max(rx, 1e-3); ry = Math.max(ry, 1e-3); const st = stops(parts, rx);
    return (x, y) => sample(st, Math.hypot((x - cx), (y - cy) * rx / ry), rep);
  }
  let from = 0, cx = W / 2, cy = H / 2;
  if (/^(from|at) /.test(parts[0])) { const f = /from (-?[\d.]+)deg/.exec(parts[0]); if (f) from = +f[1]; const at = /at (.*)$/.exec(parts[0]); if (at) [cx, cy] = pos2(at[1], W, H); parts = parts.slice(1); }
  const st = stops(parts, 360);
  return (x, y) => { let a = Math.atan2(x - cx, -(y - cy)) * 180 / Math.PI - from; a = ((a % 360) + 360) % 360; return sample(st, a, rep); };
}
// ---------- textures ----------
const texCache = new Map();
const texture = (name) => { if (!texCache.has(name)) { const p = new Resvg(textureSvg(name)).render(); texCache.set(name, { w: p.width, h: p.height, d: p.pixels }); } return texCache.get(name); };
// An image becomes a function over the whole card, with size, position and tiling applied.
function image(src, size, pos, W, H) {
  const tm = /^var\(--hf-t-([a-z0-9-]+)\)$/.exec(src.trim());
  let tw, th, fn;
  const sz = size && size !== 'auto' ? splitTop(size, ' ') : [];
  if (tm) {
    const t = texture(tm[1]); tw = sz[0] ? len(sz[0], W) : t.w; th = sz[1] ? len(sz[1], H) : tw * t.h / t.w;
    fn = (x, y) => { const u = Math.min(t.w - 1, Math.floor(x / tw * t.w)), v = Math.min(t.h - 1, Math.floor(y / th * t.h)); const i = (v * t.w + u) * 4; const a = t.d[i + 3] / 255; return a ? [t.d[i] / 255 / a, t.d[i + 1] / 255 / a, t.d[i + 2] / 255 / a, a] : [0, 0, 0, 0]; };
  } else { tw = sz[0] ? len(sz[0], W) : W; th = sz[1] ? len(sz[1], H) : H; fn = gradient(src, tw, th); }
  const [px, py] = pos ? splitTop(pos, ' ').map((p) => calc(p)) : [{ v: 50, u: '%' }, { v: 50, u: '%' }];
  const ox = px.u === '%' ? (W - tw) * px.v / 100 : px.v, oy = (py ?? px).u === '%' ? (H - th) * (py ?? px).v / 100 : (py ?? px).v;
  return (x, y) => fn((((x - ox) % tw) + tw) % tw, (((y - oy) % th) + th) % th);
}
// ---------- blending ----------
const lum = (c) => 0.3 * c[0] + 0.59 * c[1] + 0.11 * c[2];
const clip = (c) => { const l = lum(c), n = Math.min(...c), x = Math.max(...c); if (n < 0) c = c.map((v) => l + (v - l) * l / (l - n)); if (x > 1) c = c.map((v) => l + (v - l) * (1 - l) / (x - l)); return c; };
const setLum = (c, l) => { const d = l - lum(c); return clip(c.map((v) => v + d)); };
const sat = (c) => Math.max(...c) - Math.min(...c);
const setSat = (c, s) => { const idx = [0, 1, 2].sort((a, b) => c[a] - c[b]); const [mn, md, mx] = idx; const o = [0, 0, 0]; if (c[mx] > c[mn]) { o[md] = (c[md] - c[mn]) * s / (c[mx] - c[mn]); o[mx] = s; } return o; };
const SEP = {
  normal: (b, s) => s, multiply: (b, s) => b * s, screen: (b, s) => b + s - b * s,
  overlay: (b, s) => (b <= 0.5 ? 2 * b * s : 1 - 2 * (1 - b) * (1 - s)), darken: Math.min, lighten: Math.max,
  'color-dodge': (b, s) => (b === 0 ? 0 : s >= 1 ? 1 : Math.min(1, b / (1 - s))),
  'color-burn': (b, s) => (b >= 1 ? 1 : s <= 0 ? 0 : 1 - Math.min(1, (1 - b) / s)),
  'hard-light': (b, s) => (s <= 0.5 ? 2 * b * s : 1 - 2 * (1 - b) * (1 - s)),
  'soft-light': (b, s) => (s <= 0.5 ? b - (1 - 2 * s) * b * (1 - b) : b + (2 * s - 1) * ((b <= 0.25 ? ((16 * b - 12) * b + 4) * b : Math.sqrt(b)) - b)),
  difference: (b, s) => Math.abs(b - s), exclusion: (b, s) => b + s - 2 * b * s,
};
const NON = { hue: (b, s) => setLum(setSat(s, sat(b)), lum(b)), saturation: (b, s) => setLum(setSat(b, sat(s)), lum(b)), color: (b, s) => setLum(s, lum(b)), luminosity: (b, s) => setLum(b, lum(s)) };
// b and s are [r,g,b,a] straight alpha; returns straight alpha
function blend(b, s, mode) {
  const as = s[3], ab = b[3]; if (as <= 0) return b;
  if (mode === 'plus-lighter') { const ao = Math.min(1, as + ab); return ao ? [0, 1, 2].map((k) => Math.min(1, (s[k] * as + b[k] * ab)) / ao).concat(ao) : [0, 0, 0, 0]; }
  const ao = as + ab * (1 - as); if (ao <= 0) return [0, 0, 0, 0];
  let m; if (ab <= 0 || mode === 'normal') m = s; else if (NON[mode]) m = NON[mode](b, s); else { const f = SEP[mode]; if (!f) throw new Error('blend: ' + mode); m = [f(b[0], s[0]), f(b[1], s[1]), f(b[2], s[2])]; }
  return [0, 1, 2].map((k) => (as * (1 - ab) * s[k] + as * ab * m[k] + (1 - as) * ab * b[k]) / ao).concat(ao);
}
// ---------- filters ----------
const cl = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
function filters(str) {
  const fs2 = [...str.matchAll(/([a-z-]+)\(([^)]*)\)/g)].map(([, n, a]) => {
    const v = a.endsWith('deg') ? parseFloat(a) : a.endsWith('%') ? parseFloat(a) / 100 : parseFloat(a);
    if (n === 'brightness') return (c) => c.map((x) => cl(x * v));
    if (n === 'contrast') return (c) => c.map((x) => cl((x - 0.5) * v + 0.5));
    if (n === 'saturate') return (c) => { const [r, g, b] = c; return [cl((0.213 + 0.787 * v) * r + (0.715 - 0.715 * v) * g + (0.072 - 0.072 * v) * b), cl((0.213 - 0.213 * v) * r + (0.715 + 0.285 * v) * g + (0.072 - 0.072 * v) * b), cl((0.213 - 0.213 * v) * r + (0.715 - 0.715 * v) * g + (0.072 + 0.928 * v) * b)]; };
    if (n === 'grayscale') return (c) => { const l = 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; return c.map((x) => x + (l - x) * v); };
    if (n === 'invert') return (c) => c.map((x) => x + (1 - 2 * x) * v);
    if (n === 'hue-rotate') { const q = v * Math.PI / 180, co = Math.cos(q), si = Math.sin(q); const M = [0.213 + co * 0.787 - si * 0.213, 0.715 - co * 0.715 - si * 0.715, 0.072 - co * 0.072 + si * 0.928, 0.213 - co * 0.213 + si * 0.143, 0.715 + co * 0.285 + si * 0.140, 0.072 - co * 0.072 - si * 0.283, 0.213 - co * 0.213 - si * 0.787, 0.715 - co * 0.715 + si * 0.715, 0.072 + co * 0.928 + si * 0.072]; return (c) => [cl(M[0] * c[0] + M[1] * c[1] + M[2] * c[2]), cl(M[3] * c[0] + M[4] * c[1] + M[5] * c[2]), cl(M[6] * c[0] + M[7] * c[1] + M[8] * c[2])]; }
    if (n === 'blur' || n === 'drop-shadow') return (c) => c;
    throw new Error('filter: ' + n);
  });
  return (c) => { let o = c.slice(0, 3); for (const f of fs2) o = f(o); return o.concat(c[3]); };
}
// ---------- a finish on a card ----------
export function envFor({ px = 0.3, py = -0.25, on = 1, k = 1, hue = 0 } = {}) {
  return { '--hf-px': String(px), '--hf-py': String(py), '--x': `${50 + px * 50}%`, '--y': `${50 + py * 50}%`, '--hf-hue': `${hue}deg`, '--hf-o': String(on), '--hf-d': '0.8', '--on': String(k * (0.55 + 0.45 * on)), '--gl': String(0.33 + 0.67 * on) };
}
export function renderCard(finish, art, W, H, opt = {}) {
  const env = envFor(opt); const arts = (Array.isArray(art) ? art : [art]).map((a) => image(a, null, null, W, H)).reverse(); const base = (x, y) => { let c = [0, 0, 0, 0]; for (const a of arts) c = blend(c, a(x, y), 'normal'); return c; };
  const layers = (finish ? finish.layers : []).map((l) => {
    const imgs = l.images.map((im) => ({ f: image(subst(im[0], env), im[1] && subst(im[1], env), im[2] && subst(im[2], env), W, H), mode: im[3] || 'normal' })).reverse();
    let mask = null; if (l.mask) { const [a, b] = splitTop(subst(l.mask, env), '/'); const sp = splitTop(a, ' '); mask = image(sp[0], b, sp.slice(1).join(' ') || null, W, H); }
    const f = l.filter ? filters(l.filter) : null; const o = l.o * +(l.glare ? env['--gl'] : env['--on']);
    return { imgs, mask, f, o, blend: l.blend };
  });
  const out = new Uint8Array(W * H * 3);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    let acc = base(x + 0.5, y + 0.5); acc = [acc[0], acc[1], acc[2], 1];
    for (const l of layers) {
      let c = [0, 0, 0, 0]; for (const im of l.imgs) c = blend(c, im.f(x + 0.5, y + 0.5), im.mode);
      if (l.f) c = l.f(c); let a = c[3] * Math.min(1, l.o); if (l.mask) a *= l.mask(x + 0.5, y + 0.5)[3];
      acc = blend(acc, [c[0], c[1], c[2], a], l.blend); acc[3] = 1;
    }
    const i = (y * W + x) * 3; out[i] = Math.round(cl(acc[0]) * 255); out[i + 1] = Math.round(cl(acc[1]) * 255); out[i + 2] = Math.round(cl(acc[2]) * 255);
  }
  return out;
}
export function png(rgb, W, H) {
  const raw = Buffer.alloc((W * 3 + 1) * H); for (let y = 0; y < H; y++) { raw[y * (W * 3 + 1)] = 0; Buffer.from(rgb.buffer, y * W * 3, W * 3).copy(raw, y * (W * 3 + 1) + 1); }
  const chunk = (t, d) => { const b = Buffer.alloc(8 + d.length + 4); b.writeUInt32BE(d.length, 0); b.write(t, 4); d.copy(b, 8); b.writeUInt32BE(zlib.crc32(Buffer.concat([Buffer.from(t), d])), 8 + d.length); return b; };
  const ih = Buffer.alloc(13); ih.writeUInt32BE(W, 0); ih.writeUInt32BE(H, 4); ih[8] = 8; ih[9] = 2;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ih), chunk('IDAT', zlib.deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
}
export const ARTS = [
  ['radial-gradient(circle at 34% 30%,#ffc94d 0 16%,transparent 16.5%)', 'radial-gradient(circle at 66% 62%,#35d0ba 0 24%,transparent 24.5%)', 'linear-gradient(0deg,#10131c 0 16%,transparent 16%)', 'linear-gradient(0deg,transparent 0 22%,#f3efe6 22% 24%,transparent 24%)', 'linear-gradient(160deg,#243b6b,#6a3d9a 55%,#c2456b)'],
  ['radial-gradient(circle at 50% 40%,#d95f43 0 22%,transparent 22.5%)', 'linear-gradient(0deg,#2a2d34 0 14%,transparent 14%)', 'linear-gradient(160deg,#f4f1ea,#d9d4c7)'],
  ['radial-gradient(circle at 50% 42%,#2b2f3a 0 26%,transparent 26.5%)', 'linear-gradient(#121317,#121317)'],
  ['radial-gradient(circle at 50% 40%,#f7d774 0 20%,transparent 20.5%)', 'linear-gradient(0deg,#f3efe6 0 12%,transparent 12%)', 'linear-gradient(180deg,#1f2a44,#31406b)'],
];
export function sheet(finishes, file, o = {}) {
  const { w = 150, h = 210, cols = 8, gap = 6, art = 0 } = o; const rows = Math.ceil(finishes.length / cols); const W = cols * (w + gap) + gap, H = rows * (h + gap) + gap;
  const buf = new Uint8Array(W * H * 3).fill(60);
  finishes.forEach((f, i) => { const a = ARTS[Array.isArray(art) ? art[i % art.length] : art]; const c = renderCard(f, a, w, h, o); const ox = gap + (i % cols) * (w + gap), oy = gap + Math.floor(i / cols) * (h + gap); for (let y = 0; y < h; y++) buf.set(c.subarray(y * w * 3, (y + 1) * w * 3), ((oy + y) * W + ox) * 3); });
  fs.writeFileSync(file, png(buf, W, H)); return file;
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { listFinishes } = await import('../src/index.js');
  const [fam, out = '/tmp/hf-sheet.png', art = '0', px = '0.3', py = '-0.25', on = '1'] = process.argv.slice(2);
  const list = listFinishes().filter((f) => f.family === fam || fam === 'all' || fam.split(',').includes(f.id));
  const t = Date.now(); sheet(list, out, { art: art.includes(',') ? art.split(',').map(Number) : +art, px: +px, py: +py, on: +on });
  console.log(list.map((f, i) => `${i + 1}.${f.id}`).join(' ')); console.log(out, Date.now() - t, 'ms');
}

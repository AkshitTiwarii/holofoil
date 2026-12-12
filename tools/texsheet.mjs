import fs from 'node:fs';
import { createRequire } from 'node:module';
import { textureSvg, textureNames } from '../src/textures.js';
import { png } from './render.mjs';
const { Resvg } = createRequire(import.meta.url)('@resvg/resvg-js');
const names = process.argv[3] ? process.argv[3].split(',') : textureNames; const S = 110, cols = 12, gap = 4; const rows = Math.ceil(names.length / cols);
const W = cols * (S + gap) + gap, H = rows * (S + gap) + gap; const buf = new Uint8Array(W * H * 3);
for (let i = 0; i < buf.length; i += 3) { buf[i] = 150; buf[i + 1] = 0; buf[i + 2] = 110; }
names.forEach((n, i) => { const p = new Resvg(textureSvg(n)).render(); const P = p.pixels; const ox = gap + (i % cols) * (S + gap), oy = gap + Math.floor(i / cols) * (S + gap);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const u = x % p.width, v = y % p.height; const k = (v * p.width + u) * 4, a = P[k + 3] / 255, o = ((oy + y) * W + ox + x) * 3; for (let c = 0; c < 3; c++) buf[o + c] = Math.round(P[k + c] + buf[o + c] * (1 - a)); } });
fs.writeFileSync(process.argv[2] || '/tmp/hf-tex.png', png(buf, W, H)); console.log(names.map((n, i) => `${i + 1}.${n}`).join(' '));

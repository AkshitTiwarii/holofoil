// Neon: light that seems to come from inside the card. Grids, plasma, scanlines and heat.
import { bars, band, conic, mv, mvy, tx, layer, glare, lines, ringLines, flat, at } from '../kit.js';

const glow = (p, o = 0.5, blend = 'screen') => layer([[`radial-gradient(circle at ${at},rgba(255,255,255,.9),rgba(255,255,255,0) 60%)`, null, null, 'multiply'], [band(120, p), '300% 300%', mv(-90)]], { blend, o });
const cloud = (name, size, p, o = 0.7, blend = 'screen', k = 10, filter = 'brightness(1.2) contrast(1.4) saturate(1.5)') => layer([[tx(name), size, mv(k), 'multiply'], [band(125, p), '300% 300%', mv(-100)]], { blend, o, filter });
const grid = (gap = 22, w = 1.2) => [[lines(0, gap, w), null, mvy(8), 'screen'], [lines(90, gap, w), null, mv(8, 0), 'multiply']];
const trace = (imgs, p, o = 0.9, filter = 'brightness(1.3) contrast(1.3) saturate(1.4)') => layer([...imgs, [bars(120, p, '10%'), '260% 260%', mv(-95)]], { blend: 'color-dodge', o, filter });
const f = (id, name, tags, layers, base = '#14121f') => ({ id, name, family: 'neon', tags, base, layers });
const crt = 'repeating-linear-gradient(0deg,rgba(0,0,0,.55) 0 1px,rgba(0,0,0,0) 1px 3px)';

export default [
  f('plasma', 'Plasma', ['energy', 'purple', 'swirl'], [cloud('nebula', '340px', 'violet'), cloud('smoke', '300px', 'cyber', 0.5, 'color-dodge', -14), glare('spot', 0.5)]),
  f('electric', 'Electric', ['arcs', 'blue', 'charged'], [cloud('veins', '300px', 'ice', 0.85, 'color-dodge', 12, 'brightness(1.5) contrast(1.3)'), glow('ocean', 0.4), glare('hard', 0.5)]),
  f('lightning', 'Lightning', ['bolts', 'storm', 'yellow'], [trace([[tx('bolts'), '200px', mv(5), 'multiply']], 'citrus'), cloud('veins', '360px', 'ice', 0.35, 'screen', -10), glare('hard', 0.55)]),
  f('laser-grid', 'Laser grid', ['grid', 'retro future', 'lines'], [trace(grid(), 'cyber'), glow('cyber', 0.35)]),
  f('synthwave', 'Synthwave', ['80s', 'sunset grid', 'outrun'], [layer([[band(180, ['#ff2fa8', '#ff8a3d', '#ffe14d', '#2a0f5c', '#2a0f5c']), '100% 220%', mvy(-50)]], { blend: 'soft-light', o: 0.8 }), trace(grid(26, 1.4), ['#ff2fa8', '#7a5cff', '#00e5ff']), glare('soft', 0.35)]),
  f('scanlines', 'Scanlines', ['CRT', 'screen', 'old monitor'], [layer([[crt]], { blend: 'multiply', o: 0.8, hue: false }), glow('ice', 0.3), glare('wide', 0.35)]),
  f('glitch', 'Glitch', ['broken signal', 'RGB split', 'digital'], [layer([[tx('pixels-big'), '260px 40px', mv(30, 0), 'multiply'], [bars(90, ['#ff004c', '#00e5ff', '#fff', '#00ff85'], '18%'), '300% 100%', mv(-120, 0)]], { blend: 'color-dodge', o: 0.7, filter: 'contrast(1.6)' }), layer([[crt]], { blend: 'multiply', o: 0.5, hue: false })]),
  f('hologram-blue', 'Projection', ['sci-fi', 'blue ghost', 'display'], [layer([[flat('#35c9ff')]], { blend: 'color', o: 0.75 }), layer([[crt]], { blend: 'multiply', o: 0.6, hue: false }), layer([['linear-gradient(0deg,rgba(255,255,255,0) 44%,rgba(180,240,255,.8) 50%,rgba(255,255,255,0) 56%)', '100% 300%', mvy(-110)]], { blend: 'screen', o: 0.6, hue: false }), glare('soft', 0.35)]),
  f('night-vision', 'Night vision', ['green', 'goggles', 'grain'], [layer([[flat('#3dff7a')]], { blend: 'color', o: 0.85 }), layer([[tx('grain'), '200px']], { blend: 'overlay', o: 0.5, hue: false }), layer([[crt]], { blend: 'multiply', o: 0.45, hue: false }), glare('edge', 0.6)]),
  f('thermal', 'Thermal camera', ['heat map', 'infrared', 'false colour'], [layer([[`radial-gradient(circle at ${at},#fff 0%,#ffe14d 14%,#ff5a1f 32%,#c2137a 52%,#3a1a8f 74%,#0a0a3a 100%)`]], { blend: 'color', o: 0.85 }), layer([[tx('clouds'), '320px', mv(8)]], { blend: 'overlay', o: 0.45, hue: false })]),
  f('lava', 'Lava', ['molten', 'cracks', 'hot'], [cloud('cracks', '300px', 'ember', 0.8, 'color-dodge', 6, 'brightness(.95) contrast(1.4) saturate(1.5)'), cloud('smoke', '320px', 'ember', 0.4, 'screen', -10), glare('spot', 0.4)]),
  f('fire', 'Fire', ['flames', 'orange', 'burning'], [layer([[tx('smoke'), '260px 340px', mv(6, 30), 'multiply'], [band(0, ['#3d0a00', '#c2260a', '#ff8a1f', '#ffe14d', '#fff7d6']), '100% 220%', mvy(-60)]], { blend: 'screen', o: 0.8, filter: 'contrast(1.4) saturate(1.3)' }), glare('spot', 0.45)]),
  f('toxic', 'Toxic', ['acid green', 'ooze', 'hazard'], [cloud('liquid', '340px', 'toxic', 0.6, 'screen'), trace([[tx('bubbles'), '200px', mv(5), 'multiply']], 'toxic', 0.7), glare('spot', 0.45)]),
  f('radioactive', 'Radioactive', ['glow green', 'pulse rings', 'warning'], [trace([[ringLines(16, 2.5, at), null, null, 'multiply']], ['#b6ff3d', '#3dff7a', '#eaff7a']), glow(['#b6ff3d', '#3dff7a'], 0.5)]),
  f('cyberpunk', 'Cyberpunk', ['pink and cyan', 'city', 'circuit'], [trace([[tx('circuit'), '240px', mv(4), 'multiply']], ['#ff2fa8', '#00e5ff', '#ffe14d']), glow(['#ff2fa8', '#00e5ff'], 0.4), layer([[crt]], { blend: 'multiply', o: 0.3, hue: false })]),
  f('vaporwave', 'Vaporwave', ['pastel neon', 'dreamy', 'mall'], [layer([[band(160, 'vapor'), '300% 300%', mv(-90)]], { blend: 'soft-light', o: 0.85 }), trace(grid(30, 1), 'vapor', 0.6), glare('soft', 0.4)]),
  f('blacklight', 'Blacklight', ['UV', 'club', 'glow paint'], [layer([[flat('#3a0ca3')]], { blend: 'multiply', o: 0.55 }), trace([[tx('confetti'), '200px', mv(5), 'multiply']], 'neon'), glow('violet', 0.4)]),
  f('neon-tube', 'Neon tubes', ['sign', 'bars of light', 'bar'], [trace([[lines(90, 26, 3), null, mv(10, 0), 'multiply']], 'neon'), glow('neon', 0.45), glare('soft', 0.3)]),
  f('energy-field', 'Energy field', ['shield', 'hex', 'force'], [trace([[tx('hex-mesh'), '170px', mv(4), 'multiply'], [`radial-gradient(circle at ${at},#fff 0,#000 55%)`, null, null, 'multiply']], 'ice', 1, 'brightness(1.6) contrast(1.3)'), glow('ocean', 0.35)]),
  f('portal', 'Portal', ['rings', 'gateway', 'swirl'], [layer([[ringLines(10, 3, at), null, null, 'multiply'], [conic(['#00e5ff', '#7a5cff', '#ff2fa8', '#00e5ff'], 0, at)]], { blend: 'color-dodge', filter: 'brightness(1.2) contrast(1.3)' }), glow('violet', 0.4)]),
  f('matrix', 'Code rain', ['green text', 'hacker', 'terminal'], [trace([[tx('microtext'), '200px', mv(0, 40), 'multiply'], ['linear-gradient(0deg,#000,#fff 60%,#000)', '100% 200%', mvy(-100), 'multiply']], ['#3dff7a', '#b6ffcf', '#1fae4f'], 1, 'brightness(1.5) contrast(1.3)'), layer([[flat('#0a2a14')]], { blend: 'multiply', o: 0.4, hue: false })]),
  f('x-ray', 'X-ray', ['inverted', 'blue white', 'scan'], [layer([[flat('#fff')]], { blend: 'difference', o: 0.85, hue: false }), layer([[flat('#3fb6ff')]], { blend: 'color', o: 0.8 }), glare('edge', 0.5)]),
];

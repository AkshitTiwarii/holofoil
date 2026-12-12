// Holo: rainbow light split into bars, the finish most people picture on a trading card.
import { bars, band, scan, shade, mv, tx, layer, glare } from '../kit.js';

const F = 'brightness(.8) contrast(2.7) saturate(.65)';

const holo = (o = {}) => {
  const { p = 'spectrum', deg = 110, space = '5%', size = '220% 220%', k = -70, sdeg = 133, gap = 12, sk = 30, mix = 'color', filter = F, blend = 'color-dodge', second = 'exclusion', g = 'soft', tex, texSize = '180px', dark } = o;
  const top = layer([
    [bars(deg, p, space), size, mv(k), mix],
    tex && [tx(tex), texSize, mv(6), 'multiply'],
    [scan(sdeg, gap, dark), '300% 300%', mv(sk), 'hard-light'],
    [shade()],
  ], { filter, blend });
  const under = second && layer([
    [bars(deg, p, space), size, mv(-k * 0.6), mix],
    [scan(sdeg, gap, dark), '300% 300%', mv(-sk), 'hard-light'],
    [shade(0.1, 0.4)],
  ], { filter: 'brightness(1) contrast(2.5) saturate(1.6)', blend: second, o: 0.45 });
  return [top, under, glare(g)];
};

const f = (id, name, tags, o, base = '#3b3f52') => ({ id, name, family: 'holo', tags, base, layers: holo(o) });

export default [
  f('holo', 'Classic holo', ['rainbow', 'default', 'trading card'], {}),
  f('holo-vertical', 'Vertical bars', ['rainbow', 'bars', 'columns'], { deg: 90, sdeg: 90, gap: 9, space: '4%' }),
  f('holo-horizontal', 'Horizontal bars', ['rainbow', 'rows'], { deg: 0, sdeg: 0, gap: 9, space: '4%' }),
  f('holo-diagonal', 'Diagonal sweep', ['rainbow', 'slant'], { deg: 45, sdeg: 45, gap: 14, space: '6%' }),
  f('holo-fine', 'Fine line holo', ['rainbow', 'thin', 'subtle'], { space: '2%', gap: 5, size: '160% 160%' }),
  f('holo-wide', 'Wide band holo', ['rainbow', 'bold', 'broad'], { space: '11%', gap: 26, size: '300% 300%' }),
  f('holo-reverse', 'Reverse holo', ['rainbow', 'inverted', 'background'], { mix: 'color', second: 'difference', filter: 'brightness(.9) contrast(2.2) saturate(.8)', dark: '#3a3f55' }),
  f('holo-crosshatch', 'Crosshatch holo', ['rainbow', 'grid', 'woven'], { deg: 60, sdeg: -60, gap: 8, space: '4%' }),
  f('holo-pastel', 'Pastel holo', ['soft', 'gentle', 'light'], { p: 'pastel', filter: 'brightness(.75) contrast(2.3) saturate(.9)' }),
  f('holo-neon', 'Neon holo', ['bright', 'electric', 'club'], { p: 'neon', filter: 'brightness(.85) contrast(3) saturate(1.1)' }),
  f('holo-sunset', 'Sunset holo', ['warm', 'orange', 'pink'], { p: 'sunset', deg: 100 }),
  f('holo-ocean', 'Ocean holo', ['blue', 'teal', 'cool'], { p: 'ocean', deg: 120 }),
  f('holo-aurora', 'Aurora holo', ['green', 'violet', 'northern lights'], { p: 'aurora', deg: 80, space: '8%', gap: 20 }),
  f('holo-ember', 'Ember holo', ['red', 'fire', 'hot'], { p: 'ember', deg: 105, filter: 'brightness(.8) contrast(2.9) saturate(.9)' }),
  f('holo-ultraviolet', 'Ultraviolet holo', ['purple', 'blacklight'], { p: 'violet', deg: 115 }),
  f('holo-mint', 'Mint holo', ['green', 'fresh', 'soft'], { p: 'mint', deg: 125 }),
  f('holo-candy', 'Candy holo', ['sweet', 'pink', 'playful'], { p: 'candy', space: '6%' }),
  f('holo-silver', 'Silver holo', ['mono', 'grey', 'quiet'], { p: 'mono', mix: 'multiply', filter: 'brightness(.9) contrast(2.4)', second: 'soft-light' }),
  f('holo-gold', 'Gold holo', ['yellow', 'metal', 'warm'], { p: 'gold', mix: 'color', filter: 'brightness(.85) contrast(2.4) saturate(1.1)' }),
  f('holo-grain', 'Grainy holo', ['rainbow', 'noise', 'film'], { tex: 'grain', texSize: '200px' }),
  f('holo-frosted', 'Frosted holo', ['rainbow', 'matte', 'soft'], { tex: 'frost', texSize: '240px', filter: 'brightness(.85) contrast(2) saturate(.7)', g: 'wide' }),
  f('holo-smooth', 'Smooth gradient holo', ['rainbow', 'no lines', 'clean'], { gap: 100, sk: 80, space: '9%', size: '300% 300%', filter: 'brightness(.7) contrast(2) saturate(.8)', second: null }),
  f('holo-deep', 'Deep holo', ['rainbow', 'strong', 'saturated'], { p: 'vivid', filter: 'brightness(.75) contrast(3.2) saturate(1)', second: 'color-dodge' }),
  f('holo-streak', 'Streak holo', ['rainbow', 'shine line'], { deg: 115, sdeg: 115, gap: 30, sk: 70, g: 'streak' }),
];

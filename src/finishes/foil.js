// Foil: sheets of metal. The card takes the colour of the metal and light rolls across it in bands.
import { PAL, metal, mv, tx, layer, glare } from '../kit.js';

const foil = (p, o = {}) => {
  const { deg = 112, tint = 0.92, tex, texSize = '220px', texMix = 'multiply', sheet = 'hard-light', so = 0.56, g = 'streak', spark = true, k = -85 } = o;
  const c = PAL[p];
  return [
    layer([[`linear-gradient(${c[1]},${c[1]})`]], { blend: 'color', o: tint, hue: true }),
    layer([
      tex && [tx(tex), texSize, mv(4), texMix],
      [metal(deg, p), '320% 320%', mv(k, k * 0.5)],
    ], { blend: sheet, o: so, filter: 'contrast(1.15) saturate(1.1)' }),
    spark && layer([[tx('glitter-fine'), '200px', mv(5)]], { blend: 'color-dodge', o: 0.5, filter: 'brightness(1.2)', mask: `${tx('dust-mask')} calc(50% - var(--hf-px)*9%) calc(50% - var(--hf-py)*9%)/260px`, hue: false }),
    glare(g, 0.75),
  ];
};

const f = (id, name, tags, p, o) => ({ id, name, family: 'foil', tags, base: PAL[p][3], layers: foil(p, o) });

export default [
  f('gold-leaf', 'Gold leaf', ['gold', 'luxury', 'award'], 'gold'),
  f('gold-brushed', 'Brushed gold', ['gold', 'satin', 'lines'], 'gold', { tex: 'brushed', texSize: '300px 200px', texMix: 'overlay', spark: false }),
  f('gold-hammered', 'Hammered gold', ['gold', 'dimpled', 'craft'], 'gold', { tex: 'frost', texSize: '120px', texMix: 'overlay', g: 'spot' }),
  f('gold-antique', 'Antique gold', ['old', 'aged', 'vintage'], 'bronze', { tex: 'leather', texSize: '200px', texMix: 'soft-light', tint: 0.85, so: 0.6 }),
  f('rose-gold', 'Rose gold', ['pink', 'warm', 'jewellery'], 'rosegold'),
  f('champagne', 'Champagne', ['pale gold', 'wedding', 'soft'], 'champagne', { tint: 0.8 }),
  f('copper', 'Copper', ['orange', 'penny', 'warm'], 'copper'),
  f('copper-brushed', 'Brushed copper', ['orange', 'satin'], 'copper', { tex: 'brushed-v', texSize: '200px 300px', texMix: 'overlay', spark: false }),
  f('bronze', 'Bronze', ['medal', 'brown', 'third place'], 'bronze'),
  f('brass', 'Brass', ['yellow', 'instrument', 'vintage'], 'brass'),
  f('silver-leaf', 'Silver leaf', ['silver', 'cool', 'second place'], 'steel'),
  f('silver-brushed', 'Brushed silver', ['steel', 'satin', 'appliance'], 'steel', { tex: 'brushed', texSize: '300px 200px', texMix: 'overlay', spark: false }),
  f('platinum', 'Platinum', ['white metal', 'premium', 'tier'], 'platinum', { tint: 0.85 }),
  f('gunmetal', 'Gunmetal', ['dark', 'grey', 'stealth'], 'gunmetal'),
  f('onyx-foil', 'Onyx foil', ['black', 'dark', 'noir'], 'onyx', { so: 0.85, g: 'spot' }),
  f('ruby-foil', 'Ruby foil', ['red', 'gem'], 'ruby'),
  f('emerald-foil', 'Emerald foil', ['green', 'gem'], 'emerald'),
  f('sapphire-foil', 'Sapphire foil', ['blue', 'gem'], 'sapphire'),
  f('amethyst-foil', 'Amethyst foil', ['purple', 'gem'], 'amethyst'),
  f('jade-foil', 'Jade foil', ['green', 'soft', 'stone'], 'jade', { tint: 0.85 }),
  f('cobalt-foil', 'Cobalt foil', ['blue', 'deep'], 'cobalt'),
  f('blush-foil', 'Blush foil', ['pink', 'sweet'], 'blush'),
  f('teal-foil', 'Teal foil', ['cyan', 'cool'], 'teal'),
  f('lilac-foil', 'Lilac foil', ['lavender', 'soft'], 'lilac', { tint: 0.85 }),
];

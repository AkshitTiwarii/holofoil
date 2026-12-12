// Material: cloth, hide, stone and wood. The surface of the card itself, lit from the side.
import { pal, band, mv, tx, layer, glare, lines, flat, at } from '../kit.js';

const mat = (texs, o = {}) => {
  const { tint, to = 0.5, tb = 'soft-light', sheen = 'wide', so = 0.45, shine, p = 'pearl' } = o;
  // Every texture is blended onto mid grey inside one layer, so the layer only lightens and darkens the card.
  const imgs = texs.map(([name, size, , blend = 'overlay', k = 3]) => [name.includes('gradient') ? name : tx(name), size, mv(k), blend === 'color-dodge' ? 'color-dodge' : blend]);
  const op = Math.min(0.95, Math.max(...texs.map((t) => t[2] ?? 0.5)) + 0.15);
  return [
    tint && layer([[flat(tint)]], { blend: tb, o: to }),
    layer([...imgs, [flat('#808080')]], { blend: 'overlay', o: op, hue: false }),
    shine && layer([[band(112, [...pal(p), ...pal(p)]), '320% 320%', mv(-85, -40)]], { blend: 'soft-light', o: shine }),
    glare(sheen, so),
  ];
};
const f = (id, name, tags, texs, o) => ({ id, name, family: 'material', tags, base: (o && o.tint) || '#4a4a52', layers: mat(texs, o) });
const weave = (g = 4) => [[lines(0, g, 1, 'rgba(255,255,255,.5)', 'rgba(0,0,0,.25)'), null, 0.5], [lines(90, g, 1, 'rgba(255,255,255,.5)', 'rgba(0,0,0,.25)'), null, 0.5]];

export default [
  f('silk', 'Silk', ['smooth cloth', 'sheen', 'scarf'], [['waves-wide', '260px', 0.25, 'soft-light', 8]], { shine: 0.8, p: 'platinum', sheen: 'streak' }),
  f('satin', 'Satin', ['ribbon', 'glossy cloth', 'dress'], [['brushed-v', '200px 300px', 0.2, 'soft-light']], { shine: 0.9, p: 'rosegold', tint: '#c2456b', to: 0.35, sheen: 'streak' }),
  f('velvet', 'Velvet', ['deep', 'soft pile', 'theatre'], [['frost', '200px', 0.3, 'multiply'], ['grain', '200px', 0.35]], { tint: '#5c0f2e', to: 0.6, tb: 'color', sheen: 'edge', so: 0.75 }),
  f('linen', 'Linen', ['woven', 'natural', 'stationery'], [...weave(3), ['grain', '200px', 0.3]], { tint: '#d9d0bd', to: 0.3 }),
  f('canvas', 'Canvas', ['painting', 'coarse weave', 'art'], [...weave(5), ['frost', '200px', 0.25]], { tint: '#cfc6b0', to: 0.25 }),
  f('denim', 'Denim', ['jeans', 'blue twill', 'casual'], [[lines(60, 3, 1, 'rgba(255,255,255,.55)', 'rgba(0,0,0,.2)'), null, 0.55], ['grain', '200px', 0.4]], { tint: '#2f5fa3', to: 0.7, tb: 'color' }),
  f('tweed', 'Tweed', ['wool', 'flecks', 'jacket'], [['crosses', '90px', 0.35], [lines(45, 5, 1.2, 'rgba(255,255,255,.4)', 'rgba(0,0,0,.25)'), null, 0.45], ['grain', '200px', 0.4]], { tint: '#7a6a4f', to: 0.5, tb: 'color' }),
  f('leather', 'Leather', ['hide', 'grain', 'wallet'], [['leather', '180px', 0.55]], { tint: '#6b3f1f', to: 0.6, tb: 'color', sheen: 'spot' }),
  f('black-leather', 'Black leather', ['jacket', 'dark hide'], [['leather', '160px', 0.6]], { tint: '#15151a', to: 0.75, tb: 'multiply', sheen: 'spot', so: 0.6 }),
  f('suede', 'Suede', ['brushed hide', 'matte', 'soft'], [['frost', '160px', 0.3, 'soft-light'], ['grain', '200px', 0.45]], { tint: '#a37a55', to: 0.55, tb: 'color', sheen: 'wide', so: 0.3 }),
  f('snakeskin', 'Snakeskin', ['scales', 'reptile', 'boots'], [['scales', '60px', 0.6], ['camo', '260px', 0.3, 'soft-light']], { tint: '#6f7a4a', to: 0.45, tb: 'color', sheen: 'streak' }),
  f('crocodile', 'Crocodile', ['plates', 'reptile', 'luxury bag'], [['crackle', '150px', 0.65], ['quilt', '150px', 0.3, 'soft-light']], { tint: '#2f4a2a', to: 0.6, tb: 'color', sheen: 'spot' }),
  f('zebra', 'Zebra', ['stripes', 'animal print'], [['zebra', '280px', 0.5, 'hard-light']], { sheen: 'soft' }),
  f('leopard', 'Leopard', ['spots', 'animal print'], [['leopard', '220px', 0.6, 'multiply']], { tint: '#d9a441', to: 0.55, tb: 'color', sheen: 'soft' }),
  f('camouflage', 'Camouflage', ['army', 'patches', 'outdoor'], [['camo', '300px', 0.7, 'hard-light']], { tint: '#5a6b3a', to: 0.6, tb: 'color', sheen: 'wide', so: 0.3 }),
  f('oak', 'Oak', ['wood grain', 'light wood', 'desk'], [['wood', '300px', 0.6]], { tint: '#b8894f', to: 0.65, tb: 'color', sheen: 'streak', so: 0.35 }),
  f('walnut', 'Walnut', ['dark wood', 'grain', 'cabinet'], [['wood', '260px', 0.7, 'multiply']], { tint: '#5a3a22', to: 0.7, tb: 'color', sheen: 'streak', so: 0.4 }),
  f('marble', 'Marble', ['white stone', 'veins', 'counter'], [['veins', '360px', 0.5, 'multiply', 2], ['clouds', '320px', 0.3, 'soft-light']], { tint: '#e6e2da', to: 0.5, sheen: 'gloss', so: 0.5 }),
  f('black-marble', 'Black marble', ['dark stone', 'gold veins', 'lobby'], [['veins', '360px', 0.45, 'overlay', 2]], { tint: '#111114', to: 0.8, tb: 'multiply', sheen: 'gloss', so: 0.5 }),
  f('granite', 'Granite', ['speckled stone', 'grey', 'kitchen'], [['grain', '120px', 0.7], ['frost', '160px', 0.4]], { tint: '#7d7f85', to: 0.5, tb: 'color', sheen: 'gloss', so: 0.4 }),
  f('concrete', 'Concrete', ['raw', 'industrial', 'wall'], [['clouds', '300px', 0.35, 'multiply'], ['grain', '200px', 0.45]], { tint: '#8f9094', to: 0.6, tb: 'color', sheen: 'wide', so: 0.25 }),
  f('paper', 'Paper grain', ['uncoated', 'print', 'tooth'], [['grain', '200px', 0.4], ['frost', '300px', 0.2, 'soft-light']], { sheen: 'wide', so: 0.25 }),
  f('parchment', 'Parchment', ['old paper', 'scroll', 'fantasy'], [['clouds', '300px', 0.35, 'multiply'], ['grain', '200px', 0.35]], { tint: '#d9c08a', to: 0.6, sheen: 'edge', so: 0.5 }),
  f('kraft', 'Kraft paper', ['brown paper', 'parcel', 'eco'], [['brushed', '300px 200px', 0.3, 'soft-light'], ['grain', '160px', 0.5]], { tint: '#b08a5a', to: 0.65, tb: 'color', sheen: 'wide', so: 0.25 }),
];

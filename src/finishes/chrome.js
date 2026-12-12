// Chrome: a mirror that reflects a horizon. Tilt the card and the horizon slides.
import { mv, mvx, mvy, tx, layer, glare, flat } from '../kit.js';

const horizon = (sky, gnd) => `linear-gradient(180deg,${sky[0]} 0%,${sky[1]} 38%,#fff 49.5%,${gnd[0]} 50.5%,${gnd[1]} 78%,${gnd[2] || gnd[1]} 100%)`;
const chrome = (o = {}) => {
  const { sky = ['#3a4658', '#c9d6e6'], gnd = ['#1b1f27', '#8a94a3', '#dfe6ee'], tex, ts = '320px', tm = 'overlay', blend = 'hard-light', o1 = 0.68, tint, g = 'hard', size = '100% 260%', extra } = o;
  return [
    tint && layer([[flat(tint)]], { blend: 'color', o: 0.9, hue: false }),
    layer([tex && [tx(tex), ts, mv(6), tm], [horizon(sky, gnd), size, mvy(-45)]], { blend, o: o1, filter: 'contrast(1.15)' }),
    extra || layer([['linear-gradient(100deg,rgba(255,255,255,0) 30%,rgba(255,255,255,.55) 50%,rgba(255,255,255,0) 70%)', '250% 100%', mvx(-80)]], { blend: 'overlay', o: 0.7, hue: false }),
    glare(g, 0.6),
  ];
};
const f = (id, name, tags, o) => ({ id, name, family: 'chrome', tags, base: '#aeb7c2', layers: chrome(o) });
const weave = 'repeating-conic-gradient(#3a3a3a 0 25%,#0c0c0c 0 50%)';
const plate = 'radial-gradient(ellipse 40% 16% at 50% 50%,#fff 0 60%,#555 100%)';

export default [
  f('chrome', 'Chrome', ['mirror', 'silver', 'car'], { tint: '#9aa6b5' }),
  f('dark-chrome', 'Dark chrome', ['black', 'smoked', 'mirror'], { tint: '#3a3f4a', sky: ['#07080a', '#5c6672'], gnd: ['#000', '#2c313a', '#7d8794'] }),
  f('gold-chrome', 'Gold chrome', ['mirror', 'trophy', 'rich'], { tint: '#d9a520', sky: ['#7a4a05', '#ffe27a'], gnd: ['#3d2400', '#c9920f', '#fff3b0'] }),
  f('rose-chrome', 'Rose chrome', ['pink mirror', 'beauty'], { tint: '#d98c7a', sky: ['#7a3a35', '#ffd9cf'], gnd: ['#3d1a17', '#c97f6e', '#ffe9e2'] }),
  f('ice-chrome', 'Ice chrome', ['pale blue', 'cold mirror'], { tint: '#8fc1d9', sky: ['#1f4a66', '#d6f1ff'], gnd: ['#0b2433', '#6aa7c4', '#e6f8ff'] }),
  f('sunset-chrome', 'Sunset chrome', ['retro', '80s', 'logo'], { sky: ['#2a0f5c', '#ff5fa8'], gnd: ['#3d1400', '#ff9a3d', '#ffe27a'], o1: 0.9 }),
  f('y2k-chrome', 'Y2K chrome', ['bubble', '2000s', 'lilac'], { sky: ['#5a4fb0', '#e6dbff'], gnd: ['#2a2466', '#9a7de0', '#f4eeff'], tex: 'liquid', ts: '380px' }),
  f('mercury', 'Mercury', ['liquid metal', 'blob'], { tint: '#aab3bf', tex: 'liquid', ts: '360px', tm: 'hard-light' }),
  f('molten-gold', 'Molten gold', ['liquid', 'pour', 'hot'], { tint: '#e0a31a', sky: ['#7a4a05', '#ffe27a'], gnd: ['#3d2400', '#c9920f', '#fff3b0'], tex: 'liquid', ts: '340px', tm: 'hard-light' }),
  f('mirror', 'Mirror', ['clean', 'glass', 'bright'], { o1: 0.6, sky: ['#8d99a8', '#eef3f8'], gnd: ['#5c6672', '#b9c3cf', '#f4f7fa'], g: 'gloss' }),
  f('black-mirror', 'Black mirror', ['piano', 'screen', 'deep'], { tint: '#15171c', sky: ['#000', '#3a3f4a'], gnd: ['#000', '#15171c', '#4a505c'], o1: 0.9, g: 'gloss' }),
  f('pewter', 'Pewter', ['dull', 'old', 'soft grey'], { tint: '#8a8f93', tex: 'frost', ts: '260px', tm: 'soft-light', o1: 0.7, g: 'soft' }),
  f('hammered-steel', 'Hammered steel', ['dimples', 'hand made'], { tint: '#8f9aa6', tex: 'leather', ts: '200px', tm: 'hard-light' }),
  f('brushed-steel', 'Brushed steel', ['lines', 'appliance', 'kitchen'], { tint: '#9aa3ad', tex: 'brushed', ts: '300px', tm: 'hard-light', o1: 0.75, g: 'streak' }),
  f('damascus', 'Damascus steel', ['knife', 'layers', 'pattern'], { tint: '#7d8794', tex: 'wood', ts: '300px', tm: 'hard-light', o1: 0.8, g: 'streak' }),
  f('disco-ball', 'Disco ball', ['mirror tiles', 'party'], { tint: '#b9c3cf', tex: 'tiles', ts: '110px', tm: 'hard-light', g: 'hard' }),
  f('diamond-plate', 'Diamond plate', ['tread', 'truck', 'industrial'], { tint: '#9aa3ad', extra: layer([[plate, '34px 34px']], { blend: 'overlay', o: 0.6, hue: false }), o1: 0.7 }),
  f('carbon-fibre', 'Carbon fibre', ['weave', 'racing', 'black'], { tint: '#1c1d21', sky: ['#000', '#4a505c'], gnd: ['#000', '#22252a', '#5c6672'], extra: layer([[weave, '10px 10px']], { blend: 'overlay', o: 0.75, hue: false }), g: 'streak' }),
  f('anodised-red', 'Anodised red', ['aluminium', 'bike part'], { tint: '#c2132b', tex: 'brushed', tm: 'soft-light', sky: ['#4d0510', '#ff8a99'], gnd: ['#2a0208', '#a80f24', '#ffc2ca'], o1: 0.75, g: 'streak' }),
  f('anodised-blue', 'Anodised blue', ['aluminium', 'tool'], { tint: '#1c62b8', tex: 'brushed', tm: 'soft-light', sky: ['#082a52', '#8fc1ff'], gnd: ['#04162b', '#1c62b8', '#cfe6ff'], o1: 0.75, g: 'streak' }),
  f('anodised-green', 'Anodised green', ['aluminium', 'carabiner'], { tint: '#1f9e5a', tex: 'brushed', tm: 'soft-light', sky: ['#0a4a2a', '#9af0c4'], gnd: ['#052616', '#1f9e5a', '#d6ffe9'], o1: 0.75, g: 'streak' }),
  f('anodised-purple', 'Anodised purple', ['aluminium', 'pedal'], { tint: '#7a24c9', tex: 'brushed', tm: 'soft-light', sky: ['#33105a', '#d0a3ff'], gnd: ['#1a082e', '#7a24c9', '#efdcff'], o1: 0.75, g: 'streak' }),
];

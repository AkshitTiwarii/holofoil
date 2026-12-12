// Sparkle: glitter, dust and scattered shapes that twinkle as the light moves.
import { bars, band, shade, mv, tx, layer, glare } from '../kit.js';

const sparkle = (tex, o = {}) => {
  const { p = 'spectrum', ts = '220px', mask = 'dust-mask', ms = '260px', k = 7, deg = 120, space = '12%', filter = 'brightness(1.3) contrast(1.6) saturate(1.2)', blend = 'color-dodge', sheen = true, g = 'soft', mk = 10, o2 = 0.6, tex2, ts2 } = o;
  return [
    layer([
      [tx(tex), ts, mv(k), 'multiply'],
      [bars(deg, p, space), '300% 300%', mv(-120)],
    ], { filter, blend, mask: mask && `${tx(mask)} calc(50% - var(--hf-px)*${mk}%) calc(50% - var(--hf-py)*${mk}%)/${ms}` }),
    layer([
      [tx(tex2 || tex), ts2 || `calc(${ts}*1.6)`, mv(-k * 1.5), 'multiply'],
      [bars(deg + 40, p, space), '300% 300%', mv(90)],
    ], { filter, blend: 'plus-lighter', o: o2 }),
    sheen && layer([[band(115, p), '300% 300%', mv(-60)], [shade(0, 0.5)]], { blend: 'soft-light', o: 0.4, filter: 'saturate(1.4)' }),
    glare(g, 0.7),
  ];
};

const f = (id, name, tags, tex, o) => ({ id, name, family: 'sparkle', tags, base: '#2b2f45', layers: sparkle(tex, o) });

export default [
  f('glitter', 'Glitter', ['sparkle', 'craft', 'party'], 'glitter', { mask: null }),
  f('glitter-fine', 'Fine glitter', ['micro', 'shimmer', 'makeup'], 'glitter-fine', { ts: '180px', mask: null }),
  f('glitter-chunky', 'Chunky glitter', ['flakes', 'festival'], 'glitter-chunk', { ts: '260px', mask: null }),
  f('glitter-rainbow', 'Rainbow glitter', ['colourful', 'confetti dust'], 'glitter-rgb', { mask: null, filter: 'brightness(1.4) contrast(1.4) saturate(1.6)' }),
  f('twinkle', 'Twinkle', ['flicker', 'night sky'], 'glitter'),
  f('stardust', 'Stardust', ['dust', 'magic', 'fine'], 'glitter-fine', { ts: '200px', p: 'ice' }),
  f('gold-dust', 'Gold dust', ['gold', 'luxury', 'sprinkle'], 'glitter', { p: 'gold' }),
  f('diamond-dust', 'Diamond dust', ['white', 'crystal', 'ice'], 'glitter-fine', { p: 'mono', filter: 'brightness(1.6) contrast(1.5)' }),
  f('rose-dust', 'Rose dust', ['pink', 'soft'], 'glitter', { p: 'rose' }),
  f('pixie-dust', 'Pixie dust', ['fairy', 'candy', 'magic'], 'glitter-rgb', { p: 'candy' }),
  f('sparkles', 'Sparkles', ['four point stars', 'shine'], 'sparks', { mask: null, ts: '200px' }),
  f('big-sparkles', 'Big sparkles', ['four point stars', 'bold'], 'sparks-big', { mask: null, ts: '260px', tex2: 'sparks' }),
  f('star-foil', 'Star foil', ['stars', 'reward', 'kids'], 'stars', { mask: null }),
  f('heart-foil', 'Heart foil', ['love', 'valentine'], 'hearts', { mask: null, p: 'rose' }),
  f('confetti-foil', 'Confetti foil', ['party', 'celebration'], 'confetti', { mask: null, p: 'vivid' }),
  f('party-foil', 'Party foil', ['mixed shapes', 'birthday'], 'party', { mask: null, p: 'candy' }),
  f('flake-foil', 'Metal flake', ['car paint', 'hex flakes'], 'flakes', { mask: null, ts: '180px' }),
  f('big-flake', 'Bass boat flake', ['large flakes', 'retro'], 'flakes-big', { mask: null }),
  f('snow-foil', 'Snow foil', ['snowflakes', 'winter'], 'snow', { mask: null, p: 'ice' }),
  f('bubble-foil', 'Bubble foil', ['circles', 'soda', 'fizz'], 'bubbles', { mask: null, p: 'ocean' }),
  f('gem-foil', 'Gem foil', ['diamonds', 'jewels'], 'gems', { mask: null }),
  f('bolt-foil', 'Lightning foil', ['bolts', 'energy'], 'bolts', { mask: null, p: 'citrus' }),
  f('suit-foil', 'Card suit foil', ['spades', 'hearts', 'poker'], 'suits', { mask: null }),
  f('shred-foil', 'Shredded foil', ['triangles', 'scraps'], 'shreds', { mask: null }),
];

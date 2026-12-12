// Etched: fine lines cut into foil. The lines catch a rainbow that turns around the light.
import { bars, conic, mv, tx, layer, glare, lines, rays, ringLines, dots, at } from '../kit.js';

const etched = (pattern, o = {}) => {
  const { p = 'spectrum', size, pos, colour = 'conic', filter = 'brightness(.85) contrast(1.5) saturate(1.1)', blend = 'color-dodge', o1 = 0.9, sheen = 0.28, g = 'soft', extra } = o;
  const col = colour === 'bars' ? [bars(118, p, '9%'), '260% 260%', mv(-90)] : [conic(p, 0, at)];
  const pats = Array.isArray(pattern[0]) ? pattern : [pattern];
  const imgs = pats.map(([img, s, ps, mix], i) => [img, s || size, ps || pos, mix || (i === pats.length - 1 ? 'multiply' : 'screen')]);
  return [
    layer([...imgs, col], { filter, blend, o: o1 }),
    sheen && layer([[conic(p, 90, at)]], { blend: 'soft-light', o: sheen }),
    extra,
    glare(g, 0.55),
  ];
};
const f = (id, name, tags, pattern, o) => ({ id, name, family: 'etched', tags, base: '#2e3140', layers: etched(pattern, o) });
const T = (name, size = '220px', k = 4) => [tx(name), size, mv(k)];

export default [
  f('guilloche', 'Guilloche', ['banknote', 'watch dial', 'fine lines'], T('rosette', '200px')),
  f('guilloche-fine', 'Fine guilloche', ['delicate', 'certificate'], T('rosette-fine', '180px')),
  f('sunburst', 'Sunburst', ['rays', 'watch dial', 'radial'], [rays(3, 1.1, at)], { g: 'spot' }),
  f('sunburst-wide', 'Wide sunburst', ['rays', 'bold', 'poster'], [rays(12, 5, at)], { o1: 0.6, colour: 'bars' }),
  f('lathe', 'Lathe rings', ['concentric', 'turned metal', 'record'], [ringLines(5, 1, at)]),
  f('vinyl', 'Vinyl record', ['grooves', 'music', 'black'], [ringLines(3, 0.8, '50% 50%')], { p: 'steel', sheen: 0.4, g: 'streak' }),
  f('ripple', 'Ripple', ['rings', 'water', 'from the light'], [ringLines(14, 2.2, at)], { p: 'ocean', colour: 'bars' }),
  f('pinstripe', 'Pinstripe', ['vertical lines', 'suit', 'neat'], [lines(90, 6, 1)], { colour: 'bars' }),
  f('hairline', 'Hairline', ['horizontal lines', 'brushed'], [lines(0, 3, 0.8)], { colour: 'bars', p: 'pearl' }),
  f('crosshatch', 'Crosshatch', ['woven lines', 'engraving'], [[lines(45, 6, 1)], [lines(-45, 6, 1)]]),
  f('diamond-cut', 'Diamond cut', ['knurl', 'grip', 'sharp'], [[lines(60, 7, 1.4)], [lines(-60, 7, 1.4)]], { p: 'ice', g: 'hard' }),
  f('herringbone', 'Herringbone', ['zigzag', 'tweed', 'tailored'], [[lines(45, 6, 1.2), '24px 100%'], [lines(-45, 6, 1.2), '24px 100%', '12px 0']], { colour: 'bars', p: 'champagne' }),
  f('engine-turned', 'Engine turned', ['perlage', 'swirls', 'dashboard'], [ringLines(3, 1, '50% 50%'), '26px 26px'], { p: 'steel', sheen: 0.45 }),
  f('halftone', 'Halftone', ['dots', 'print', 'comic'], [dots(34), '9px 9px'], { colour: 'bars', p: 'vivid' }),
  f('micro-dots', 'Micro dots', ['tiny dots', 'grid'], [dots(26), '5px 5px']),
  f('spirograph', 'Spirograph', ['loops', 'geometric', 'toy'], T('spiro', '220px')),
  f('spiro-flower', 'Spiro flower', ['loops', 'petals'], T('spiro-b', '200px'), { p: 'candy' }),
  f('spiro-star', 'Spiro star', ['loops', 'points'], T('spiro-c', '180px'), { p: 'aurora' }),
  f('moire', 'Moire', ['interference', 'optical', 'shimmer'], [[ringLines(5, 1.4, at)], [ringLines(5, 1.4, '50% 50%')]]),
  f('topographic', 'Topographic', ['map lines', 'terrain', 'outdoor'], T('contour', '300px', 6), { p: 'mint' }),
  f('wave-lines', 'Wave lines', ['flow', 'sea', 'calm'], T('waves', '200px'), { p: 'lagoon', colour: 'bars' }),
  f('fine-waves', 'Fine waves', ['flow', 'thin lines'], T('waves-fine', '160px')),
  f('maze', 'Maze', ['labyrinth', 'puzzle', 'geometric'], T('maze', '220px'), { p: 'cyber' }),
  f('circuit', 'Circuit', ['tech', 'board', 'traces'], T('circuit', '240px'), { p: 'aurora', g: 'spot' }),
];

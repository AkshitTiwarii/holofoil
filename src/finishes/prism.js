// Prism: the rainbow is broken up by a cut pattern, the way refractor and cracked ice cards do it.
import { bars, conic, shade, mv, tx, layer, glare } from '../kit.js';

const prism = (tex, o = {}) => {
  const { p = 'spectrum', deg = 125, space = '7%', size = '260% 260%', k = -90, ts = '200px', tk = 5, mix = 'color-burn', filter = 'brightness(.6) contrast(2.1) saturate(.9)', blend = 'color-dodge', g = 'soft', back = 'hard-light', bo = 0.2, ts2, css } = o;
  const img = css || tx(tex);
  return [
    layer([
      [img, ts, mv(tk), mix],
      [bars(deg, p, space), size, mv(k)],
      [shade(0, 0.35)],
    ], { filter, blend }),
    layer([
      [img, ts2 || ts, mv(-tk * 2), 'multiply'],
      [conic(p, 0, 'var(--x) var(--y)'), '100% 100%'],
    ], { filter: 'brightness(.8) contrast(1.8) saturate(1.2)', blend: back, o: bo }),
    glare(g),
  ];
};

const f = (id, name, tags, tex, o) => ({ id, name, family: 'prism', tags, base: '#343a4f', layers: prism(tex, o) });
const studs = 'conic-gradient(from 45deg,#fff 0 25%,#b9b9b9 0 50%,#4a4a4a 0 75%,#8c8c8c 0)';
const checker = 'conic-gradient(#fff 25%,#222 0 50%,#fff 0 75%,#222 0)';

export default [
  f('cracked-ice', 'Cracked ice', ['shards', 'refractor', 'frozen'], 'ice'),
  f('shattered', 'Shattered glass', ['big shards', 'broken'], 'shatter', { ts: '280px' }),
  f('facets', 'Facets', ['gem cut', 'small shards'], 'facets', { ts: '180px' }),
  f('quilted', 'Quilted', ['padded', 'soft squares'], 'quilt', { ts: '220px', mix: 'hard-light' }),
  f('mosaic', 'Mosaic', ['triangles', 'tiles'], 'mosaic', { ts: '170px' }),
  f('pixel-prism', 'Pixel prism', ['squares', '8-bit', 'retro'], 'pixels', { ts: '160px' }),
  f('big-pixel', 'Chunky pixels', ['squares', 'blocks'], 'pixels-big', { ts: '210px', mix: 'hard-light' }),
  f('tile-prism', 'Glass tiles', ['squares', 'bathroom', 'grid'], 'tiles', { ts: '180px' }),
  f('hex-prism', 'Hex prism', ['hexagon', 'cells'], 'hexes', { ts: '150px' }),
  f('honeycomb', 'Honeycomb', ['hexagon', 'bee', 'large'], 'honeycomb', { ts: '170px', p: 'gold', mix: 'hard-light' }),
  f('hex-mesh', 'Hex mesh', ['hexagon', 'wire', 'tech'], 'hex-mesh', { ts: '150px', mix: 'multiply', filter: 'brightness(1.1) contrast(2.6)' }),
  f('cube-prism', 'Cubes', ['isometric', '3d', 'blocks'], 'cubes', { ts: '62px', mix: 'hard-light' }),
  f('studded', 'Pyramid studs', ['punk', 'spikes', 'raised'], null, { css: studs, ts: '26px 26px', mix: 'hard-light' }),
  f('checker-prism', 'Checker prism', ['squares', 'chess', 'race flag'], null, { css: checker, ts: '44px 44px', mix: 'overlay' }),
  f('scale-prism', 'Scales', ['fish', 'dragon', 'mermaid'], 'scales', { ts: '56px', mix: 'hard-light' }),
  f('scale-line', 'Scale lines', ['fish', 'outline'], 'scales-line', { ts: '48px', mix: 'multiply', filter: 'brightness(1.1) contrast(2.4)' }),
  f('crackle', 'Crackle glaze', ['cracks', 'pottery', 'lines'], 'crackle', { ts: '230px', mix: 'multiply', filter: 'brightness(1.2) contrast(2.4)' }),
  f('sequin', 'Sequins', ['discs', 'dress', 'disco'], 'sequins', { ts: '150px', mix: 'hard-light' }),
  f('x-fractor', 'X-fractor', ['checker', 'refractor', 'sports card'], null, { css: checker, ts: '22px 22px', mix: 'soft-light', deg: 90, space: '9%' }),
  f('wave-fractor', 'Wave refractor', ['waves', 'refractor'], 'waves-wide', { ts: '190px', mix: 'multiply', filter: 'brightness(1.1) contrast(2.3)' }),
  f('atomic', 'Atomic refractor', ['bubbles', 'circles'], 'orbs', { ts: '200px', mix: 'hard-light' }),
  f('prizm', 'Silver prism', ['mono', 'clean', 'sports card'], 'facets', { p: 'steel', ts: '240px', mix: 'overlay', filter: 'brightness(.55) contrast(1.8)' }),
  f('camo-prism', 'Camo prism', ['blobs', 'army'], 'camo', { ts: '300px', mix: 'hard-light', p: 'toxic' }),
  f('liquid-prism', 'Liquid prism', ['melted', 'swirl'], 'liquid', { ts: '320px', mix: 'hard-light' }),
];

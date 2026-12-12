// Cosmos: coloured clouds with stars that come and go, the galaxy foil of special edition cards.
import { bars, band, conic, mv, tx, layer, glare, ringLines, at } from '../kit.js';

const cosmos = (o = {}) => {
  const { neb = 'clouds', ns = '340px', p = 'dusk', stars = 'glitter-fine', ss = '200px', sp = 'ice', mask = 'dust-mask', g = 'spot', nk = 8, nb = 'screen', no = 0.75, nf = 'brightness(1.15) contrast(1.35) saturate(1.5)', extra } = o;
  return [
    layer([[tx(neb), ns, mv(nk), 'multiply'], [band(125, p), '320% 320%', mv(-100)]], { filter: nf, blend: nb, o: no }),
    stars && layer([[tx(stars), ss, mv(-5), 'multiply'], [bars(110, sp, '14%'), '300% 300%', mv(110)]], { filter: 'brightness(1.5) contrast(1.4)', blend: 'color-dodge', mask: mask && `${tx(mask)} calc(50% - var(--hf-px)*12%) calc(50% - var(--hf-py)*12%)/280px` }),
    extra,
    glare(g, 0.6),
  ];
};
const ring = (p, gap = 9) => layer([[ringLines(gap, 1.2, at), null, null, 'multiply'], [conic(p, 0, at)]], { blend: 'screen', o: 0.5, filter: 'brightness(1.2)' });
const f = (id, name, tags, o) => ({ id, name, family: 'cosmos', tags, base: '#1b1d33', layers: cosmos(o) });

export default [
  f('galaxy', 'Galaxy', ['space', 'stars', 'purple'], {}),
  f('nebula', 'Nebula', ['space', 'clouds', 'colourful'], { neb: 'nebula', p: 'candy', no: 0.6 }),
  f('deep-space', 'Deep space', ['dark', 'stars', 'quiet'], { p: ['#101a3d', '#2a1b5c', '#0d2b4a', '#3b1f63'], no: 0.6, mask: null }),
  f('milky-way', 'Milky Way', ['band of stars', 'night'], { neb: 'smoke', p: 'ice', stars: 'glitter', ss: '260px', mask: null }),
  f('aurora-sky', 'Aurora sky', ['northern lights', 'green'], { neb: 'liquid', ns: '420px', p: 'aurora', no: 0.55 }),
  f('supernova', 'Supernova', ['burst', 'hot', 'bright'], { p: 'ember', g: 'hard', neb: 'smoke', stars: 'sparks', ss: '220px', mask: null }),
  f('starfield', 'Starfield', ['stars', 'simple'], { p: ['#0f1a3a', '#1a2a5a', '#0f1a3a'], no: 0.4, stars: 'glitter', ss: '280px', mask: null }),
  f('constellation', 'Constellation', ['star shapes', 'sky map'], { p: 'ocean', no: 0.5, stars: 'stars', ss: '230px', mask: null, sp: 'pearl' }),
  f('moonlit', 'Moonlit', ['moons', 'night', 'silver'], { p: 'steel', no: 0.45, stars: 'moons', ss: '230px', mask: null, sp: 'pearl' }),
  f('cosmic-dust', 'Cosmic dust', ['fine', 'haze'], { neb: 'frost', ns: '300px', p: 'violet', stars: 'glitter-fine', ss: '160px' }),
  f('andromeda', 'Andromeda', ['spiral', 'pink and blue'], { neb: 'nebula-b', p: 'vapor', no: 0.55, stars: 'glitter' }),
  f('pulsar', 'Pulsar', ['rings', 'signal'], { p: 'cyber', no: 0.45, extra: ring('cyber') }),
  f('event-horizon', 'Event horizon', ['black hole', 'rings', 'dark'], { p: ['#0a0a12', '#3a1a05', '#0a0a12', '#1a0a2a'], no: 0.7, nb: 'multiply', extra: ring('ember', 6), g: 'edge' }),
  f('solar-flare', 'Solar flare', ['sun', 'orange', 'hot'], { neb: 'veins', ns: '360px', p: 'citrus', nf: 'brightness(1.5) contrast(1.2) saturate(1.6)', stars: 'glitter', sp: 'gold' }),
  f('twilight', 'Twilight', ['dusk', 'calm', 'gradient'], { neb: 'clouds', p: 'sunset', no: 0.5, stars: 'glitter-fine', sp: 'rose' }),
  f('eclipse', 'Eclipse', ['corona', 'dark', 'gold edge'], { p: 'gold', neb: 'smoke', no: 0.45, stars: null, g: 'edge' }),
  f('meteor-shower', 'Meteor shower', ['streaks', 'falling stars'], { p: 'lagoon', no: 0.4, stars: 'drops', ss: '240px', mask: null, g: 'streak' }),
  f('stargazer', 'Stargazer', ['sparkles', 'wonder'], { p: 'violet', no: 0.5, stars: 'sparks', ss: '210px', mask: null, sp: 'candy' }),
  f('ion-storm', 'Ion storm', ['electric', 'teal', 'charged'], { neb: 'veins', ns: '330px', p: 'aurora', nf: 'brightness(1.6) contrast(1.2) saturate(1.5)', stars: 'glitter-fine' }),
  f('stellar-nursery', 'Stellar nursery', ['pastel clouds', 'soft'], { neb: 'nebula', p: 'pastel', no: 0.5, stars: 'glitter-fine', sp: 'pearl' }),
];

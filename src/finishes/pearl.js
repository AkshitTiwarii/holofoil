// Pearl: soft colour that slides across a surface, like the inside of a shell or a film of oil.
import { bars, conic, rings, mv, tx, layer, glare, at } from '../kit.js';

const pearl = (o = {}) => {
  const { p = 'pearl', tex = 'clouds', ts = '320px', mix = 'soft-light', blend = 'soft-light', o1 = 0.95, ring = true, rp, g = 'wide', filter = 'saturate(1.3) contrast(1.1)', b2 = 'color', o2 = 0.35, deg = 125, space = '9%', o3 = 0.3 } = o;
  return [
    layer([[tx(tex), ts, mv(9), mix], [bars(deg, p, space), '280% 280%', mv(-100)]], { filter, blend, o: o1 }),
    ring && layer([[rings(rp || p, '11%', at)]], { blend: b2, o: o2, filter: 'saturate(1.2)' }),
    layer([[conic(p, 0, at)]], { blend: 'overlay', o: o3 }),
    glare(g, 0.55),
  ];
};
const f = (id, name, tags, o) => ({ id, name, family: 'pearl', tags, base: '#d9d6cf', layers: pearl(o) });

export default [
  f('pearl', 'Pearl', ['soft', 'white', 'wedding'], {}),
  f('mother-of-pearl', 'Mother of pearl', ['shell', 'nacre', 'inlay'], { p: 'opal', tex: 'liquid', ts: '380px', o2: 0.45 }),
  f('opal', 'Opal', ['gem', 'milky', 'fire'], { p: 'opal', tex: 'facets', ts: '260px', mix: 'overlay', blend: 'overlay' }),
  f('fire-opal', 'Fire opal', ['gem', 'orange', 'warm'], { p: 'sunset', tex: 'facets', ts: '240px', mix: 'overlay', blend: 'overlay', o2: 0.5 }),
  f('black-opal', 'Black opal', ['gem', 'dark', 'electric'], { p: 'peacock', tex: 'ice', ts: '240px', mix: 'multiply', blend: 'color-dodge', filter: 'brightness(.8) contrast(1.6) saturate(1.5)', o2: 0.5 }),
  f('abalone', 'Abalone', ['paua', 'shell', 'teal and purple'], { p: 'peacock', tex: 'liquid', ts: '300px', mix: 'hard-light', blend: 'hard-light', o1: 0.7, o2: 0.5 }),
  f('oil-slick', 'Oil slick', ['petrol', 'dark rainbow', 'street'], { p: 'oil', tex: 'liquid', ts: '420px', mix: 'overlay', blend: 'hard-light', o1: 0.6, o2: 0.55, g: 'spot' }),
  f('petrol', 'Petrol', ['dark', 'blue green', 'moody'], { p: ['#1d5c6b', '#2a2f7a', '#5a2a7a', '#1d6b4a'], tex: 'smoke', blend: 'hard-light', o1: 0.6, o2: 0.5 }),
  f('soap-bubble', 'Soap bubble', ['thin film', 'clear', 'light'], { p: 'candy', tex: 'clouds', blend: 'overlay', o1: 0.6, o2: 0.4, g: 'gloss' }),
  f('beetle', 'Beetle shell', ['scarab', 'green and purple'], { p: 'beetle', tex: 'frost', ts: '260px', blend: 'hard-light', o1: 0.6, o2: 0.6 }),
  f('bismuth', 'Bismuth', ['crystal', 'steps', 'metal rainbow'], { p: 'bismuth', tex: 'pixels-big', ts: '230px', mix: 'overlay', blend: 'hard-light', o1: 0.65, o2: 0.5 }),
  f('titanium', 'Heated titanium', ['anodised', 'burnt', 'exhaust'], { p: 'titanium', tex: 'brushed', ts: '300px', mix: 'overlay', blend: 'hard-light', o1: 0.65, deg: 90, space: '14%', ring: false }),
  f('moonstone', 'Moonstone', ['gem', 'blue glow', 'calm'], { p: 'ice', tex: 'clouds', o2: 0.5, b2: 'soft-light' }),
  f('labradorite', 'Labradorite', ['gem', 'flash', 'grey blue'], { p: ['#2b3a4a', '#2f7fb3', '#3fbfa8', '#b3a23f', '#2b3a4a'], tex: 'shatter', ts: '300px', mix: 'multiply', blend: 'color-dodge', filter: 'brightness(.75) contrast(1.5) saturate(1.3)', ring: false }),
  f('peacock', 'Peacock', ['feather', 'teal', 'rich'], { p: 'peacock', tex: 'waves-fine', ts: '200px', mix: 'overlay', blend: 'hard-light', o1: 0.55, o2: 0.55 }),
  f('mermaid', 'Mermaid', ['scales', 'sea', 'pastel'], { p: 'lagoon', tex: 'scales', ts: '70px', mix: 'overlay', blend: 'overlay', o1: 0.8, o2: 0.4 }),
  f('unicorn', 'Unicorn', ['pastel', 'sweet', 'kids'], { p: 'pastel', tex: 'clouds', blend: 'overlay', o1: 0.8, o2: 0.45, g: 'soft' }),
  f('chameleon', 'Chameleon paint', ['colour shift', 'car paint'], { p: ['#6a2ad1', '#1fa37a', '#c9a227', '#c2452d'], tex: 'grain', ts: '200px', blend: 'hard-light', o1: 0.6, space: '22%', ring: false, o3: 0.5 }),
  f('dichroic', 'Dichroic glass', ['two colour', 'art glass'], { p: ['#00e5ff', '#ff3df0', '#ffe14d', '#00e5ff'], tex: 'liquid', ts: '360px', mix: 'overlay', blend: 'overlay', o1: 0.75, o2: 0.5, g: 'gloss' }),
  f('satin-pearl', 'Satin pearl', ['low sheen', 'paper', 'invite'], { p: 'pearl', tex: 'brushed', ts: '300px', o1: 0.7, ring: false, o3: 0.2 }),
  f('rose-pearl', 'Rose pearl', ['pink', 'soft', 'beauty'], { p: 'rose', o2: 0.4 }),
  f('golden-pearl', 'Golden pearl', ['warm', 'champagne', 'luxury'], { p: 'champagne', tex: 'clouds', blend: 'overlay', o1: 0.8, o2: 0.3 }),
];

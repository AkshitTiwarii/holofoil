// Glass: coatings without colour. Gloss, varnish, laminate and light falling through a window.
import { mv, mvx, mvy, tx, layer, glare, lines, flat, at } from '../kit.js';

const hi = (img, o = 0.6, blend = 'screen', extra = {}) => layer([Array.isArray(img) ? img : [img]], { blend, o, hue: false, glare: 1, ...extra });
const tex = (name, size, o = 0.4, blend = 'overlay', k = 3) => layer([[tx(name), size, mv(k)]], { blend, o, hue: false });
const pane = 'linear-gradient(160deg,rgba(255,255,255,.5) 0%,rgba(255,255,255,.1) 32%,rgba(255,255,255,0) 32.5%)';
const sweep = (deg = 110, a = 0.6, w = 9) => `linear-gradient(${deg}deg,rgba(255,255,255,0) ${50 - w}%,rgba(255,255,255,${a}) 50%,rgba(255,255,255,0) ${50 + w}%)`;
const f = (id, name, tags, layers) => ({ id, name, family: 'glass', tags, base: '#3a3d4a', layers });

export default [
  f('gloss', 'Gloss', ['shine', 'coated', 'simple'], [hi([sweep(), '300% 300%', mv(-80)], 0.7, 'overlay'), glare('spot', 0.5)]),
  f('high-gloss', 'High gloss', ['wet', 'mirror coat', 'photo paper'], [hi(pane, 0.7), hi([sweep(115, 0.8, 6), '300% 300%', mv(-85)], 0.6), glare('hard', 0.6)]),
  f('matte', 'Matte', ['flat', 'soft', 'no shine'], [tex('grain', '200px', 0.3), layer([[flat('#8a8a8a')]], { blend: 'soft-light', o: 0.35, hue: false }), glare('wide', 0.25)]),
  f('satin', 'Satin laminate', ['low sheen', 'smooth'], [tex('brushed', '300px 200px', 0.18, 'soft-light'), hi([sweep(100, 0.45, 22), '300% 300%', mv(-70)], 0.6, 'soft-light'), glare('wide', 0.35)]),
  f('soft-touch', 'Soft touch', ['velvet coat', 'premium box'], [tex('frost', '240px', 0.18, 'soft-light'), layer([[`radial-gradient(farthest-corner circle at ${at},rgba(255,255,255,.35) 0%,rgba(0,0,0,.35) 110%)`]], { blend: 'soft-light', o: 0.8, hue: false, glare: 1 })]),
  f('spot-uv', 'Spot UV', ['raised gloss', 'pattern', 'business card'], [layer([[tx('hexes'), '120px', mv(2), 'multiply'], [sweep(115, 1, 14), '300% 300%', mv(-85)]], { blend: 'screen', o: 0.55, hue: false }), glare('spot', 0.4)]),
  f('varnish', 'Varnish', ['clear coat', 'warm', 'old print'], [layer([[flat('#c9a24a')]], { blend: 'soft-light', o: 0.3, hue: false }), hi([sweep(105, 0.5, 14), '300% 300%', mv(-75)], 0.6, 'overlay'), glare('soft', 0.4)]),
  f('wet-look', 'Wet look', ['drops', 'rain', 'fresh'], [layer([[tx('drops'), '170px', mv(2)]], { blend: 'overlay', o: 0.55, hue: false }), hi(pane, 0.45), glare('hard', 0.55)]),
  f('frosted-glass', 'Frosted glass', ['blur look', 'privacy', 'soft'], [tex('frost', '200px', 0.55, 'soft-light'), layer([[flat('#fff')]], { blend: 'soft-light', o: 0.35, hue: false }), glare('wide', 0.5)]),
  f('reeded-glass', 'Reeded glass', ['fluted', 'vertical ribs', 'door'], [layer([['repeating-linear-gradient(90deg,rgba(255,255,255,.5) 0,rgba(255,255,255,0) 5px,rgba(0,0,0,.35) 9px,rgba(255,255,255,.5) 10px)', null, mvx(6)]], { blend: 'overlay', o: 0.7, hue: false }), glare('streak', 0.5)]),
  f('lenticular', 'Lenticular', ['ridges', 'flip image', '3D card'], [layer([[lines(90, 3, 1.2), null, mvx(40), 'multiply'], [sweep(90, 1, 30), '300% 100%', mvx(-110)]], { blend: 'screen', o: 0.32, hue: false }), glare('soft', 0.4)]),
  f('bevel', 'Bevelled edge', ['thick glass', 'rim light', 'award'], [layer([['linear-gradient(135deg,rgba(255,255,255,.75),rgba(255,255,255,0) 22%,rgba(0,0,0,0) 78%,rgba(0,0,0,.55))']], { blend: 'overlay', o: 0.9, hue: false }), glare('edge', 0.7)]),
  f('window-light', 'Window light', ['sun patch', 'room', 'calm'], [layer([['linear-gradient(90deg,transparent 48%,rgba(0,0,0,.6) 48% 52%,transparent 52%)', '70% 100%', mv(-30, 0), 'multiply'], ['linear-gradient(0deg,transparent 46%,rgba(0,0,0,.6) 46% 50%,transparent 50%)', '100% 70%', mv(0, -30), 'multiply'], ['linear-gradient(115deg,rgba(0,0,0,1) 18%,rgba(255,240,210,1) 30% 70%,rgba(0,0,0,1) 82%)', '160% 160%', mv(-40)]], { blend: 'soft-light', o: 0.8, hue: false })]),
  f('blinds', 'Blinds', ['shadow stripes', 'noir', 'afternoon'], [layer([['repeating-linear-gradient(172deg,rgba(0,0,0,.6) 0 9px,rgba(255,236,200,.5) 11px 22px,rgba(0,0,0,.6) 24px)', '100% 300%', mvy(-30)]], { blend: 'soft-light', o: 0.85, hue: false }), glare('wide', 0.3)]),
  f('caustics', 'Pool light', ['water', 'ripples of light', 'summer'], [layer([[tx('veins'), '300px', mv(10)]], { blend: 'screen', o: 0.4, hue: false, filter: 'brightness(1.1)' }), layer([[tx('veins'), '380px', mv(-14)]], { blend: 'overlay', o: 0.5, hue: false }), layer([[flat('#3fd0e0')]], { blend: 'soft-light', o: 0.3 })]),
  f('lens-flare', 'Lens flare', ['camera', 'sun', 'bright spot'], [hi(`radial-gradient(circle at ${at},#fff 0,rgba(255,244,214,.7) 6%,rgba(255,200,120,0) 26%)`, 0.9), hi(`radial-gradient(circle at calc(100% - var(--x)) calc(100% - var(--y)),rgba(140,200,255,.6) 0 5%,rgba(140,200,255,0) 6%,rgba(255,150,220,.35) 11%,rgba(255,150,220,0) 13%)`, 0.8), hi([sweep(0, 0.7, 2), '100% 300%', mvy(-100)], 0.5)]),
  f('scratched', 'Scratched sleeve', ['worn', 'used', 'old card'], [layer([[tx('shreds'), '260px', mv(2)]], { blend: 'soft-light', o: 0.5, hue: false }), tex('brushed', '300px 200px', 0.2, 'screen'), glare('soft', 0.5)]),
  f('dusty', 'Dusty', ['aged', 'specks', 'attic'], [layer([[tx('glitter-fine'), '200px']], { blend: 'screen', o: 0.35, hue: false }), tex('grain', '200px', 0.35), layer([[flat('#b9a98a')]], { blend: 'soft-light', o: 0.3, hue: false }), glare('wide', 0.3)]),
  f('ice-glass', 'Ice glass', ['frozen', 'cracked', 'cold'], [tex('ice', '240px', 0.45), layer([[flat('#bfe9ff')]], { blend: 'soft-light', o: 0.4 }), glare('hard', 0.5)]),
  f('bubble-glass', 'Bubble glass', ['bubbles', 'hand blown', 'soda'], [layer([[tx('bubbles'), '200px', mv(4)]], { blend: 'overlay', o: 0.6, hue: false }), hi(pane, 0.35), glare('spot', 0.5)]),
  f('card-sleeve', 'Card sleeve', ['plastic', 'protector', 'collector'], [hi(pane, 0.5), layer([['linear-gradient(90deg,rgba(255,255,255,.35) 0 2%,transparent 4% 96%,rgba(255,255,255,.35) 98%)']], { blend: 'overlay', o: 0.8, hue: false }), glare('streak', 0.55)]),
  f('graded-slab', 'Graded slab', ['acrylic case', 'thick', 'collector'], [layer([['linear-gradient(135deg,rgba(255,255,255,.6),rgba(255,255,255,0) 14%,rgba(0,0,0,0) 86%,rgba(0,0,0,.45))']], { blend: 'overlay', o: 0.9, hue: false }), hi(pane, 0.4), glare('hard', 0.45)]),
];

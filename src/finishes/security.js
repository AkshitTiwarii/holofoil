// Security: the holograms and inks that prove a card, ticket or note is the real one.
import { bars, band, conic, mv, mvx, tx, layer, glare, lines, rays, ringLines, dots, flat, at } from '../kit.js';

const mark = (tex, size, o = {}) => {
  const { p = 'spectrum', k = 5, filter = 'brightness(.9) contrast(1.5) saturate(1.2)', blend = 'color-dodge', op = 0.9, colour } = o;
  return layer([[tx(tex), size, mv(k), 'multiply'], colour || [bars(120, p, '8%'), '260% 260%', mv(-95)]], { filter, blend, o: op });
};
const wash = (p, o = 0.35, blend = 'soft-light') => layer([[band(118, p), '300% 300%', mv(-80)]], { blend, o });
const f = (id, name, tags, layers, base = '#2f3345') => ({ id, name, family: 'security', tags, base, layers });
const thread = () => 'linear-gradient(90deg,#000 0 70%,#fff 71% 75%,#000 76%)';

export default [
  f('hologram-seal', 'Hologram seal', ['sticker', 'authentic', 'round'], [mark('rosette-seal', '160px'), wash('spectrum'), glare('spot', 0.6)]),
  f('banknote', 'Banknote', ['money', 'guilloche', 'engraved'], [mark('rosette', '200px', { p: 'mint', op: 0.8 }), mark('microtext', '200px', { p: 'mint', op: 0.5, k: -4 }), glare('soft', 0.5)]),
  f('passport', 'Passport page', ['travel', 'id', 'fine pattern'], [mark('rosette-fine', '180px', { p: 'ocean' }), mark('waves-fine', '160px', { p: 'rose', op: 0.5, k: -6 }), glare('wide', 0.45)]),
  f('microprint', 'Microprint', ['tiny text', 'document'], [mark('microtext', '220px'), glare('soft', 0.5)]),
  f('authentic', 'Authentic mark', ['original', 'tiny text', 'seal'], [mark('microtext-b', '220px', { p: 'gold' }), wash('gold', 0.3), glare('streak', 0.5)]),
  f('limited-edition', 'Limited edition', ['numbered', 'collector', 'tiny text'], [mark('microtext-c', '240px', { p: 'candy' }), wash('candy', 0.25), glare('spot', 0.55)]),
  f('fingerprint', 'Fingerprint', ['id', 'biometric', 'ridges'], [mark('fingerprint', '200px', { p: 'cyber' }), glare('soft', 0.5)]),
  f('kinegram', 'Kinegram', ['id card', 'moving image', 'rays'], [layer([[rays(6, 3, at), null, null, 'multiply'], [conic('spectrum', 0, at)]], { blend: 'color-dodge', filter: 'brightness(.8) contrast(1.5)', o: 0.8 }), mark('rosette-seal', '150px', { op: 0.6 }), glare('hard', 0.5)]),
  f('id-card', 'ID card overlay', ['laminate', 'licence', 'waves'], [mark('waves', '200px', { p: 'pearl', op: 0.7 }), mark('rosette-seal', '260px', { p: 'opal', op: 0.5, k: -8 }), glare('gloss', 0.5)]),
  f('security-thread', 'Security thread', ['banknote', 'strip', 'metal line'], [layer([[thread(), null, null, 'multiply'], [bars(0, 'spectrum', '6%'), '100% 400%', mv(0, -120)]], { blend: 'color-dodge', filter: 'brightness(1.1) contrast(1.4)' }), mark('microtext', '200px', { op: 0.35 }), glare('soft', 0.45)]),
  f('iris-print', 'Iris print', ['rainbow print', 'two colour blend', 'certificate'], [layer([[lines(0, 4, 1), null, null, 'multiply'], [band(90, ['#2f8f6b', '#2f6fb3', '#8f4fb3', '#b34f6b', '#2f8f6b']), '300% 100%', mvx(-90)]], { blend: 'screen', o: 0.8 }), glare('wide', 0.4)]),
  f('uv-ink', 'UV ink', ['blacklight', 'hidden', 'glow'], [layer([[tx('rosette'), '200px', mv(3), 'multiply'], [flat('#7dffb0')]], { blend: 'screen', o: 0.9, filter: 'brightness(1.2)', hue: true }), layer([[flat('#2a0a66')]], { blend: 'multiply', o: 0.5 }), glare('spot', 0.5)], '#1c1433'),
  f('watermark', 'Watermark', ['paper', 'faint', 'held to light'], [layer([[tx('rosette-seal'), '220px', mv(3)]], { blend: 'soft-light', o: 0.7, hue: false }), layer([[tx('grain'), '200px']], { blend: 'overlay', o: 0.25, hue: false }), glare('wide', 0.5)], '#d8d2c4'),
  f('tax-stamp', 'Tax stamp', ['strip seal', 'bottle', 'official'], [mark('rosette', '120px', { p: 'emerald' }), mark('maze-fine', '160px', { p: 'gold', op: 0.4 }), glare('streak', 0.5)]),
  f('ticket', 'Event ticket', ['concert', 'foil strip', 'entry'], [layer([[tx('stars'), '110px', mv(4), 'screen'], ['linear-gradient(90deg,#000 0 62%,#777 62% 92%,#000 92%)', null, null, 'multiply'], [bars(100, 'vivid', '7%'), '260% 260%', mv(-100)]], { blend: 'color-dodge', filter: 'brightness(1.1) contrast(1.5)' }), glare('streak', 0.5)]),
  f('dot-matrix', 'Dot matrix hologram', ['dots', 'sticker', 'pixel'], [layer([[dots(40), '6px 6px', null, 'multiply'], [conic('spectrum', 0, at)]], { blend: 'color-dodge', filter: 'brightness(.9) contrast(1.6)' }), wash('spectrum', 0.3), glare('soft', 0.5)]),
  f('latent-image', 'Latent image', ['hidden', 'angle', 'appears on tilt'], [layer([[lines(60, 4, 1.4), null, null, 'multiply'], [tx('crowns'), '130px', mv(3), 'multiply'], [bars(120, 'gold', '10%'), '260% 260%', mv(-95)]], { blend: 'color-dodge', filter: 'brightness(1.2) contrast(1.4)' }), glare('soft', 0.45)]),
  f('seal-of-quality', 'Seal of quality', ['gold seal', 'award', 'rays'], [layer([[rays(8, 4, '50% 50%'), null, null, 'multiply'], [conic('gold', 0, at)]], { blend: 'color-dodge', filter: 'brightness(.9) contrast(1.4)', o: 0.8 }), mark('rosette-seal', '180px', { p: 'gold', op: 0.7 }), glare('spot', 0.6)]),
  f('transit-pass', 'Transit pass', ['metro card', 'stripe', 'waves'], [mark('waves-wide', '200px', { p: 'ocean' }), layer([['linear-gradient(180deg,transparent 0 78%,rgba(0,0,0,.75) 78% 90%,transparent 90%)']], { blend: 'multiply', o: 0.8, hue: false }), glare('gloss', 0.45)]),
  f('lottery', 'Scratch panel', ['scratch off', 'silver ink', 'prize'], [layer([[tx('grain'), '200px', null, 'overlay'], [tx('brushed'), '300px 200px', null, 'overlay'], [band(110, 'steel'), '300% 300%', mv(-80)]], { blend: 'hard-light', o: 0.75 }), mark('microtext-c', '240px', { p: 'steel', op: 0.4 }), glare('streak', 0.5)], '#9aa0a8'),
  f('void-pattern', 'Tamper pattern', ['checker', 'warranty', 'broken seal'], [layer([['repeating-conic-gradient(#fff 0 25%,#000 0 50%)', '14px 14px', mv(3), 'multiply'], [bars(120, 'steel', '8%'), '260% 260%', mv(-90)]], { blend: 'color-dodge', o: 0.7, filter: 'brightness(.9) contrast(1.4)' }), glare('soft', 0.5)]),
  f('certificate', 'Certificate border', ['diploma', 'frame', 'guilloche'], [mark('rosette-fine', '90px', { p: 'gold' }), wash('champagne', 0.3), glare('wide', 0.45)], '#d9cfb4'),
];

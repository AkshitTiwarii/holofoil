import { defineFinish } from '../registry.js';
import holo from './holo.js';
import foil from './foil.js';
import prism from './prism.js';
import sparkle from './sparkle.js';
import cosmos from './cosmos.js';
import pearl from './pearl.js';
import chrome from './chrome.js';
import etched from './etched.js';
import security from './security.js';
import glass from './glass.js';
import neon from './neon.js';
import material from './material.js';

export const families = [
  { id: 'holo', name: 'Holo', about: 'Rainbow light split into bars, the finish most people picture on a trading card.' },
  { id: 'foil', name: 'Foil', about: 'Sheets of metal that take over the colour of the card and roll light across it.' },
  { id: 'prism', name: 'Prism', about: 'A rainbow broken up by a cut pattern, as on refractor and cracked ice cards.' },
  { id: 'sparkle', name: 'Sparkle', about: 'Glitter, dust and scattered shapes that twinkle as the light moves.' },
  { id: 'cosmos', name: 'Cosmos', about: 'Coloured clouds and stars that come and go, the galaxy foil of special editions.' },
  { id: 'pearl', name: 'Pearl', about: 'Soft colour that slides over the surface like the inside of a shell or a film of oil.' },
  { id: 'chrome', name: 'Chrome', about: 'Mirrors and liquid metal that reflect a horizon which slides as the card tilts.' },
  { id: 'etched', name: 'Etched', about: 'Fine lines cut into foil that catch a rainbow which turns around the light.' },
  { id: 'security', name: 'Security', about: 'The holograms and inks that prove a card, a ticket or a note is the real one.' },
  { id: 'glass', name: 'Glass', about: 'Coatings without colour: gloss, varnish, laminate and light through a window.' },
  { id: 'neon', name: 'Neon', about: 'Light that seems to come from inside the card: grids, plasma, scanlines and heat.' },
  { id: 'material', name: 'Material', about: 'Cloth, hide, stone and wood. The surface of the card itself, lit from the side.' },
];
for (const f of [...holo, ...foil, ...prism, ...sparkle, ...cosmos, ...pearl, ...chrome, ...etched, ...security, ...glass, ...neon, ...material]) defineFinish(f);

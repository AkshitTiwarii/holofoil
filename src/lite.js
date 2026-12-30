/*! holofoil v0.1.1 | MIT License | https://akshittiwari.cv */
// The runtime without the catalogue. Import the families you want and register them:
//   import { foil, use } from 'holofoil/lite';
//   import holo from 'holofoil/finishes/holo';
//   use(holo);
export { foil, getFoil, enableMotion, ensureFinish, buildCss, DEFAULTS } from './core.js';
export { defineFinish, getFinish, hasFinish, listFinishes, searchFinishes, use } from './registry.js';
export { areaNames } from './css.js';

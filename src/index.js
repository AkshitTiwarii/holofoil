/*! holofoil v0.1.1 | MIT License | https://akshittiwari.cv */
// Holofoil: holographic, foil and other light-reactive finishes for any element.
import './finishes/index.js';
export { foil, getFoil, enableMotion, ensureFinish, buildCss, DEFAULTS } from './core.js';
export { defineFinish, getFinish, hasFinish, listFinishes, searchFinishes, use } from './registry.js';
export { families } from './finishes/index.js';
export { areaNames } from './css.js';

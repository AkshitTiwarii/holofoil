/*! holofoil v0.1.1 | MIT License | https://akshittiwari.cv */
// Svelte: <div use:foil={{ finish: 'galaxy' }}> or <div use:foil={'galaxy'}>. Works in Svelte 3, 4 and 5.
import { foil as mount } from './core.js';
import './finishes/index.js';

const norm = (v) => (typeof v === 'string' ? { finish: v } : v || {});

export const foil = (node, options) => {
  const ctl = mount(node, norm(options));
  return {
    update(next) { ctl.update(norm(next)); },
    destroy() { ctl.destroy(); },
  };
};
export default foil;

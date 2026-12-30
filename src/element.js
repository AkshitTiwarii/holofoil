/*! holofoil v0.1.1 | MIT License | https://akshittiwari.cv */
// <holo-foil finish="galaxy">...</holo-foil>, a custom element that works in plain HTML and in every framework.
import { foil, getFoil, DEFAULTS } from './core.js';
import './finishes/index.js';
import { OPTION_NAMES, readOptions } from './options.js';

const Base = typeof HTMLElement === 'undefined' ? class {} : HTMLElement;

export class HoloFoil extends Base {
  static get observedAttributes() { return OPTION_NAMES; }
  connectedCallback() {
    if (!this.style.display && getComputedStyle(this).display === 'inline') this.style.display = 'inline-block';
    this.controller = foil(this, readOptions(this));
  }
  disconnectedCallback() {
    const c = getFoil(this);
    if (c) c.destroy();
    this.controller = null;
  }
  attributeChangedCallback(name) {
    if (!this.controller) return;
    const o = readOptions(this);
    // An attribute that was removed goes back to its default.
    if (!(name in o)) o[name] = DEFAULTS[name];
    this.controller.update(o);
  }
  /** Point the light yourself, each value from -1 to 1. Call with nothing to hand it back to the pointer. */
  light(x, y, active) { if (this.controller) this.controller.light(x, y, active); }
}

export const register = (tag = 'holo-foil') => {
  if (typeof customElements !== 'undefined' && !customElements.get(tag)) customElements.define(tag, HoloFoil);
};
register();

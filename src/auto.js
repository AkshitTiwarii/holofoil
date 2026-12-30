/*! holofoil v0.1.1 | MIT License | https://akshittiwari.cv */
// Drop-in mode: every element with data-holofoil gets a finish, also elements added later.
//   <div data-holofoil="gold-leaf" data-foil-tilt="8">...</div>
import { foil, getFoil } from './core.js';
import './finishes/index.js';
import { readOptions } from './options.js';

const apply = (el) => {
  const o = readOptions(el, 'data-foil-');
  const name = el.getAttribute('data-holofoil');
  if (name) o.finish = name;
  try { foil(el, o); } catch (e) { console.warn(e.message); }
};
const scan = (root) => {
  if (root.nodeType !== 1 && root.nodeType !== 9) return;
  if (root.nodeType === 1 && root.hasAttribute('data-holofoil')) apply(root);
  for (const el of root.querySelectorAll('[data-holofoil]')) apply(el);
};

export const start = () => {
  if (typeof document === 'undefined') return;
  scan(document);
  new MutationObserver((list) => {
    for (const m of list) {
      if (m.type === 'attributes') { if (m.target.hasAttribute('data-holofoil')) apply(m.target); else { const c = getFoil(m.target); if (c) c.destroy(); } }
      for (const n of m.addedNodes) scan(n);
      for (const n of m.removedNodes) if (n.nodeType === 1) { for (const el of [n, ...n.querySelectorAll('.hf-host')]) { const c = getFoil(el); if (c && !el.isConnected) c.destroy(); } }
    }
  }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-holofoil'] });
};
if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
}

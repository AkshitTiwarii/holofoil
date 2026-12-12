import { layer } from './kit.js';

const map = new Map();
const order = [];

/**
 * Register a finish. Built-in finishes use this, and so can you.
 * A finish needs an id, and one to four layers made with layer() from "holofoil/kit".
 */
export const defineFinish = (def) => {
  if (!def || !def.id || !/^[a-z][a-z0-9-]*$/.test(def.id)) throw new Error('A finish needs an id made of lowercase letters, digits and dashes.');
  const layers = (def.layers || []).filter(Boolean).map((l) => (l.images ? l : layer(l)));
  if (!layers.length || layers.length > 4) throw new Error(`Finish "${def.id}" needs between one and four layers.`);
  const f = { name: def.id, family: 'custom', tags: [], base: '#23262f', ...def, layers };
  if (!map.has(f.id)) order.push(f.id);
  map.set(f.id, f);
  return f;
};
export const getFinish = (id) => map.get(id);
export const hasFinish = (id) => map.has(id);
/** Every registered finish, in catalogue order. */
export const listFinishes = () => order.map((id) => map.get(id));
/** Register whole families at once: use(holo, foil) with lists imported from "holofoil/finishes/...". */
export const use = (...lists) => { for (const l of lists.flat()) defineFinish(l); };
/** Finishes whose id, name, family or tags contain every word of the query. */
export const searchFinishes = (query = '') => {
  const words = String(query).toLowerCase().split(/\s+/).filter(Boolean);
  return listFinishes().filter((f) => { const hay = `${f.id} ${f.name} ${f.family} ${f.tags.join(' ')}`.toLowerCase(); return words.every((w) => hay.includes(w)); });
};

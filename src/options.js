// Reads options from HTML attributes, shared by the custom element and by holofoil/auto.
const NUM = ['intensity', 'glare', 'tilt', 'scale', 'rest', 'hue', 'perspective', 'ease'];
const BOOL = ['solid', 'under', 'gyro', 'reverse'];
const STR = ['finish', 'idle', 'area', 'mask', 'base'];
export const OPTION_NAMES = [...STR, ...NUM, ...BOOL, 'light'];

/** Options from attributes. prefix is "" for <holo-foil> and "data-foil-" for plain elements. */
export const readOptions = (el, prefix = '') => {
  const o = {};
  const get = (k) => el.getAttribute(prefix + k);
  for (const k of STR) { const v = get(k); if (v != null && v !== '') o[k] = v; }
  for (const k of NUM) { const v = get(k); if (v != null && v !== '' && !Number.isNaN(Number(v))) o[k] = Number(v); }
  for (const k of BOOL) { const v = get(k); if (v != null) o[k] = v !== 'false'; }
  const l = get('light');
  if (l) { const p = l.split(/[\s,]+/).map(Number); if (p.length === 2 && p.every((n) => !Number.isNaN(n))) o.light = p; }
  return o;
};

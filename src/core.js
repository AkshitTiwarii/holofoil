import { baseCss, areaCss, finishRules, textureRule, texturesIn, areaNames } from './css.js';
import { getFinish, listFinishes } from './registry.js';

const hasDom = typeof document !== 'undefined';
const sheets = new WeakMap(); // root -> { el, done:Set }

const sheetFor = (root) => {
  let s = sheets.get(root);
  if (s && s.el.isConnected) return s;
  const el = document.createElement('style');
  el.setAttribute('data-holofoil', '');
  el.textContent = baseCss + areaCss;
  (root === document ? document.head : root).appendChild(el);
  s = { el, done: new Set() };
  sheets.set(root, s);
  return s;
};

/** Make sure the CSS of a finish is present in the document (or in a shadow root). */
export const ensureFinish = (id, root = document) => {
  const f = getFinish(id);
  if (!f) throw new Error(`Holofoil has no finish named "${id}". Call listFinishes() to see the names.`);
  if (!hasDom) return f;
  const s = sheetFor(root);
  if (s.done.has('f:' + id)) return f;
  const rules = finishRules(f);
  let css = '';
  for (const t of texturesIn(rules)) if (!s.done.has('t:' + t)) { s.done.add('t:' + t); css += textureRule(t); }
  s.done.add('f:' + id);
  s.el.appendChild(document.createTextNode(css + rules));
  return f;
};

export const DEFAULTS = {
  finish: 'holo',
  intensity: 1, // strength of the finish, 0 to 2
  glare: 1, // strength of the highlight, 0 to 2
  tilt: 14, // degrees of 3D tilt, 0 turns it off
  scale: 1.03, // size on hover
  rest: 0.55, // how visible the finish is when nobody touches it, 0 to 1
  light: [-0.35, -0.5], // where the light sits at rest, each from -1 to 1
  idle: 'none', // none, sway, orbit, sweep or breathe
  hue: 0, // degrees to rotate every colour of the finish
  area: 'all', // where the finish goes: all, frame, window, top, bottom, band, stripe, corner, circle, seal, fade, vignette
  mask: '', // or your own CSS mask value, for spot foil
  solid: false, // paint the finish as an opaque sheet instead of blending it into what is underneath
  base: '', // sheet colour for solid, defaults to what suits the finish
  under: false, // put the finish behind the content
  perspective: 900,
  ease: 0.14, // how quickly the light follows the pointer, 0 to 1
  gyro: false, // follow the tilt of a phone once enableMotion() has been allowed
  reverse: false, // tilt away from the pointer instead of toward it
};

const live = new Set();
let raf = 0;
let last = 0;
let motion = null; // {x,y} from the device, or null
const reduce = hasDom && typeof matchMedia === 'function' ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };

const IDLE = {
  sway: (t) => [Math.sin(t * 0.9) * 0.62, Math.cos(t * 0.7) * 0.42],
  orbit: (t) => [Math.cos(t * 0.8) * 0.7, Math.sin(t * 0.8) * 0.7],
  sweep: (t) => { const p = (t * 0.35) % 2; return [p < 1.2 ? -1.1 + (p / 1.2) * 2.2 : 1.1 - ((p - 1.2) / 0.8) * 2.2, -0.2]; },
  breathe: (t) => [-0.3 + Math.sin(t * 0.5) * 0.25, -0.4 + Math.sin(t * 0.8) * 0.3],
};

const frame = (now) => {
  raf = 0;
  const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
  last = now;
  for (const c of live) c._step(now / 1000, dt);
  if (live.size) raf = requestAnimationFrame(frame);
};
const wake = (c) => {
  live.add(c);
  if (!raf && hasDom) { last = performance.now(); raf = requestAnimationFrame(frame); }
};

class Foil {
  constructor(el, opts) {
    this.el = el;
    this.o = { ...DEFAULTS };
    this.cur = { x: 0, y: 0, a: 0 };
    this.to = { x: 0, y: 0, a: 0 };
    this.hover = false;
    this.seen = true;
    this.t0 = Math.random() * 20;
    this.root = el.getRootNode && el.getRootNode() instanceof ShadowRoot ? el.getRootNode() : document;
    el.classList.add('hf-host');
    let fx = el.querySelector(':scope > .hf');
    this.ownFx = !fx;
    if (!fx) {
      fx = document.createElement('span');
      fx.className = 'hf';
      fx.setAttribute('aria-hidden', 'true');
      fx.innerHTML = '<i></i><i></i><i></i><i></i>';
      el.appendChild(fx);
    }
    this.fx = fx;
    this._enter = (e) => { if (e.pointerType === 'touch' && e.type === 'pointerenter') return; this.hover = true; this.rect = null; this._move(e); };
    this._move = (e) => {
      if (!this.hover) return;
      if (!this.rect) this.rect = el.getBoundingClientRect();
      const r = this.rect;
      this.to.x = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
      this.to.y = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
      this.to.a = 1;
      wake(this);
    };
    this._leave = () => { this.hover = false; this.rect = null; wake(this); };
    el.addEventListener('pointerenter', this._enter);
    el.addEventListener('pointerdown', this._enter);
    el.addEventListener('pointermove', this._move);
    el.addEventListener('pointerleave', this._leave);
    el.addEventListener('pointercancel', this._leave);
    if (typeof IntersectionObserver === 'function') {
      this.io = new IntersectionObserver((es) => { this.seen = es[es.length - 1].isIntersecting; if (this.seen) wake(this); });
      this.io.observe(el);
    }
    this.update(opts || {});
  }

  /** Change any option. Options you leave out keep their value. */
  update(opts) {
    const o = Object.assign(this.o, opts);
    const { el, fx } = this;
    const f = ensureFinish(o.finish, this.root === document ? document : this.root);
    fx.className = `hf hf-${f.id}${o.solid ? ' hf-solid' : ''}${o.under ? ' hf-under' : ''}${o.area && o.area !== 'all' && areaNames.includes(o.area) ? ` hf-area-${o.area}` : ''}`;
    fx.style.cssText = o.mask ? `-webkit-mask:${o.mask};mask:${o.mask}` : '';
    if (o.solid && o.base) fx.style.setProperty('--hf-base', o.base);
    if (o.under && fx !== el.firstElementChild) el.insertBefore(fx, el.firstChild);
    else if (!o.under && this.ownFx && fx !== el.lastElementChild) el.appendChild(fx);
    el.classList.toggle('hf-tilt', o.tilt > 0);
    const st = el.style;
    st.setProperty('--hf-k', o.intensity);
    st.setProperty('--hf-glare', o.glare);
    st.setProperty('--hf-rest', o.rest);
    st.setProperty('--hf-hue', `${o.hue}deg`);
    st.setProperty('--hf-persp', `${o.perspective}px`);
    this._write(true);
    wake(this);
    return this;
  }

  /** Point the light yourself. x and y run from -1 to 1. Pass nothing to hand control back to the pointer. */
  light(x, y, active = 1) {
    if (x == null) { this.manual = false; } else { this.manual = true; this.to.x = x; this.to.y = y; this.to.a = active; }
    wake(this);
    return this;
  }

  _step(t, dt) {
    const o = this.o;
    const idle = !this.hover && !this.manual && o.idle !== 'none' && IDLE[o.idle] && this.seen && !reduce.matches;
    if (this.hover || this.manual) { /* target already set */ } else if (o.gyro && motion) {
      this.to.x = motion.x; this.to.y = motion.y; this.to.a = 1;
    } else if (idle) {
      const p = IDLE[o.idle](t + this.t0);
      this.to.x = p[0]; this.to.y = p[1]; this.to.a = 0.8;
    } else { this.to.x = o.light[0]; this.to.y = o.light[1]; this.to.a = 0; }
    const k = 1 - Math.pow(1 - Math.min(0.95, o.ease), dt * 60);
    const c = this.cur, g = this.to;
    c.x += (g.x - c.x) * k; c.y += (g.y - c.y) * k; c.a += (g.a - c.a) * k;
    this._write();
    const still = Math.abs(g.x - c.x) + Math.abs(g.y - c.y) + Math.abs(g.a - c.a) < 0.002;
    if (still && !idle && !(o.gyro && motion)) { c.x = g.x; c.y = g.y; c.a = g.a; this._write(); live.delete(this); }
    if (!this.seen) live.delete(this);
  }

  _write() {
    const { x, y, a } = this.cur;
    const o = this.o, st = this.el.style;
    st.setProperty('--hf-px', x.toFixed(3));
    st.setProperty('--hf-py', y.toFixed(3));
    st.setProperty('--hf-d', Math.min(1, Math.hypot(x, y)).toFixed(3));
    st.setProperty('--hf-o', a.toFixed(3));
    if (o.tilt > 0) {
      const dir = o.reverse ? -1 : 1;
      // The tilt eases in with activity so a card at rest lies flat even though its light is off centre.
      st.setProperty('--hf-rx', (-y * o.tilt * a * dir).toFixed(2));
      st.setProperty('--hf-ry', (x * o.tilt * a * dir).toFixed(2));
      st.setProperty('--hf-s', (1 + (o.scale - 1) * a).toFixed(4));
    }
  }

  /** Remove the finish and every listener. */
  destroy() {
    const { el } = this;
    live.delete(this);
    if (this.io) this.io.disconnect();
    el.removeEventListener('pointerenter', this._enter);
    el.removeEventListener('pointerdown', this._enter);
    el.removeEventListener('pointermove', this._move);
    el.removeEventListener('pointerleave', this._leave);
    el.removeEventListener('pointercancel', this._leave);
    if (this.ownFx) this.fx.remove();
    el.classList.remove('hf-host', 'hf-tilt');
    for (const p of ['--hf-k', '--hf-glare', '--hf-rest', '--hf-hue', '--hf-persp', '--hf-px', '--hf-py', '--hf-d', '--hf-o', '--hf-rx', '--hf-ry', '--hf-s']) el.style.removeProperty(p);
    instances.delete(el);
  }
}

const instances = new WeakMap();

/**
 * Put a finish on an element.
 *   foil(document.querySelector('.card'), { finish: 'cosmos' })
 * Calling it again on the same element updates the options. It returns a controller with
 * update(options), light(x, y) and destroy().
 * @see https://akshittiwari.cv
 * @author Akshit Tiwari
 */
export const foil = (el, opts) => {
  if (!hasDom) return null;
  if (typeof el === 'string') el = document.querySelector(el);
  if (!el) throw new Error('foil() needs an element or a selector that matches one.');
  if (typeof opts === 'string') opts = { finish: opts };
  const have = instances.get(el);
  if (have) return have.update(opts || {});
  const f = new Foil(el, opts);
  instances.set(el, f);
  return f;
};
export const getFoil = (el) => instances.get(el);

/**
 * Let cards with gyro: true follow the tilt of the phone. Call it from a tap or click,
 * because iOS only asks for permission after a touch. Resolves to true when motion is flowing.
 */
export const enableMotion = async () => {
  if (!hasDom || typeof DeviceOrientationEvent === 'undefined') return false;
  try {
    if (typeof DeviceOrientationEvent.requestPermission === 'function') {
      if ((await DeviceOrientationEvent.requestPermission()) !== 'granted') return false;
    }
  } catch { return false; }
  let zero = null;
  addEventListener('deviceorientation', (e) => {
    if (e.beta == null || e.gamma == null) return;
    if (!zero) zero = { b: e.beta, g: e.gamma };
    motion = { x: Math.max(-1, Math.min(1, (e.gamma - zero.g) / 28)), y: Math.max(-1, Math.min(1, (e.beta - zero.b) / 28)) };
    for (const el of document.querySelectorAll('.hf-host')) { const c = instances.get(el); if (c && c.o.gyro) wake(c); }
  });
  return true;
};

/** A <style> string for server rendering or for a build step: the listed finishes, or all of them. */
export { buildCss } from './css.js';
export { listFinishes, getFinish };

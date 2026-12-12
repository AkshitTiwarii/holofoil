import { textureUrl } from './textures.js';
import { getFinish, listFinishes } from './registry.js';

/** The rules every finish shares. */
export const baseCss = `
@property --hf-px{syntax:"<number>";inherits:true;initial-value:0}
@property --hf-py{syntax:"<number>";inherits:true;initial-value:0}
@property --hf-o{syntax:"<number>";inherits:true;initial-value:0}
@property --hf-d{syntax:"<number>";inherits:true;initial-value:0}
.hf-host{position:relative;isolation:isolate;--hf-k:1;--hf-glare:1;--hf-rest:.55;--hf-hue:0deg;--hf-s:1;--hf-rx:0;--hf-ry:0;--hf-persp:900px}
.hf-host.hf-tilt{transform:perspective(var(--hf-persp)) rotateX(calc(var(--hf-rx)*1deg)) rotateY(calc(var(--hf-ry)*1deg)) scale(var(--hf-s));transform-style:preserve-3d;will-change:transform}
.hf{position:absolute;inset:0;margin:0;border-radius:inherit;overflow:hidden;pointer-events:none;display:block;-webkit-user-select:none;user-select:none;
--x:calc(50% + var(--hf-px)*50%);--y:calc(50% + var(--hf-py)*50%);
--on:calc((var(--hf-rest) + (1 - var(--hf-rest))*var(--hf-o))*var(--hf-k));
--gl:calc((var(--hf-rest)*.6 + (1 - var(--hf-rest)*.6)*var(--hf-o))*var(--hf-glare))}
.hf>i{position:absolute;inset:0;display:block;border-radius:inherit;background-repeat:repeat;pointer-events:none}
.hf.hf-solid{background:var(--hf-base,#2a2d3a)}
.hf.hf-under{z-index:-1}
.hf-auto{animation:hf-auto 7s ease-in-out infinite;--hf-o:.85}
@keyframes hf-auto{0%,100%{--hf-px:-.7;--hf-py:-.45;--hf-d:.83}25%{--hf-px:.55;--hf-py:-.6;--hf-d:.81}50%{--hf-px:.7;--hf-py:.5;--hf-d:.86}75%{--hf-px:-.5;--hf-py:.6;--hf-d:.78}}
@keyframes hf-pan{to{background-position:var(--hf-pan,200% 0)}}
@keyframes hf-pulse{50%{opacity:calc(var(--on)*.35)}}
@keyframes hf-flick{0%,19%,22%,62%,64%,100%{opacity:var(--on)}20%,21%,63%{opacity:calc(var(--on)*.3)}}
@keyframes hf-turn{to{transform:rotate(1turn)}}
@media (prefers-reduced-motion:reduce){.hf-auto,.hf>i{animation:none!important}}
`.trim().replace(/\n/g, '');

const AREAS = {
  frame: 'linear-gradient(#000 0 0) top/100% 7% no-repeat,linear-gradient(#000 0 0) bottom/100% 7% no-repeat,linear-gradient(#000 0 0) left/5% 100% no-repeat,linear-gradient(#000 0 0) right/5% 100% no-repeat',
  window: 'linear-gradient(#000 0 0) 50% 16%/86% 44% no-repeat',
  top: 'linear-gradient(#000 0 0) top/100% 50% no-repeat',
  bottom: 'linear-gradient(#000 0 0) bottom/100% 50% no-repeat',
  left: 'linear-gradient(#000 0 0) left/50% 100% no-repeat',
  right: 'linear-gradient(#000 0 0) right/50% 100% no-repeat',
  band: 'linear-gradient(#000 0 0) 50% 50%/100% 26% no-repeat',
  stripe: 'linear-gradient(115deg,transparent 38%,#000 38% 62%,transparent 62%)',
  corner: 'linear-gradient(135deg,#000 0 30%,transparent 30%)',
  circle: 'radial-gradient(circle at 50% 42%,#000 0 34%,transparent 34.5%)',
  seal: 'radial-gradient(circle at 82% 82%,#000 0 13%,transparent 13.5%)',
  fade: 'linear-gradient(180deg,transparent 0%,#000 70%)',
  vignette: 'radial-gradient(farthest-corner circle at 50% 50%,transparent 35%,#000 100%)',
};
/** Names of the built-in areas a finish can be limited to. */
export const areaNames = ['all', ...Object.keys(AREAS)];
export const areaCss = Object.entries(AREAS).map(([k, v]) => `.hf-area-${k}{-webkit-mask:${v};mask:${v}}`).join('');

const texturesIn = (css) => [...new Set([...css.matchAll(/--hf-t-([a-z0-9-]+)/g)].map((m) => m[1]))];

const layerCss = (l) => {
  const im = l.images;
  let out = `background-image:${im.map((i) => i[0]).join(',')};`;
  if (im.some((i) => i[1])) out += `background-size:${im.map((i) => i[1] || 'auto').join(',')};`;
  if (im.some((i) => i[2])) out += `background-position:${im.map((i) => i[2] || '50% 50%').join(',')};`;
  if (im.some((i) => i[3])) out += `background-blend-mode:${im.map((i) => i[3] || 'normal').join(',')};`;
  const f = `${l.hue ? 'hue-rotate(var(--hf-hue)) ' : ''}${l.filter || ''}`.trim();
  if (f) out += `filter:${f};`;
  out += `mix-blend-mode:${l.blend};`;
  out += `opacity:calc(var(${l.glare ? '--gl' : '--on'})*${l.o});`;
  if (l.mask) out += `-webkit-mask:${l.mask};mask:${l.mask};`;
  if (l.anim) out += `animation:${l.anim};`;
  if (l.extra) out += l.extra;
  return out;
};

/** The CSS of one finish, without the shared base rules and without its textures. */
export const finishRules = (f) => f.layers.map((l, i) => `.hf-${f.id}>i:nth-child(${i + 1}){${layerCss(l)}}`).join('') + (f.base ? `.hf-${f.id}.hf-solid{background:var(--hf-base,${f.base})}` : '');

export const textureRule = (name) => `.hf{--hf-t-${name}:${textureUrl(name)}}`;

/** Everything a page needs for the given finishes: base rules, textures, areas and the finishes themselves. */
export const buildCss = (list, { base = true, areas = true } = {}) => {
  const rules = (list || listFinishes()).map((f) => (typeof f === 'string' ? getFinish(f) : f)).map((f, i) => {
    if (!f) throw new Error(`Holofoil has no finish named "${list[i]}".`);
    return finishRules(f);
  }).join('');
  const tex = texturesIn(rules).map(textureRule).join('');
  return (base ? baseCss : '') + (areas ? areaCss : '') + tex + rules;
};
export { texturesIn };

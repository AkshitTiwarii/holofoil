import type { DefineComponent, ObjectDirective, Plugin } from 'vue';
import type { FoilOptions } from './index.js';
export const vFoil: ObjectDirective<HTMLElement, FoilOptions | string>;
export const Holofoil: DefineComponent<FoilOptions & { as?: string }>;
export const HolofoilPlugin: Plugin;
export default HolofoilPlugin;

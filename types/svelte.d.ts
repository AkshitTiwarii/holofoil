import type { FoilOptions } from './index.js';
export function foil(node: HTMLElement, options?: FoilOptions | string): { update(options?: FoilOptions | string): void; destroy(): void };
export default foil;

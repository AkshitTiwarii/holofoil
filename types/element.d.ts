import type { FoilController } from './index.js';
export class HoloFoil extends HTMLElement {
  controller: FoilController | null;
  light(x?: number, y?: number, active?: number): void;
}
export function register(tag?: string): void;
declare global { interface HTMLElementTagNameMap { 'holo-foil': HoloFoil } }

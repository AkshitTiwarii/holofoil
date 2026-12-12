import type { Layer, LayerImage } from './index.js';
export const PAL: Record<string, string[]>;
export function pal(p: string | string[]): string[];
export function bars(deg: number, p: string | string[], space?: string): string;
export function band(deg: number, p: string | string[]): string;
export function conic(p: string | string[], from?: number, at?: string): string;
export function rconic(p: string | string[], step?: string, from?: number, at?: string): string;
export function rings(p: string | string[], space?: string, at?: string): string;
export function stripes(deg: number, a: string, b: string, wa?: string, wb?: string): string;
export function scan(deg: number, gap?: number, dark?: string): string;
export function metal(deg: number, p: string | string[]): string;
export function lines(deg: number, gap?: number, w?: number, a?: string, b?: string): string;
export function rays(n?: number, w?: number, c?: string, a?: string, b?: string): string;
export function ringLines(gap?: number, w?: number, c?: string, a?: string, b?: string): string;
export function dots(r?: number, a?: string, b?: string): string;
export function flat(colour: string): string;
/** The position of the light, for use inside a gradient. */
export const at: string;
export function mv(kx: number, ky?: number): string;
export function mvx(kx: number, y?: string): string;
export function mvy(ky: number, x?: string): string;
/** A built-in texture by name, such as "glitter" or "hexes". */
export function tx(name: string): string;
export function shade(a?: number, b?: number): string;
export function spot(a?: number, b?: number, reach?: number): string;
export function layer(images: Array<LayerImage | null | false | undefined>, options?: Partial<Omit<Layer, 'images'>>): Layer;
export function glare(kind?: 'soft' | 'spot' | 'hard' | 'streak' | 'wide' | 'gloss' | 'edge' | 'none', opacity?: number): Layer | null;
export const textureNames: string[];

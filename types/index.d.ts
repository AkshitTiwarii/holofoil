export type Idle = 'none' | 'sway' | 'orbit' | 'sweep' | 'breathe';
export type Area = 'all' | 'frame' | 'window' | 'top' | 'bottom' | 'left' | 'right' | 'band' | 'stripe' | 'corner' | 'circle' | 'seal' | 'fade' | 'vignette';
export type Family = 'holo' | 'foil' | 'prism' | 'sparkle' | 'cosmos' | 'pearl' | 'chrome' | 'etched' | 'security' | 'glass' | 'neon' | 'material' | 'custom';

export interface FoilOptions {
  /** Name of the finish. Run `npx holofoil list` or call listFinishes() to see them all. */
  finish?: string;
  /** Strength of the finish, from 0 to 2. */
  intensity?: number;
  /** Strength of the highlight, from 0 to 2. */
  glare?: number;
  /** Degrees of 3D tilt. 0 turns the tilt off. */
  tilt?: number;
  /** Size of the element while the pointer is on it. */
  scale?: number;
  /** How visible the finish is while nobody touches it, from 0 to 1. */
  rest?: number;
  /** Where the light sits at rest. Each value runs from -1 to 1. */
  light?: [number, number];
  /** Movement while nobody touches the element. */
  idle?: Idle;
  /** Degrees to rotate every colour of the finish. */
  hue?: number;
  /** The part of the element that carries the finish. */
  area?: Area;
  /** Your own CSS mask value, for spot foil in any shape. */
  mask?: string;
  /** Paint the finish as an opaque sheet instead of blending it into the content. */
  solid?: boolean;
  /** Sheet colour for solid. */
  base?: string;
  /** Put the finish behind the content. */
  under?: boolean;
  perspective?: number;
  /** How quickly the light follows the pointer, from 0 to 1. */
  ease?: number;
  /** Follow the tilt of a phone once enableMotion() has been allowed. */
  gyro?: boolean;
  /** Tilt away from the pointer. */
  reverse?: boolean;
}

export interface FoilController {
  readonly el: HTMLElement;
  update(options: FoilOptions): FoilController;
  /** Point the light yourself. Call with no arguments to hand it back to the pointer. */
  light(x?: number, y?: number, active?: number): FoilController;
  destroy(): void;
}

export type LayerImage = [image: string, size?: string | null, position?: string | null, blend?: string | null];
export interface Layer {
  images: LayerImage[];
  blend: string;
  filter: string;
  o: number;
  hue: boolean;
  mask?: string;
  glare?: 1;
}
export interface Finish {
  id: string;
  name: string;
  family: Family;
  tags: string[];
  base: string;
  layers: Layer[];
}
export interface FamilyInfo { id: Family; name: string; about: string }

/** Give a card a holographic finish that follows the pointer.
 * @see https://akshittiwari.cv
 * @author Akshit Tiwari
 */
export function foil(target: Element | string, options?: FoilOptions | string): FoilController;
export function getFoil(el: Element): FoilController | undefined;
export function enableMotion(): Promise<boolean>;
export function ensureFinish(id: string, root?: Document | ShadowRoot): Finish;
export function buildCss(finishes?: Array<string | Finish>, options?: { base?: boolean; areas?: boolean }): string;
export function defineFinish(def: Partial<Finish> & { id: string; layers: Array<Layer | LayerImage[] | null | false | undefined> }): Finish;
export function getFinish(id: string): Finish | undefined;
export function hasFinish(id: string): boolean;
export function listFinishes(): Finish[];
export function searchFinishes(query: string): Finish[];
export function use(...lists: Array<Finish | Finish[]>): void;
export const families: FamilyInfo[];
export const areaNames: Area[];
export const DEFAULTS: Required<FoilOptions>;

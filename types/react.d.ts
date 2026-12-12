import type { ElementType, ForwardRefExoticComponent, HTMLAttributes, MutableRefObject, ReactNode, RefAttributes, RefObject } from 'react';
import type { FoilController, FoilOptions } from './index.js';
export interface HolofoilProps extends FoilOptions, Omit<HTMLAttributes<HTMLElement>, keyof FoilOptions> { as?: ElementType; children?: ReactNode; [prop: string]: unknown }
export const Holofoil: ForwardRefExoticComponent<HolofoilProps & RefAttributes<HTMLElement>>;
export function useFoil(ref: RefObject<HTMLElement | null>, options?: FoilOptions): MutableRefObject<FoilController | null>;
export default Holofoil;

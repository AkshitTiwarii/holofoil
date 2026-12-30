/*! holofoil v0.1.1 | MIT License | https://akshittiwari.cv */
// React: <Holofoil finish="galaxy" className="card">...</Holofoil> or the useFoil() hook.
import { createElement, forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import { foil } from './core.js';
import './finishes/index.js';
import { OPTION_NAMES } from './options.js';

const split = (props) => {
  const opts = {}, rest = {};
  for (const k in props) (OPTION_NAMES.includes(k) ? opts : rest)[k] = props[k];
  return [opts, rest];
};

/** Put a finish on the element behind a ref. Returns a ref that holds the controller. */
export const useFoil = (ref, options = {}) => {
  const ctl = useRef(null);
  const key = JSON.stringify(options);
  useEffect(() => {
    if (!ref.current) return undefined;
    ctl.current = foil(ref.current, options);
    return () => { if (ctl.current) ctl.current.destroy(); ctl.current = null; };
  }, [ref]);
  useEffect(() => { if (ctl.current) ctl.current.update(JSON.parse(key)); }, [key]);
  return ctl;
};

/** A wrapper element with a finish. Pass as="a" or any tag, and any Holofoil option as a prop. */
export const Holofoil = forwardRef(function Holofoil({ as = 'div', children, ...props }, outer) {
  const [opts, rest] = split(props);
  const ref = useRef(null);
  useImperativeHandle(outer, () => ref.current);
  useFoil(ref, opts);
  return createElement(as, { ...rest, ref }, children);
});
export default Holofoil;

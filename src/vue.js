/*! holofoil v0.1.1 | MIT License | https://akshittiwari.cv */
// Vue 3: the v-foil directive, the <Holofoil> component, or app.use(HolofoilPlugin) for both.
import { defineComponent, h, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { foil, getFoil } from './core.js';
import './finishes/index.js';
import { OPTION_NAMES } from './options.js';

const norm = (v) => (typeof v === 'string' ? { finish: v } : v || {});

/** <div v-foil="'galaxy'"> or <div v-foil="{ finish: 'galaxy', tilt: 8 }"> */
export const vFoil = {
  mounted(el, b) { foil(el, norm(b.value)); },
  updated(el, b) { if (JSON.stringify(b.value) !== JSON.stringify(b.oldValue)) foil(el, norm(b.value)); },
  unmounted(el) { const c = getFoil(el); if (c) c.destroy(); },
};

export const Holofoil = defineComponent({
  name: 'Holofoil',
  props: { as: { type: String, default: 'div' }, ...Object.fromEntries(OPTION_NAMES.map((k) => [k, null])) },
  setup(props, { slots, expose }) {
    const el = ref(null);
    let ctl = null;
    const opts = () => Object.fromEntries(OPTION_NAMES.filter((k) => props[k] != null).map((k) => [k, props[k]]));
    onMounted(() => { ctl = foil(el.value, opts()); });
    watch(() => OPTION_NAMES.map((k) => props[k]), () => { if (ctl) ctl.update(opts()); }, { deep: true });
    onBeforeUnmount(() => { if (ctl) ctl.destroy(); });
    expose({ light: (x, y, a) => ctl && ctl.light(x, y, a), el });
    return () => h(props.as, { ref: el }, slots.default ? slots.default() : undefined);
  },
});

export const HolofoilPlugin = { install(app) { app.directive('foil', vFoil); app.component('Holofoil', Holofoil); } };
export default HolofoilPlugin;

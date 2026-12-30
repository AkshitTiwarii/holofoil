[![npm](https://img.shields.io/npm/v/holofoil?style=flat-square)](https://www.npmjs.com/package/holofoil) [![Weekly downloads](https://img.shields.io/npm/dw/holofoil?style=flat-square)](https://www.npmjs.com/package/holofoil) [![Bundle size](https://img.shields.io/bundlephobia/minzip/holofoil?style=flat-square)](https://bundlephobia.com/package/holofoil) [![Direct dependencies](https://img.shields.io/badge/dependencies-0-238636?style=flat-square)](https://www.npmjs.com/package/holofoil?activeTab=dependencies) [![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](https://github.com/AkshitTiwarii/holofoil/blob/main/LICENSE) [![GitHub stars](https://img.shields.io/github/stars/AkshitTiwarii/holofoil?style=flat-square)](https://github.com/AkshitTiwarii/holofoil/stargazers)

# Holofoil

Give a card a holographic finish that follows the pointer.

**[Try the live playground](https://holofoil.akshittiwari.cv)** · [Akshit Tiwari](https://akshittiwari.cv)

```sh
npm install holofoil
```

```js
import { foil } from 'holofoil';
const card = document.body.appendChild(document.createElement('button'));
card.textContent = 'Tilt me';
foil(card, { finish: 'galaxy' });
```

<p align="center">
  <img src="https://raw.githubusercontent.com/AkshitTiwarii/holofoil/main/.github/assets/banner.svg" alt="Holofoil. Holographic and foil finishes for any element." width="100%">
</p>

<p align="center">
  <a href="https://akshittiwari.cv/libraries/holofoil"><b>Website</b></a>&nbsp;&nbsp;&middot;&nbsp;&nbsp;
  <a href="https://github.com/AkshitTiwarii/holofoil/issues"><b>Issues</b></a>&nbsp;&nbsp;&middot;&nbsp;&nbsp;
  <a href="https://github.com/sponsors/AkshitTiwarii"><b>Sponsor</b></a>
</p>

273 light-reactive finishes for cards, badges and anything else on a page. Holographic bars, metal foil, cracked ice, glitter, galaxy, pearl, chrome, engraved lines, security holograms, gloss, neon and cloth.

Every texture is generated in code, so the package ships no image files and has no dependencies. It works on any element, in plain HTML and in React, Vue and Svelte.

```sh
npm i holofoil
```

## One line

```js
import { foil } from 'holofoil';

foil('.card', { finish: 'galaxy' });
```

The card now tilts toward the pointer and the finish follows the light. The call returns a controller with `update(options)`, `light(x, y)` and `destroy()`.

## Without a build step

```html
<script src="https://unpkg.com/holofoil"></script>

<div class="card" data-holofoil="gold-leaf">...</div>
<holo-foil finish="cracked-ice" tilt="8">...</holo-foil>
```

The script scans the page for `data-holofoil`, keeps watching for elements you add later, and registers the `<holo-foil>` element. Options go in `data-foil-*` attributes, for example `data-foil-area="frame"`.

## Frameworks

```jsx
// React
import { Holofoil } from 'holofoil/react';

<Holofoil finish="opal" className="card">...</Holofoil>
```

```vue
<!-- Vue -->
<script setup>
import { vFoil } from 'holofoil/vue';
</script>

<template>
  <div class="card" v-foil="{ finish: 'sunburst', idle: 'sway' }">...</div>
</template>
```

```svelte
<!-- Svelte -->
<script>
  import { foil } from 'holofoil/svelte';
</script>

<div class="card" use:foil={{ finish: 'stardust' }}>...</div>
```

React also has a `useFoil(ref, options)` hook, and Vue has a `<Holofoil>` component and a plugin that registers both.

## The families

| Family | Finishes | What it is |
| --- | --- | --- |
| Holo | 24 | Rainbow light split into bars, the finish most people picture on a trading card. |
| Foil | 24 | Sheets of metal that take over the colour of the card and roll light across it. |
| Prism | 24 | A rainbow broken up by a cut pattern, as on refractor and cracked ice cards. |
| Sparkle | 24 | Glitter, dust and scattered shapes that twinkle as the light moves. |
| Cosmos | 20 | Coloured clouds and stars that come and go, the galaxy foil of special editions. |
| Pearl | 22 | Soft colour that slides over the surface like the inside of a shell or a film of oil. |
| Chrome | 22 | Mirrors and liquid metal that reflect a horizon which slides as the card tilts. |
| Etched | 24 | Fine lines cut into foil that catch a rainbow which turns around the light. |
| Security | 22 | The holograms and inks that prove a card, a ticket or a note is the real one. |
| Glass | 21 | Coatings without colour: gloss, varnish, laminate and light through a window. |
| Neon | 22 | Light that seems to come from inside the card: grids, plasma, scanlines and heat. |
| Material | 24 | Cloth, hide, stone and wood. The surface of the card itself, lit from the side. |

Run `npx holofoil list` to print every name, or `npx holofoil list gold` to search.

## Options

| Option | Default | What it does |
| --- | --- | --- |
| `finish` | `'holo'` | The name of the finish. |
| `intensity` | `1` | Strength of the finish, from 0 to 2. Lower it on light artwork. |
| `glare` | `1` | Strength of the highlight, from 0 to 2. |
| `tilt` | `14` | Degrees of 3D tilt. `0` keeps the element flat. |
| `scale` | `1.03` | Size of the element while the pointer is on it. |
| `rest` | `0.55` | How visible the finish is while nobody touches it, from 0 to 1. |
| `light` | `[-0.35, -0.5]` | Where the light sits at rest. Each value runs from -1 to 1. |
| `idle` | `'none'` | Movement at rest: `sway`, `orbit`, `sweep` or `breathe`. |
| `hue` | `0` | Degrees to rotate every colour of the finish. |
| `area` | `'all'` | The part that carries the finish: `frame`, `window`, `top`, `bottom`, `left`, `right`, `band`, `stripe`, `corner`, `circle`, `seal`, `fade` or `vignette`. |
| `mask` | `''` | Your own CSS mask, for spot foil in any shape. |
| `solid` | `false` | Paints the finish as an opaque sheet. Use it for text, logos and badges that have no artwork underneath. |
| `under` | `false` | Puts the finish behind the content. |
| `gyro` | `false` | Follows the tilt of a phone after you call `enableMotion()` from a tap. |
| `reverse` | `false` | Tilts away from the pointer. |
| `ease` | `0.14` | How quickly the light follows the pointer, from 0 to 1. |

People who ask their system for reduced motion get a still finish that still answers the pointer.

## Only what you use

The main entry registers the whole catalogue and adds the CSS of a finish to the page the first time that finish is used. To keep a bundle small, import the runtime alone and add the families you want.

```js
import { foil, use } from 'holofoil/lite';
import holo from 'holofoil/finishes/holo';
import foilFamily from 'holofoil/finishes/foil';

use(holo, foilFamily);
foil('.card', { finish: 'gold-leaf' });
```

## Plain CSS

For a page with no JavaScript, write the CSS of the finishes you want to a file and add the markup yourself.

```sh
npx holofoil css holo gold-leaf --out foil.css
```

```html
<div class="card hf-host hf-auto">
  ...
  <span class="hf hf-gold-leaf" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
</div>
```

`hf-auto` moves the light with a slow CSS animation. The whole catalogue is also published as `holofoil/css`, and each family as `holofoil/css/holo` and so on. On a server, `buildCss(['holo', 'galaxy'])` returns the same CSS as a string.

## Your own finish

A finish is one to four layers. Each layer is a stack of CSS images that are blended together and then blended onto the card. `holofoil/kit` has the parts the built-in finishes are made of.

```js
import { defineFinish, foil } from 'holofoil';
import { layer, bars, tx, mv, glare } from 'holofoil/kit';

defineFinish({
  id: 'club-night',
  name: 'Club night',
  layers: [
    layer([
      [tx('hexes'), '120px', mv(4), 'multiply'],
      [bars(120, ['#ff2fa8', '#00e5ff', '#ffe14d']), '260% 260%', mv(-90)],
    ], { blend: 'color-dodge', filter: 'brightness(.7) contrast(1.8)' }),
    glare('spot'),
  ],
});

foil('.ticket', { finish: 'club-night' });
```

`tx(name)` is one of 81 built-in textures, `mv()` moves an image with the light, and `at` is the position of the light for use inside a gradient.

## Notes

- Finishes that brighten, which is most of holo, prism, sparkle and etched, look best on mid and dark artwork. On a pale card, lower `intensity` or pick from pearl, glass and material.
- The host element gets `isolation: isolate`, so a finish never blends with what is behind the card.
- Browsers need `mix-blend-mode` and CSS masks, which every current browser has.

## Working on it

```
npm install
npm test          # the library's tests
npm run build     # dist/: the CSS files and the scripts for a script tag
```

## Support

If Holofoil makes your cards shine, you can support the work by [sponsoring me on GitHub](https://github.com/sponsors/AkshitTiwarii). A star on this repository also helps other people find it, and bug reports and ideas are welcome in the [issues](https://github.com/AkshitTiwarii/holofoil/issues).

## License

MIT, by [Akshit Tiwari](https://akshittiwari.cv).

## More Open-Source Libraries by Akshit Tiwari

[Pocket Worlds](https://pocketworld.akshittiwari.cv) · [Presence](https://presence.akshittiwari.cv) · [Blinkkin](https://blinkkin.akshittiwari.cv) · [Doodlekit](https://doodlekit.akshittiwari.cv)  
[Chartcoal](https://chartcoal.akshittiwari.cv) · [Decoupage](https://decoupage.akshittiwari.cv) · [Keyart](https://keyart.akshittiwari.cv) · [Lunetta](https://lunetta.akshittiwari.cv)  
[Partenza](https://partenza.akshittiwari.cv) · [Penned](https://penned.akshittiwari.cv) · [Toran](https://toran.akshittiwari.cv)

[Explore the collection](https://akshittiwari.cv) · If this saved you time, drop a [⭐ on GitHub](https://github.com/AkshitTiwarii/holofoil) or follow [@akshittiwarii](https://x.com/akshittiwarii).

[Canonical documentation](https://akshittiwari.cv/libraries/holofoil) · [Community showcase](https://akshittiwari.cv/showcase)

## Attribution (Optional)

Visible credit is off by default. No backlink is required. Keep the MIT notice when redistributing code.

Import the helper only if needed. Give the host `position: relative` and enough room in the lower right.

```js
import { createCredit } from 'holofoil/credit'
const credit = createCredit({ showCredit: true })
if (credit) host.append(credit)
// On unmount
credit?.remove()
```

## Colophon / Credit Snippet

```md
Built with [Holofoil](https://akshittiwari.cv/libraries/holofoil)
```

```html
Built with <a href="https://akshittiwari.cv/libraries/holofoil">Holofoil</a>
```

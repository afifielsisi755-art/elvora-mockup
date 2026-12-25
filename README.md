# ELVORA — store design

A redesign of the Elvora shop: the shop's own seven products, names, prices and photos,
laid out as a calm, editorial store. Four screens — home, collection, product, story & contact —
with a pointer-reactive meadow in the hero and a quiet ambient track.

## Open it

Double-click `index.html`. It runs from disk with no server and no build step.
Every path is relative, the scripts are plain (not modules), so `file://` works.

To put it online, upload this folder as-is to any static host (GitHub Pages, Netlify,
Cloudflare Pages). The layout is the same locally and deployed.

## Where everything lives

```
index.html            the markup only
css/base.css          reset, type scale, navigation, buttons, page shells, footer
css/hero.css          the hero: layout, the meadow band, the showcase panel
css/sections.css      collection grid, product page, story, contact, footer
css/responsive.css    breakpoints
css/sound.css         the sound control
js/data.js            the seven products: names, prices, photo paths
js/router.js          screen switching, scroll effects, the menu
js/collection.js      the grid, the filters, and the hover that swaps to the second photo
js/product.js         product page: gallery, thumbnails, add to bag
js/showcase.js        the sideways showcase panel
js/type.js            the headline letters that thin under the pointer
js/wipe.js            the curved-line page transition
js/grass.js           the hero meadow: blades that lean away from the pointer
js/audio.js           the ambient track, off until tapped
js/cart.js            the bag counter and the toast
js/main.js            boot: starts everything
assets/img/           the shop's own photos, optimised
assets/audio/         the ambient track
```

## Notes

- The photos are Elvora's own, from the shop's CDN. Measurements, the email address and
  the review copy are placeholders.
- The ambient track is "Heavenly Loop" by isaiah658, CC0 (public domain), from OpenGameArt.
- Sound never starts on its own: browsers block it, so it waits for a tap and remembers the choice.

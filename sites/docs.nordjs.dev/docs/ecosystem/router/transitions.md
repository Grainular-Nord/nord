---
title: View transitions
description: Animate the outlet while keeping navigation in place and respecting reduced motion.
layout: docs
lastUpdated: true
links:
    prev:
        text: Lazy routes and data
        link: /ecosystem/router/loading
---

# View transitions

A route’s `transition` option describes how the outlet changes **when entering that route**. Set it on both routes if you want to animate travel in both directions.

## Limit the transition to the outlet

By default, the router uses the document element. Pass a ref to a persistent wrapper when the header and navigation should stay in place.

```ts title="main.ts"
import { createRef, html, mount, ref } from '@grainular/nord';
import { $outlet, createRouter, crossFade } from '@grainular/router';

const content = createRef<HTMLElement>();
const animate =
    typeof document.startViewTransition === 'function' &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const transition = animate ? crossFade(180) : undefined;

const router = createRouter('/', [
    { path: '/', component: () => html`<h1>Projects</h1>`, transition },
    { path: '/archive', component: () => html`<h1>Archive</h1>`, transition },
]);

const App = () => html`
    <nav><a href="/">Projects</a> <a href="/archive">Archive</a></nav>
    <main ${ref(content)}>${$outlet({ for: router, transitionElement: content })}</main>
`;

mount(App, { to: document.querySelector('#app') });
```

The example checks browser support and the user’s motion preference at startup. When `transition` is `undefined`, the outlet swaps the fragment directly. Keep the ref on `<main>` so its element survives the page change.

## Choose a preset

Import presets from `@grainular/router`. Durations are in milliseconds.

| Preset                | Effect                                                            |
| --------------------- | ----------------------------------------------------------------- |
| `fade(150)`           | Fades in the incoming page                                        |
| `crossFade(180)`      | Fades out the old page while the new page appears                 |
| `slide(220, 'right')` | Brings the new page in from the right and moves the old page left |
| `scale(180)`          | Scales and fades both pages                                       |

`slide` accepts `'left'`, `'right'`, `'up'`, or `'down'`. It defaults to `'right'`. For a forward and back pair, choose opposite directions on the two destination routes.

An animated route can also be the initial match. Check a direct visit as well as navigation from another page. If the entire document animates unexpectedly, verify that `ref(content)` and `transitionElement` use the same ref and that the wrapper is mounted.

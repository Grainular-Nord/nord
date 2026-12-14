---
title: Interactive islands
description: Place a small interactive Nørd component inside a Markdown page.
layout: docs
lastUpdated: true
links:
    prev:
        text: Pages and navigation
        link: /ecosystem/aurora/navigation
---

# Interactive islands

## Build a component

An island is a component that Aurora renders into the static page and activates in the browser. The rest of the article stays static.

```ts title="src/counter.ts"
import { grain } from '@grainular/grains';
import { html, on } from '@grainular/nord';

export default function Counter() {
    const count = grain(0);
    return html` <button ${on('click', () => count.update((n) => n + 1))}>Count: ${count}</button> `;
}
```

## Register the island

Add the `components` entry to your existing configuration. The module must export the component as its default export.

```ts title="aurora.config.ts"
import { defineConfig } from '@grainular/aurora';

export default defineConfig({
    content: 'docs/**/*.md',
    components: [{ name: 'Counter', client: true, component: () => import('./src/counter') }],
});
```

## Use it in Markdown

```md title="docs/index.md"
# Try the counter

:::Counter
:::
```

Click the button to increment the count. Add the directive a second time to create another counter. Each instance has its own grain because the component creates it inside the function.

For a component that only produces markup at build time, set `client: false`. Keep browser-only work inside event handlers or mounted callbacks so the initial render can run on the server.

See [Aurora’s island guide](https://aurora.nordjs.dev/islands) for props, nested islands, and custom hosts.

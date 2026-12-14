---
title: Custom Elements
description: Expose a Nørd component as an HTML element with attributes and events.
layout: docs
lastUpdated: true
links:
    prev:
        text: Ecosystem
        link: /ecosystem
    next:
        text: Attributes and events
        link: /ecosystem/custom-elements/events
---

# Custom Elements

Use `@grainular/custom-elements` to make a Nørd component available as an HTML tag. The page that uses the tag can be plain HTML or an application built with another framework.

## Installation

```bash
npm install @grainular/custom-elements @grainular/nord
```

## Register an element

Load this module in the browser. The example uses a development server that resolves npm imports.

```ts title="src/greeting.ts"
import { createCustomElement } from '@grainular/custom-elements';
import { html, syncReactive } from '@grainular/nord';

createCustomElement(
    (host) => {
        const name = syncReactive({
            get: () => host.state().name ?? 'stranger',
            subscribe: host.state.subscribe,
        });

        return html`<p>Hello, ${name}!</p>`;
    },
    { selector: 'hello-greeting', attributes: ['name'] },
);
```

Choose a lowercase tag name with a hyphen. Register it once. If the name is already defined, `createCustomElement` leaves the existing definition in place.

## Use it in HTML

```html title="index.html"
<script type="module" src="/src/greeting.ts"></script>
<hello-greeting name="Ada"></hello-greeting>
<hello-greeting></hello-greeting>
```

The first element greets Ada and the second greets a stranger. Each instance has its own attribute state. Edit the `name` attribute in the browser’s Elements panel to see the greeting change.

The component mounts when the element connects to the document. The host page only needs to load the registration module.

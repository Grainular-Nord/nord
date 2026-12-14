---
title: Shadow DOM and lifecycle
description: Choose a rendering root, install styles, and handle connection and removal.
layout: docs
lastUpdated: true
links:
    prev:
        text: Attributes and events
        link: /ecosystem/custom-elements/events
---

# Shadow DOM and lifecycle

## Style the shadow tree

By default, each instance gets an open shadow root. Pass CSS strings in `styles` to style the elements inside it. Use `:host` to style the custom element itself.

```ts title="status-light.ts"
import { createCustomElement } from '@grainular/custom-elements';
import { html } from '@grainular/nord';

createCustomElement(() => html`<span>Online</span>`, {
    selector: 'status-light',
    styles: [':host { display: inline-block; }', 'span { color: var(--online-color, seagreen); }'],
    onMount: () => console.log('Connected'),
    onUnmount: () => console.log('Disconnected'),
});
```

Set `--online-color` on `status-light` in the host stylesheet to customize its text color. A page rule targeting `span` directly cannot reach the shadow tree.

## Render in the light DOM

Set `scoped: false` to mount into the host itself. This replaces the host’s existing children. Styles are then adopted by the surrounding document or shadow root, so qualify rules with the tag name, for example `status-light span`.

## Handle reconnection

Connecting the element mounts a fresh component and invokes `onMount`. Disconnecting it calls `onUnmount` before running the mount disposer. Reinserting an element can run these hooks again.

For a timer or subscription that belongs to a particular instance, use [`mounted`](/directives/refs-and-lifecycle#mounted-callbacks) on an element inside the component and return its cleanup function. Keep state that must survive a remount on the host or in the application that owns it.

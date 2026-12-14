---
title: Creating structs
description: Build custom dynamic DOM regions with createStruct.
layout: docs
lastUpdated: true
links:
    prev:
        text: Other built-ins
        link: /structs/built-ins
    next:
        text: Server rendering
        link: /server-rendering
---

# Creating structs

Custom structs expose specialized rendering behavior without extending Nørd itself.

## `createStruct`

`createStruct` creates a fragment around a comment anchor. During hydration, the handler can insert nodes immediately before that anchor. The anchor may still be in a detached fragment.

```ts
import { createStruct, html } from '@grainular/nord';

const timestamp = createStruct((anchor) => {
    const time = document.createElement('time');
    time.textContent = new Date().toLocaleTimeString();
    anchor.before(time);
    return () => time.remove();
});

const Clock = () => html`Rendered at ${timestamp}`;
```

## Rendering static output

Pass a second callback to produce a static HTML snapshot on the server. In the browser, the first callback creates the live nodes.

```ts
import { createStruct } from '@grainular/nord';

const greeting = createStruct(
    (anchor) => {
        const message = document.createElement('p');
        message.textContent = 'Hello from the browser.';
        anchor.before(message);
        return () => message.remove();
    },
    () => '<p>Hello from the server.</p>',
);
```

## Mounting dynamic behavior

The callback runs once per mounted struct. Use it to connect an API that cannot be expressed by a directive or one of the built-in structs. Keep the setup focused: create or hydrate the nodes the struct owns, then place them relative to the anchor.

## Tracking DOM nodes

Keep references to every node your struct creates if it may replace or remove them later. When a struct controls several nodes, insert them together with `anchor.before(...nodes)` and remove the same nodes during an update or cleanup.

Built-in structs already handle keyed lists, promises, and conditional branches. A custom struct should add a capability, not recreate those primitives.

## Cleanup

Return a cleanup function for timers, observers, subscriptions, or nodes that need explicit disposal. Nørd runs it when the lifecycle observer detects that the anchor has disconnected. See [external DOM removal](/lifecycle-and-cleanup#external-dom-removal).

```ts
import { createStruct } from '@grainular/nord';

const tickingTime = createStruct((anchor) => {
    const time = document.createElement('time');
    const update = () => (time.textContent = new Date().toLocaleTimeString());

    update();
    const interval = window.setInterval(update, 1_000);
    anchor.before(time);

    return () => {
        window.clearInterval(interval);
        time.remove();
    };
});
```

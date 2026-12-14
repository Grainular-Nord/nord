---
title: Attributes and events
description: Receive strings from the host page and send structured values back with CustomEvent.
layout: docs
lastUpdated: true
links:
    prev:
        text: Custom Elements
        link: /ecosystem/custom-elements
    next:
        text: Shadow DOM and lifecycle
        link: /ecosystem/custom-elements/lifecycle
---

# Attributes and events

## Observe attributes

List the attributes the component uses in `attributes`. Read their current values through `host.state()`. A missing or removed attribute has the value `null`. An empty attribute has the value `''`, so use `value !== null` for a presence check.

Use `syncReactive` for text that must update as the attribute changes. Inside an event handler, read the current value at the time of the event.

```ts title="project-button.ts"
import { createCustomElement } from '@grainular/custom-elements';
import { html, on, syncReactive } from '@grainular/nord';

createCustomElement(
    (host) => {
        const title = syncReactive({
            get: () => host.state().title ?? 'Project',
            subscribe: host.state.subscribe,
        });

        const select = () => {
            const id = host.state()['project-id'];
            if (id !== null) host.emit('project-selected', { id });
        };

        return html`<button type="button" ${on('click', select)}>${title}</button>`;
    },
    { selector: 'project-button', attributes: ['project-id', 'title'] },
);
```

## Listen from the host page

Once the definition is registered, use standard DOM methods to communicate with it.

```html
<project-button project-id="42" title="Documentation"></project-button>
<script>
    const button = document.querySelector('project-button');
    button.addEventListener('project-selected', (event) => {
        console.log(event.detail.id);
    });
    button.setAttribute('project-id', '43');
</script>
```

Clicking the button logs the string `'43'`. `emit` dispatches a `CustomEvent` from the host with the payload in `detail`. Events bubble and cross shadow boundaries by default. If you supply a third argument, specify the `bubbles` and `composed` flags you want in that options object.

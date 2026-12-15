---
title: Popover
description: Connect a native popover to its trigger.
---

## Usage

Use a popover for extra information that leaves the rest of the page interactive. Each panel needs a unique, stable ID. The browser handles opening, outside clicks and Escape through the native Popover API, even in static HTML.

```ts
import { Popover } from '@grainular/runes';

export const Help = () =>
    Popover({
        id: 'revision-help',
        trigger: 'About revisions',
        children: 'Saving creates a new revision.',
    });
```

Use `appearance` to pass [button options](/button) to the trigger.

## Factory

Use `createPopover` to choose the elements and add a close button. The factory supplies the native target attributes and the panel ID.

```ts
import { html } from '@grainular/nord';
import { button, createPopover } from '@grainular/runes';

export const RevisionInfo = () => {
    const info = createPopover('revision-info');
    return html`
        <button type="button" ${button()} ${info.trigger()}>About revisions</button>
        <aside ${info.content()}>
            Saving creates a new revision.
            <button type="button" ${button()} ${info.close()}>Close</button>
        </aside>
    `;
};
```

Try the **Theme details** button in the [live preview](/themes).

---
title: Popover
description: Connect a native popover to its trigger.
playground:
    props: { id: revision-help }
    groups: { appearance: [variant, style, size] }
    gallery: { trigger: Info }
    fields:
        trigger: { label: Trigger, initial: About revisions }
        children: { label: Content, initial: Saving creates a new revision. }
        variant: { label: Variant, initial: primary, options: [primary, neutral, danger, success, warning] }
        style: { label: Style, initial: solid, options: [solid, outline, ghost] }
        size: { label: Size, initial: md, options: [sm, md, lg] }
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

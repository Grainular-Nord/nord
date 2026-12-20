---
title: Details
description: Show and hide related content with a native disclosure.
playground:
    children:
        - { component: DetailsSummary, bind: { children: summary } }
        - { component: DetailsContent, bind: { children: content } }
    fields:
        summary: { label: Summary, initial: Shipping and returns }
        content: { label: Content, initial: Orders ship within two business days. Returns are free for 30 days. }
        style: { label: Style, initial: outline, options: [outline, ghost] }
        open: { label: Open, initial: false }
---

## Usage

Place `DetailsSummary` first in `children` to keep native disclosure behavior.

```ts
import { Details, DetailsSummary, DetailsContent } from '@grainular/runes';

export const Returns = () =>
    Details({
        children: [
            DetailsSummary({ children: 'Returns' }),
            DetailsContent({ children: 'Return any item within 30 days.' }),
        ],
    });
```

## Native behavior

Set `open` to start expanded. A reactive `open` value updates the disclosure, and `onToggle` receives the new boolean state when it changes. Set `style: 'ghost'` to remove the border.

## Exclusive groups

Give several disclosures the same `name` to let the browser keep one open at a time. The native summary supports keyboard interaction even in static HTML.

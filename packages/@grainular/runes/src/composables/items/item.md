---
title: Item
description: Present a title, supporting text, and related actions in a row.
playground:
    slots:
        media: { component: Badge, props: { style: outline, size: sm } }
        actions: { component: Button, props: { style: outline, variant: neutral, size: sm } }
    fields:
        title: { label: Title, initial: Release notes }
        children: { label: Description, initial: Updated yesterday }
        media: { label: Badge, initial: PDF }
        actions: { label: Action, initial: Download }
---

## Usage

Use `Item` for one entry in a file list, inbox, or settings page. Pass a `title` and use `children` for an optional description. The `media` slot comes first and the `actions` slot follows the text.

```ts
import { Badge, Button, Item } from '@grainular/runes';

export const DocumentRow = (download: () => void) =>
    Item({
        media: Badge({ children: 'PDF', style: 'outline', size: 'sm' }),
        title: 'Release notes',
        children: 'Updated yesterday',
        actions: Button({ children: 'Download', style: 'outline', size: 'sm', onClick: download }),
    });
```

Each slot accepts text, a fragment, or a list of fragments. Give meaningful images alternative text. Use an empty `alt` for decorative images.

## Directive

`Item` renders a plain `div`. Use `item()` on a list item to keep the list structure. Put the link on the title when the row also contains independent actions.

```ts
import { html } from '@grainular/nord';
import { Button, item } from '@grainular/runes';

export const Files = (download: () => void) => html`
    <ul>
        <li ${item()}>
            <div data-part="body">
                <a data-part="title" href="/files/release-notes">Release notes</a>
                <span data-part="content">Updated yesterday</span>
            </div>
            <div data-part="actions">${Button({ children: 'Download', onClick: download })}</div>
        </li>
    </ul>
`;
```

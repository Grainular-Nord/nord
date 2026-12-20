---
title: Item
description: Present a title, supporting text, and related actions in a row.
playground:
    slots:
        media: { component: Badge, props: { style: outline, size: sm } }
        actions: { component: Button, props: { style: outline, variant: neutral, size: sm } }
    fields:
        title: { label: Title, initial: Release notes }
        content: { label: Description, initial: Updated yesterday }
        media: { label: Badge, initial: PDF }
        actions: { label: Action, initial: Download }
---

## Usage

Use `Item` for one entry in a file list, inbox, or settings page. Pass a `title` and use `content` for an optional description. The `media` slot comes first and the `actions` slot follows the text.

```ts
import { Badge, Button, Item } from '@grainular/runes';

export const DocumentRow = (download: () => void) =>
    Item({
        media: Badge({ children: 'PDF', style: 'outline', size: 'sm' }),
        title: 'Release notes',
        content: 'Updated yesterday',
        actions: Button({ children: 'Download', style: 'outline', size: 'sm', onClick: download }),
    });
```

Each slot accepts text, a fragment, or a list of fragments. Give meaningful images alternative text. Use an empty `alt` for decorative images.

## Parts

Use `children` instead of named slots to render your own layout directly inside the root.

Keep the title and supporting text inside `ItemBody`. Use `ItemDescription` for a short note or `ItemContent` for richer content. Add `ItemActions` alongside the body.

```ts
import { Item, ItemMedia, ItemBody, ItemTitle, ItemDescription } from '@grainular/runes';

export const Document = () =>
    Item({
        children: [
            ItemMedia({ children: 'PDF' }),
            ItemBody({
                children: [
                    ItemTitle({ children: 'Release notes' }),
                    ItemDescription({ children: 'Updated yesterday' }),
                ],
            }),
        ],
    });
```

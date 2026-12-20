---
title: Item
description: Present a title, supporting text, and related actions in a row.
playground:
    children:
        - component: ItemMedia
          children:
              - { component: Badge, props: { style: outline, size: sm }, bind: { children: media }, optional: true }
        - component: ItemBody
          children:
              - { component: ItemTitle, bind: { children: title } }
              - { component: ItemContent, bind: { children: content } }
        - component: ItemActions
          children:
              - {
                    component: Button,
                    props: { style: outline, variant: neutral, size: sm },
                    bind: { children: actions },
                    optional: true,
                }
    fields:
        title: { label: Title, initial: Release notes }
        content: { label: Description, initial: Updated yesterday }
        media: { label: Badge, initial: PDF }
        actions: { label: Action, initial: Download }
---

## Usage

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

Keep links in `ItemTitle` separate from buttons in `ItemActions`. Give meaningful images in `ItemMedia` alternative text.

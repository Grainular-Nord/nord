---
title: Tag
description: Label an item with a category or topic.
---

## Usage

Use a tag to show what an item is about, such as CSS or Typography. Use a [Pill](/pill) for a state such as Draft or Published.

```ts
import { Tag } from '@grainular/runes';

export const Topic = () => Tag({ children: 'Typography', variant: 'primary' });
```

The component renders a passive `span`. Its children can be text or a Nørd fragment.

## Appearance

| Option  | Values                   | Default |
| ------- | ------------------------ | ------- |
| variant | primary, neutral, danger | neutral |
| style   | soft, solid, outline     | outline |
| size    | sm, md, lg               | md      |

All three options accept reactive values.

## Directive

When the topic has its own page, apply `tag()` to a native link. The directive only sets appearance attributes, so the link keeps its destination and keyboard behavior.

```ts
import { html } from '@grainular/nord';
import { tag } from '@grainular/runes';

export const TopicLink = () => html` <a href="/topics/css" ${tag({ style: 'soft' })}>CSS</a> `;
```

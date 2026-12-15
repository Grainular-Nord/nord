---
title: Badge
description: Label an item with a category, status or count.
playground:
    fields:
        children: { label: Label, initial: Draft }
        variant: { label: Variant, initial: neutral, options: [primary, neutral, danger, success, warning] }
        style: { label: Style, initial: soft, options: [soft, solid, outline] }
        size: { label: Size, initial: md, options: [sm, md, lg] }
        shape: { label: Shape, initial: default, options: [default, pill] }
---

## Usage

Use a badge for a category such as CSS, a state such as Draft or Published, or a compact count. Color supports the meaning but never replaces it: include the state in the text and give a count context in the surrounding text. Use `neutral` when the label carries no color meaning.

```ts
import { html } from '@grainular/nord';
import { Badge } from '@grainular/runes';

export const Inbox = () =>
    html`<span>Inbox <span class="visually-hidden">unread messages:</span> ${Badge({ children: '3' })}</span>`;
```

The component renders a passive `span`. Supply your own visually hidden utility when hiding contextual text.

## Appearance

| Option  | Values                                     | Default |
| ------- | ------------------------------------------ | ------- |
| variant | primary, neutral, danger, success, warning | neutral |
| style   | soft, solid, outline                       | soft    |
| size    | sm, md, lg                                 | md      |
| shape   | default, pill                              | default |

Use `shape: 'pill'` for a fully round badge. All four options accept reactive values.

## Directive

Use `badge()` to apply the appearance to existing markup. When a label has its own page, apply it to a native link so the link keeps its destination and keyboard behavior.

```ts
import { html } from '@grainular/nord';
import { badge } from '@grainular/runes';

export const Count = () => html`<data value="3" ${badge({ variant: 'primary' })}>3</data>`;
```

```ts
import { html } from '@grainular/nord';
import { badge } from '@grainular/runes';

export const TopicLink = () => html`<a href="/topics/css" ${badge({ style: 'outline' })}>CSS</a>`;
```

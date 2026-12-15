---
title: Badge
description: Display a count or marker alongside an element.
---

## Usage

Use a badge to show a compact count. Include context in the surrounding text so the count is meaningful to assistive technology.

```ts
import { html } from '@grainular/nord';
import { Badge } from '@grainular/runes';

export const Inbox = () =>
    html`<span>Inbox <span class="visually-hidden">unread messages:</span> ${Badge({ children: '3' })}</span>`;
```

The component renders a passive `span`. Supply your own visually hidden utility when hiding contextual text.

## Appearance

Badge supports `primary`, `neutral` and `danger` variants, `soft`, `solid` and `outline` styles, and `sm`, `md` and `lg` sizes. The defaults are `neutral`, `outline` and `md`.

## Directive

Use `badge()` to apply the appearance to existing markup.

```ts
import { html } from '@grainular/nord';
import { badge } from '@grainular/runes';

export const Count = () => html`<data value="3" ${badge({ variant: 'primary' })}>3</data>`;
```

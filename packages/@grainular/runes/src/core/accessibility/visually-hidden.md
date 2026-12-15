---
title: VisuallyHidden
description: Hide text visually while keeping it available to assistive technology.
---

## Usage

Use `VisuallyHidden` for text that supplies context already conveyed by the surrounding visuals. It renders a `span`. Either Runes theme stylesheet provides the hiding styles, including inside regions set to headless.

```ts
import { html } from '@grainular/nord';
import { VisuallyHidden } from '@grainular/runes';

export const Price = () => html`
    <s><span>€40</span></s>
    ${VisuallyHidden({ children: 'Sale price' })}
    <strong>€25</strong>
`;
```

Keep focusable controls outside the hidden span so keyboard users can see where focus lands.

## Directive

Use `visuallyHidden()` to hide existing text. It sets `data-rune="visually-hidden"` and preserves the element's attributes and semantics. When using Runes without its stylesheets, supply your own styles for that attribute.

```ts
import { html } from '@grainular/nord';
import { visuallyHidden } from '@grainular/runes';

export const SaveStatus = () => html`<span role="status" ${visuallyHidden()}>Draft saved</span>`;
```

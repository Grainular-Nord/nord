---
title: Panel
description: Group related content on a simple themed surface.
playground:
    fields:
        children: { label: Content, initial: All changes have been saved. }
        padding: { label: Padding, initial: default, options: [default, none] }
---

## Usage

`Panel` is a plain `div`. The theme supplies the background, border, radius, and padding. Pass text or a Nørd fragment as children.

```ts
import { Panel } from '@grainular/runes';

export const Summary = () => Panel({ children: 'All changes have been saved.' });
```

Set `padding: 'none'` when content needs to sit flush against the edge or supplies its own spacing. In headless mode, use `data-rune="panel"` and `data-padding` to style the surface with your own CSS.

## Directive

Use `panel()` when the container already has a semantic element. The directive sets appearance attributes and leaves the element's semantics intact. Both APIs accept reactive padding.

```ts
import { html } from '@grainular/nord';
import { panel } from '@grainular/runes';

export const Notes = () => html`
    <aside aria-label="Review notes" ${panel()}>
        <p>Review the draft before sending it to the team.</p>
    </aside>
`;
```

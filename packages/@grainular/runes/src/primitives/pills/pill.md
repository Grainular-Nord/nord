---
title: Pill
description: Show a short status alongside the item it describes.
---

## Usage

Use a pill for a state such as Draft, Published or Expired. The component renders a passive `span`. Include the state in the text so it remains clear without color or a theme.

```ts
import { Pill } from '@grainular/runes';

export const Draft = () => Pill({ children: 'Draft' });
```

## Appearance

| Option  | Values                   | Default |
| ------- | ------------------------ | ------- |
| variant | primary, neutral, danger | neutral |
| style   | soft, solid, outline     | soft    |
| size    | sm, md, lg               | md      |

Use a string or a Nørd fragment for `children`. Appearance options also accept reactive values.

## Directive

Apply `pill()` to an existing element to keep its semantics. This example keeps the machine-readable value on a native `data` element.

```ts
import { html } from '@grainular/nord';
import { pill } from '@grainular/runes';

export const Published = () => html`
    <data value="published" ${pill({ variant: 'primary', style: 'outline' })}>Published</data>
`;
```

For an action such as publishing a draft, use a [Button](/button).

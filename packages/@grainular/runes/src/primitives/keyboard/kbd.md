---
title: Kbd
description: Display a key or keyboard shortcut inline with an instruction.
playground:
    fields:
        children: { label: Shortcut, initial: ⌘K }
        size: { label: Size, initial: md, options: [sm, md, lg] }
---

## Usage

Use `Kbd` to show what to press. It renders a native `kbd` element and leaves keyboard handling to your application.

```ts
import { html } from '@grainular/nord';
import { Kbd } from '@grainular/runes';

export const Hint = () => html`Press ${Kbd({ children: 'Esc' })} to close the panel.`;
```

Pass a string or a Nørd fragment as `children`. Choose `sm`, `md` or `lg` for `size`. The default is `md`.

## Shortcuts

Pass the whole shortcut as text for a single keycap. To show individual keys, group them in an outer `kbd` and put the separator between them.

```ts
import { html } from '@grainular/nord';
import { Kbd } from '@grainular/runes';

export const SearchHint = () => html`
    Press <kbd>${Kbd({ children: 'Ctrl' })} + ${Kbd({ children: 'K' })}</kbd> to search.
`;
```

## Directive

Use `kbd()` on existing markup. It sets `data-rune="kbd"` and `data-size` and accepts a reactive size.

```ts
import { html } from '@grainular/nord';
import { kbd } from '@grainular/runes';

export const SaveHint = () => html`Save <kbd ${kbd({ size: 'sm' })}>⌘S</kbd>`;
```

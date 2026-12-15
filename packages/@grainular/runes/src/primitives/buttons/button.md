---
title: Button
description: Render a button or style an existing element.
---

## Usage

Use `Button` for an action. It renders a native button with `type="button"` by default.

```ts
import { Button } from '@grainular/runes';

export const Submit = () =>
    Button({
        type: 'submit',
        children: 'Save changes',
        size: 'sm',
    });
```

Pass a string or a Nørd fragment as `children`. Use `onClick` for an event handler. Both `disabled` and `pressed` accept booleans or reactive values. Only set `pressed` for toggle buttons.

## Appearance

| Option  | Values                   | Default |
| ------- | ------------------------ | ------- |
| variant | primary, neutral, danger | primary |
| style   | solid, outline, ghost    | solid   |
| size    | sm, md, lg               | md      |

## Directive

`button()` writes `data-rune="button"`, `data-variant`, `data-style` and `data-size`. It leaves the element's type and behavior to you.

```ts
import { html } from '@grainular/nord';
import { button } from '@grainular/runes';

export const Reset = () => html`
    <button type="reset" ${button({ variant: 'danger', style: 'outline' })}>Reset</button>
`;
```

[Compare the themes](/themes)

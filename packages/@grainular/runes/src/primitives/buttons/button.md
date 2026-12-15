---
title: Button
description: Render a button or style an existing element.
playground:
    icon: '✓'
    gallery: { children: Save }
    fields:
        children: { label: Label, initial: Save changes }
        shape: { label: Shape, initial: default, options: [default, icon] }
        variant: { label: Variant, initial: primary, options: [primary, neutral, danger, success, warning] }
        style: { label: Style, initial: solid, options: [solid, outline, ghost] }
        size: { label: Size, initial: md, options: [sm, md, lg] }
        disabled: { label: Disabled, initial: false }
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

## Icon shape

Choose `shape: 'icon'` for a square button with no horizontal padding. Both APIs require a `label` for this shape. Use a short action name, such as “Close panel”. The label becomes the button's accessible name and can be reactive.

```ts
import { html } from '@grainular/nord';
import { Button } from '@grainular/runes';

export const Close = (dismiss: () => void) =>
    Button({
        shape: 'icon',
        label: 'Close panel',
        children: html`<span aria-hidden="true">×</span>`,
        variant: 'neutral',
        style: 'ghost',
        onClick: dismiss,
    });
```

## Appearance

| Option  | Values                   | Default |
| ------- | ------------------------ | ------- |
| variant | primary, neutral, danger | primary |
| style   | solid, outline, ghost    | solid   |
| size    | sm, md, lg               | md      |
| shape   | default, icon            | default |

## Directive

`button()` writes `data-rune="button"`, `data-variant`, `data-style` `data-size` and `data-shape`. Pass `label` to set `aria-label`. It leaves the element's type and behavior to you.

```ts
import { html } from '@grainular/nord';
import { button } from '@grainular/runes';

export const Reset = () => html`
    <button type="reset" ${button({ variant: 'danger', style: 'outline' })}>Reset</button>
`;
```

## Button-styled link

When a call to action navigates, apply `button()` to a native `a` so it keeps its destination. Use [Link](/link) for text inside a sentence, and `Button` for an action that does not navigate.

```ts
import { html } from '@grainular/nord';
import { button } from '@grainular/runes';

export const GetStarted = () => html` <a href="/getting-started" ${button({ size: 'lg' })}>Get started</a> `;
```

For an icon link, keep the destination on the anchor and supply the label through the directive.

```ts
import { html } from '@grainular/nord';
import { button } from '@grainular/runes';

export const Back = () => html` <a href="/" ${button({ shape: 'icon', label: 'Back to home' })}>←</a> `;
```

[Compare the themes](/themes)

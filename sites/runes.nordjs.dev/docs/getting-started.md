---
title: Getting started
description: Use Runes in a Nørd application.
layout: docs
---

# Getting started

Runes is a component library for Nørd. Start with a component, attach a directive to an existing element, or use a factory to connect several elements.

## Run the preview

Runes is in development in the Nørd monorepo. From the repository root, build the packages and start this site.

```sh
npm ci
npm run build:packages
npm run docs:dev --workspace runes.nordjs.dev
```

## Add a button

Inside a workspace that depends on `@grainular/runes` and `@grainular/nord`, import a theme once in your entry point.

```ts
import { Button } from '@grainular/runes';
import '@grainular/runes/themes/runes.css';

export const Save = () => Button({ type: 'submit', children: 'Save changes' });
```

## Native attributes

Pass HTML attributes directly to any single-root component or part. Use HTML names such as `class`, `tabindex`, `aria-describedby` and `data-action`. Nørd's `attr()` handles reactive values and native boolean attributes.

```ts
import { Button } from '@grainular/runes';

export const SaveAction = () =>
    Button({
        children: 'Save',
        type: 'submit',
        form: 'editor',
        class: 'save-action',
        'aria-describedby': 'save-hint',
    });
```

Attributes apply to the outer element. For example, `PaginationItem` puts `id` on the `li`. Avoid setting an attribute that the component already manages. For example, `Button` uses `style` for its appearance and `label` sets `aria-label`. Use `onClick` for button events. Pass only trusted attribute names because extra props go directly to `attr()`.

## Keep your own markup

The [button directive](/button) gives an existing element the same appearance. Keep its native attributes and event bindings.

```ts
import { html } from '@grainular/nord';
import { button } from '@grainular/runes';

export const Guide = () => html`<a href="/guide" ${button()}>Read the guide</a>`;
```

Explore [themes](/themes) or connect multiple elements with a [popover factory](/popover).

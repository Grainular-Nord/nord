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

## Keep your own markup

The [button directive](/button) gives an existing element the same appearance. Keep its native attributes and event bindings.

```ts
import { html } from '@grainular/nord';
import { button } from '@grainular/runes';

export const Guide = () => html`<a href="/guide" ${button()}>Read the guide</a>`;
```

Explore [themes](/themes) or connect multiple elements with a [popover factory](/popover).

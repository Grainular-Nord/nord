---
title: Link
description: Navigate to a destination with a native anchor.
playground:
    props: { href: /getting-started }
    gallery: { children: Docs }
    fields:
        children: { label: Label, initial: Getting started }
        variant: { label: Variant, initial: primary, options: [primary, neutral, danger, success, warning] }
        underline: { label: Underline, initial: always, options: [always, hover] }
        current: { label: Current page, initial: false, checked: page }
---

## Usage

Use `Link` for navigation. It renders a native `a` with a real `href`, so it works with any router and without JavaScript. For an action that does not navigate, use a [Button](/button). For a call to action that navigates, apply `button()` to an anchor instead, as shown under [Button](/button).

```ts
import { Link } from '@grainular/runes';

export const Docs = () => Link({ href: '/getting-started', children: 'Getting started' });
```

Pass a string or a Nørd fragment as `children`.

## Appearance

| Option    | Values                                     | Default |
| --------- | ------------------------------------------ | ------- |
| variant   | primary, neutral, danger, success, warning | primary |
| underline | always, hover                              | always  |

Both options accept reactive values. A link takes the size of the text around it.

## Current page

Set `current: 'page'` on the link that points to the page the visitor is on. It sets `aria-current="page"`, so assistive technology announces it, and the theme makes it bolder. Use `'false'` or leave it out for every other link. Pass a reactive value to follow your router.

```ts
import { derived } from '@grainular/grains';
import { Link } from '@grainular/runes';

export const Guide = (path: Subscribable<string>) =>
    Link({
        href: '/guide',
        current: derived(path, (value) => (value === '/guide' ? 'page' : 'false')),
        children: 'Guide',
    });
```

## Directive

Apply `link()` to an existing anchor, such as the one your router renders. It sets appearance and `aria-current` only, so the element keeps its own behavior.

```ts
import { html } from '@grainular/nord';
import { link } from '@grainular/runes';

export const Home = () => html`<a href="/" ${link({ variant: 'neutral', underline: 'hover' })}>Home</a>`;
```

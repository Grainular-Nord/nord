---
title: Styled
description: Scope CSS to a component and reuse its stylesheet across instances.
layout: docs
lastUpdated: true
links:
    prev:
        text: Ecosystem
        link: /ecosystem
    next:
        text: Selector scope
        link: /ecosystem/styled/scope
---

# Styled

`@grainular/styled` lets a component use a class such as `.card` without applying its rules to every other card on the page. The markup stays in the document, so it can still inherit fonts, colors, and CSS custom properties.

## Installation

```bash
npm install @grainular/styled @grainular/nord
```

## Style a component

```ts title="card.ts"
import { html } from '@grainular/nord';
import { css, withStyles } from '@grainular/styled';

const styles = css`
    .card {
        padding: 1rem;
        border: 1px solid currentColor;
        border-radius: 0.5rem;
    }
`;

export const Card = (title: string) =>
    withStyles(
        () => html`<article class="card">${title}</article>`,
        () => styles,
    );

export const Preview = () => html`
    ${Card('Project details')}
    <article class="card">Outside the component</article>
`;
```

Mount `Preview`. Only the first article receives the border from this stylesheet, even though both articles have the same class.

## What the two callbacks do

`withStyles` calls the first function to get a Nørd fragment and the second to get a style fragment. The result is a component fragment, so you can interpolate it wherever you would use `html`.

The `css` tag creates a scope identifier each time it runs. The example creates the styles once so every card can [share a stylesheet](/ecosystem/styled/reuse).

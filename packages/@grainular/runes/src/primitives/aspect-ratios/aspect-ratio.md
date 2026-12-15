---
title: AspectRatio
description: Give media and other content a container with a preferred width-to-height ratio.
playground:
    fields:
        ratio: { label: Ratio, initial: '16 / 9', options: ['1 / 1', '4 / 3', '16 / 9', '9 / 16'] }
        children: { label: Content, initial: Media preview }
---

## Usage

`AspectRatio` renders a plain `div` and sets its CSS `aspect-ratio`. Pass a positive number or a width-to-height string such as `'16 / 9'`. The default is square. The ratio can be reactive and works without a theme stylesheet.

```ts
import { html } from '@grainular/nord';
import { AspectRatio } from '@grainular/runes';

export const Preview = () =>
    AspectRatio({
        ratio: '16 / 9',
        children: html`<iframe title="Workshop recording" src="/workshop/embed" class="media-frame"></iframe>`,
    });
```

The ratio determines the preferred size when at least one dimension is automatic. Size the child separately. For example, give an image a width and height of `100%` and use `object-fit: cover` to fill the box. Content can exceed the preferred size, so use your own overflow rules when it needs clipping.

## Directive

Apply `aspectRatio()` to existing markup. It sets `data-rune="aspect-ratio"` and writes the inline ratio. Use CSS classes for other styles on that element.

```ts
import { html } from '@grainular/nord';
import { aspectRatio } from '@grainular/runes';

export const Figure = () => html`<figure class="image-frame" ${aspectRatio({ ratio: '4 / 3' })}></figure>`;
```

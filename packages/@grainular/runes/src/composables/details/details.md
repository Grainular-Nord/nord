---
title: Details
description: Show and hide related content with a native disclosure.
playground:
    fields:
        summary: { label: Summary, initial: Shipping and returns }
        children: { label: Content, initial: Orders ship within two business days. Returns are free for 30 days. }
        style: { label: Style, initial: outline, options: [outline, ghost] }
        open: { label: Open, initial: false }
---

## Usage

Use `Details` for secondary content that people can skip, such as an FAQ answer or advanced options. It renders a native `details` element, so the browser handles toggling, the keyboard and the expanded state without any script, even in static HTML.

`summary` is the always-visible label and `children` is the hidden content. Both take text, a fragment or a list of fragments, so the summary can hold an icon or a `Badge`.

```ts
import { Details } from '@grainular/runes';

export const Shipping = () =>
    Details({
        summary: 'Shipping and returns',
        children: 'Orders ship within two business days. Returns are free for 30 days.',
    });
```

Pass a list of fragments as `children` for richer content.

```ts
import { html } from '@grainular/nord';
import { Badge, Details } from '@grainular/runes';

export const Release = () =>
    Details({
        summary: [html`Release notes `, Badge({ children: 'New', variant: 'success', size: 'sm' })],
        children: [html`<p>Fixed a focus bug in the date picker.</p>`, html`<p>Faster first paint.</p>`],
    });
```

The summary is the only visible label while the content is hidden, so make it describe the content. Set `open` to start expanded. The browser keeps track of toggles by itself, and a reactive `open` value changes the state when it updates. To read the state back, pass `onToggle`, which receives the new `open` value. Pair it with a grain for two-way control.

```ts
import { grain } from '@grainular/grains';
import { Details } from '@grainular/runes';

const open = grain(false);

export const Advanced = () =>
    Details({ summary: 'Advanced options', open, onToggle: open.set, children: 'Retry limit, timeouts.' });
```

Use `style: 'ghost'` to drop the border, for example inside a `Panel`.

## Exclusive groups

Give several `Details` the same `name` and the browser keeps one open at a time, like an accordion. The group needs no script and degrades to independent disclosures in browsers without support.

```ts
import { html } from '@grainular/nord';
import { Details } from '@grainular/runes';

export const Faq = () => html`
    ${Details({ name: 'faq', summary: 'Can I change my plan?', children: 'Yes, at any time.' })}
    ${Details({ name: 'faq', summary: 'Do you offer refunds?', children: 'Within 30 days.' })}
`;
```

## Directive

Use `details()` on an existing `details` element. Keep the `summary` as its first child. Wrap the rest in an element with `data-part="content"` to get the content padding.

```ts
import { html } from '@grainular/nord';
import { details } from '@grainular/runes';

export const Notes = () => html`
    <details ${details({ style: 'ghost' })}>
        <summary>Release notes</summary>
        <div data-part="content"><p>Fixed a focus bug in the date picker.</p></div>
    </details>
`;
```

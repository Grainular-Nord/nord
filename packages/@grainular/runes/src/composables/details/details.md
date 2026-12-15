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

Use `Details` for secondary content that people can skip, such as an FAQ answer or advanced options. It renders a native `details` element with a `summary`, so the browser handles toggling, the keyboard and the expanded state without any script, even in static HTML.

```ts
import { Details } from '@grainular/runes';

export const Shipping = () =>
    Details({
        summary: 'Shipping and returns',
        children: 'Orders ship within two business days. Returns are free for 30 days.',
    });
```

The summary is the only visible label, so make it describe the content. Set `open` to start expanded. The browser keeps track of toggles by itself. A reactive `open` value changes the state when it updates. To read the state back, pass `onToggle`, which receives the new `open` value. Pair it with a grain for two-way control.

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

Use `details()` on an existing `details` element. Keep the `summary` as its first child.

```ts
import { html } from '@grainular/nord';
import { details } from '@grainular/runes';

export const Notes = () => html`
    <details ${details({ style: 'ghost' })}>
        <summary>Release notes</summary>
        <p>Fixed a focus bug in the date picker.</p>
    </details>
`;
```

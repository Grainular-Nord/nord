---
title: Details
description: Show and hide related content with a native disclosure.
playground:
    fields:
        style: { label: Style, initial: outline, options: [outline, ghost] }
        open: { label: Open, initial: false }
    children:
        - component: DetailsSummary
          props: { children: Shipping and returns }
        - component: DetailsContent
          props: { children: Orders ship within two business days. Returns are free for 30 days. }
---

## Usage

Use `Details` for secondary content that people can skip, such as an FAQ answer or advanced options. It renders a native `details` element, so the browser handles toggling, the keyboard and the expanded state without any script, even in static HTML.

Compose it from its parts. Put `DetailsSummary` first, because the browser uses the first `summary` as the toggle. Put everything else in `DetailsContent`. Both parts take any markup, so the summary can hold an icon or a `Badge`.

```ts
import { Details, DetailsContent, DetailsSummary } from '@grainular/runes';

export const Shipping = () =>
    Details({
        children: [
            DetailsSummary({ children: 'Shipping and returns' }),
            DetailsContent({ children: 'Orders ship within two business days. Returns are free for 30 days.' }),
        ],
    });
```

The summary is the only visible label while the content is hidden, so make it describe the content. Set `open` to start expanded. The browser keeps track of toggles by itself, and a reactive `open` value changes the state when it updates. To read the state back, pass `onToggle`, which receives the new `open` value. Pair it with a grain for two-way control.

```ts
import { grain } from '@grainular/grains';
import { Details, DetailsContent, DetailsSummary } from '@grainular/runes';

const open = grain(false);

export const Advanced = () =>
    Details({
        open,
        onToggle: open.set,
        children: [
            DetailsSummary({ children: 'Advanced options' }),
            DetailsContent({ children: 'Retry limit, timeouts.' }),
        ],
    });
```

Use `style: 'ghost'` to drop the border, for example inside a `Panel`.

## Exclusive groups

Give several `Details` the same `name` and the browser keeps one open at a time, like an accordion. The group needs no script and degrades to independent disclosures in browsers without support.

```ts
import { html } from '@grainular/nord';
import { Details, DetailsContent, DetailsSummary } from '@grainular/runes';

export const Faq = () => html`
    ${Details({
        name: 'faq',
        children: [
            DetailsSummary({ children: 'Can I change my plan?' }),
            DetailsContent({ children: 'Yes, at any time.' }),
        ],
    })}
    ${Details({
        name: 'faq',
        children: [
            DetailsSummary({ children: 'Do you offer refunds?' }),
            DetailsContent({ children: 'Within 30 days.' }),
        ],
    })}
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

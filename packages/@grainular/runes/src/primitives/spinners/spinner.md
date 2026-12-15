---
title: Spinner
description: Show that work is in progress.
playground:
    fields:
        label: { label: Label, initial: Saving changes }
        variant: { label: Variant, initial: primary, options: [primary, neutral, danger, success, warning] }
        size: { label: Size, initial: md, options: [sm, md, lg] }
---

## Usage

Use a spinner for a wait of unknown length, such as a save or a request. For work with a known amount, use a progress bar instead.

```ts
import { Spinner } from '@grainular/runes';

export const Saving = () => Spinner({ label: 'Saving changes' });
```

The component renders a `span` with `role="status"`. The label is visually hidden text inside it, so screen readers announce it and the animation stays silent. The default label is “Loading”. Use a specific one, such as “Saving changes”, and pass a reactive value to update it.

Render the spinner while work is running and remove it when the work finishes. A status that is already in the page when the work starts is announced more reliably than one added at the same moment.

## Appearance

| Option  | Values                                     | Default |
| ------- | ------------------------------------------ | ------- |
| variant | primary, neutral, danger, success, warning | primary |
| size    | sm, md, lg                                 | md      |

Both options accept reactive values. The spinner uses the current text color for its label, and `variant` only colors the ring.

## Reduced motion

The themes slow the animation when the visitor prefers reduced motion. The ring keeps turning slowly, so the state stays visible without fast movement.

## With other primitives

Place a spinner next to the text it describes. This is a copyable pattern, not a Button option.

```ts
import { html } from '@grainular/nord';
import { Button, Spinner } from '@grainular/runes';

export const SaveButton = () =>
    Button({
        disabled: true,
        children: html`${Spinner({ size: 'sm', label: 'Saving changes' })} Saving`,
    });
```

---
title: Progress
description: Show how much of a task is complete.
playground:
    props: { max: 100 }
    fields:
        label: { label: Label, initial: Uploading photos }
        value: { label: Value, initial: 65, min: 0, max: 100 }
        indeterminate: { label: Indeterminate, initial: false, omit: value }
        variant: { label: Variant, initial: primary, options: [primary, neutral, danger, success, warning] }
        size: { label: Size, initial: md, options: [sm, md, lg] }
---

## Usage

`Progress` renders a native `progress` element. Give it a label that names the task. The browser exposes the value and maximum to assistive technology.

```ts
import { Progress } from '@grainular/runes';

export const Upload = () => Progress({ label: 'Uploading photos', value: 3, max: 8 });
```

The default maximum is 1, so `value: 0.5` means half complete. For percentages use `max: 100`. Keep the maximum positive and the value between zero and the maximum.

## Indeterminate progress

Omit `value` while the amount of work is unknown. A value of zero means the task has a known total and has just started. Pass a grain to switch between states on the same element.

```ts
import { grain } from '@grainular/grains';
import { Progress } from '@grainular/runes';

export const uploaded = grain<number | undefined>(undefined);
export const Upload = () => Progress({ label: 'Uploading photos', value: uploaded, max: 8 });
```

Call `uploaded.set(3)` when three photos have uploaded. Set it back to `undefined` to remove the value. For a compact activity indicator, see [Spinner](/spinner).

## Appearance

| Option  | Values                                     | Default |
| ------- | ------------------------------------------ | ------- |
| variant | primary, neutral, danger, success, warning | primary |
| size    | sm, md, lg                                 | md      |

Size controls the thickness of the bar. Set its width with CSS. Both themes keep the indeterminate segment still when the visitor prefers reduced motion.

## Directive

Use `progress()` to style a native element with a visible label. The directive only sets appearance attributes. Keep the label, value and maximum in your markup.

```ts
import { html } from '@grainular/nord';
import { progress } from '@grainular/runes';

export const Upload = () => html`
    <label>Uploading photos <progress value="3" max="8" ${progress({ size: 'sm' })}></progress></label>
`;
```

---
title: Separator
description: Mark a thematic break between sections of content.
playground:
    fields:
        orientation: { label: Orientation, initial: horizontal, options: [horizontal, vertical] }
---

## Usage

`Separator()` renders a native `hr` element. Use it when the content changes topic. For a purely decorative line, use a CSS border.

```ts
import { html } from '@grainular/nord';
import { Separator } from '@grainular/runes';

export const Summary = () => html`
    <p>All changes have been saved.</p>
    ${Separator()}
    <p>Next, invite your team to review the draft.</p>
`;
```

## Orientation

The default orientation is `horizontal`. Use `vertical` between groups in a flex row or grid. The themed line stretches to the height of the row and has a minimum height of one em. Set the space around it with the parent's `gap`.

```ts
import { html } from '@grainular/nord';
import { Separator } from '@grainular/runes';

export const Status = () => html`
    <div style="display: flex; align-items: center; gap: 1rem">
        <span>Branch refactor</span>
        ${Separator({ orientation: 'vertical' })}
        <span>All checks passed</span>
    </div>
`;
```

## Directive

Apply `separator()` to an existing `hr`. Both APIs accept a reactive orientation. In headless mode, target `[data-rune="separator"][aria-orientation="vertical"]` in your CSS to draw a vertical line.

```ts
import { html } from '@grainular/nord';
import { separator } from '@grainular/runes';

export const Break = () => html`<hr ${separator()} />`;
```

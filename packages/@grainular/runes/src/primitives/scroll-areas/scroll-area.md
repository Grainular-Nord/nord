---
title: ScrollArea
description: Keep overflowing content in a region with native scrolling.
playground:
    props: { label: Preview content }
    fields:
        axis: { label: Axis, initial: 'y', options: [x, 'y', both] }
        children:
            label: Content
            initial: >
                The design review is on Thursday. Bring the latest mockups and a list of open questions.
                After the meeting, add any follow-up notes to the shared document and let the team know
                which decisions affect their work.
---

## Usage

`ScrollArea` renders a `div` with native scrolling. Use it where the surrounding layout limits the space available. The default axis is `'y'`. Use `'x'` for horizontal overflow and `'both'` when content can overflow in both directions. The axis can be reactive.

```ts
import { html } from '@grainular/nord';
import { ScrollArea } from '@grainular/runes';

export const Notes = () => html`
    <div style="display: grid; max-block-size: 12rem">
        ${ScrollArea({ label: 'Meeting notes', children: 'Bring the latest mockups to the review.' })}
    </div>
`;
```

Supply a short `label` for a scroll area users need to reach independently. It gives the region an accessible name and makes it keyboard focusable. Without a label, the component adds no landmark or explicit tab stop.

## Directive

Use `scrollArea()` on an existing container. When applying the directive to a named semantic element, you can provide the element's own label and keyboard focus attributes.

```ts
import { html } from '@grainular/nord';
import { scrollArea } from '@grainular/runes';

export const Activity = () => html`
    <section aria-label="Recent activity" tabindex="0" style="max-block-size: 12rem" ${scrollArea()}>
        <p>Design review scheduled for Thursday.</p>
    </section>
`;
```

With a Runes stylesheet loaded, headless regions keep native scrolling and the browser's scrollbar appearance. If you load no Runes CSS, use `data-rune="scroll-area"` and `data-axis` to apply your own overflow rules.

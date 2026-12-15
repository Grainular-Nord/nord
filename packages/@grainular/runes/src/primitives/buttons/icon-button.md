---
title: IconButton
description: Give an icon-only action an accessible name.
---

## Usage

Supply an icon fragment and a label that describes the action. The component renders the label as `aria-label`. It accepts the same action and appearance options as [Button](/button), defaulting to neutral and ghost.

```ts
import { html } from '@grainular/nord';
import { IconButton } from '@grainular/runes';

export const Close = (dismiss: () => void) =>
    IconButton({
        label: 'Close panel',
        icon: html`<span aria-hidden="true">×</span>`,
        onClick: dismiss,
    });
```

## Directive

Use `iconButton()` on your own button or link. Provide the accessible name on the element.

```ts
import { html } from '@grainular/nord';
import { iconButton } from '@grainular/runes';

export const Back = () => html` <a href="/" aria-label="Back to home" ${iconButton()}>←</a> `;
```

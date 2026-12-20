---
title: ButtonGroup
description: Join related buttons into a single control group with independent actions.
playground:
    props: { label: Export formats }
    fields:
        orientation: { label: Orientation, initial: horizontal, options: [horizontal, vertical] }
    children:
        - component: Button
          props: { children: CSV, style: outline, variant: neutral }
        - component: Button
          props: { children: JSON, style: outline, variant: neutral }
---

## Usage

Use `ButtonGroup` for related actions that belong together visually. Pass `Button` components or elements styled with `button()` as direct children. The themes join their edges and keep the outer corners rounded. Each control keeps its own behavior, accessible name, disabled state, and place in the tab order.

```ts
import { Button, ButtonGroup } from '@grainular/runes';

export const ExportActions = (downloadCsv: () => void, downloadJson: () => void) =>
    ButtonGroup({
        label: 'Export formats',
        children: [
            Button({ children: 'CSV', style: 'outline', onClick: downloadCsv }),
            Button({ children: 'JSON', style: 'outline', onClick: downloadJson }),
        ],
    });
```

The default orientation is `horizontal`. Use `vertical` to stack controls. Both orientations accept reactive values. Supply `label` to expose a named group to assistive technology.

Either theme stylesheet supplies the flex layout, including inside headless regions. The Runes and Aurora themes style the shared edges. Stacked groups use the same joined treatment from top to bottom.

## Split actions

Combine a primary action with an adjacent secondary control, such as a menu trigger. For solid buttons, a separator can make the boundary clear. The separator follows the group orientation.

```ts
import { Button, ButtonGroup, ButtonGroupSeparator } from '@grainular/runes';

export const SaveActions = (save: () => void, saveAs: () => void) =>
    ButtonGroup({
        label: 'Save actions',
        children: [
            Button({ children: 'Save', onClick: save }),
            ButtonGroupSeparator(),
            Button({ children: 'Save as', onClick: saveAs }),
        ],
    });
```

## Parts

Use `ButtonGroupText` for a non-interactive label and `ButtonGroupSeparator` for a decorative divider.

```ts
import { ButtonGroup, ButtonGroupText, Button } from '@grainular/runes';

export const Export = () =>
    ButtonGroup({
        label: 'Export format',
        children: [
            ButtonGroupText({ children: 'Export' }),
            Button({ children: 'CSV', style: 'outline' }),
            Button({ children: 'JSON', style: 'outline' }),
        ],
    });
```

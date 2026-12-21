---
title: Toolbar
description: Arrange related controls in a named group while preserving native keyboard behavior.
playground:
    fields:
        orientation: { label: Orientation, initial: horizontal, options: [horizontal, vertical] }
        style: { label: Style, initial: outline, options: [outline, ghost] }
        label: { label: Accessible name, initial: Editor actions }
        disabled: { label: Disable undo, initial: false }
    children:
        - component: ToolbarGroup
          props: { label: Formatting }
          children:
              - { component: Button, props: { children: Bold, variant: neutral, style: ghost, size: sm } }
              - { component: Button, props: { children: Italic, variant: neutral, style: ghost, size: sm } }
        - { component: ToolbarSeparator }
        - component: ToolbarGroup
          props: { label: History }
          children:
              - component: Button
                props: { children: Undo, variant: neutral, style: ghost, size: sm }
                bind: { disabled: disabled }
              - { component: Button, props: { children: Redo, variant: neutral, style: ghost, size: sm } }
---

## Usage

Give the toolbar a short, descriptive `label`. Add buttons and links directly, or use `ToolbarGroup` to name related actions. A decorative `ToolbarSeparator` follows the orientation of its parent. Each button owns its action and pressed state.

```ts
import { Button, Link, Toolbar, ToolbarGroup, ToolbarSeparator } from '@grainular/runes';

export const EditorTools = (undo: () => void, redo: () => void) =>
    Toolbar({
        label: 'Editor actions',
        children: [
            ToolbarGroup({
                label: 'History',
                children: [
                    Button({ children: 'Undo', style: 'ghost', onClick: undo }),
                    Button({ children: 'Redo', style: 'ghost', onClick: redo }),
                ],
            }),
            ToolbarSeparator(),
            Link({ href: '/shortcuts', children: 'Shortcuts' }),
        ],
    });
```

## Keyboard

Toolbar renders a named group. Tab and Shift + Tab move between controls in document order, skipping disabled buttons. Changing the orientation only changes the layout.

Try disabling Undo in the playground. Focus Italic and press Tab to move directly to Redo.

## Styling

Choose `style: 'ghost'` inside an existing surface. Both styles use `--runes-toolbar-gap` between controls. The default `outline` style also uses `--runes-toolbar-padding`, `--runes-toolbar-background`, `--runes-toolbar-border` and `--runes-toolbar-radius`.

---
title: Empty
description: Explain why a view has no content yet and offer a next step.
playground:
    children:
        - { component: EmptyIcon, props: { children: '+' } }
        - { component: EmptyTitle, bind: { children: title } }
        - { component: EmptyContent, bind: { children: content } }
        - component: EmptyActions
          children:
              - { component: Button, props: { children: New project, size: sm } }
    fields:
        title: { label: Title, initial: No projects yet }
        content: { label: Description, initial: Create a project to start collecting feedback. }
---

## Usage

Use `EmptyMedia` for an illustration or `EmptyIcon` for a decorative symbol. Place `EmptyContent` and `EmptyActions` after the description as needed.

```ts
import { Empty, EmptyTitle, EmptyDescription, EmptyActions, Button } from '@grainular/runes';

export const Projects = () =>
    Empty({
        children: [
            EmptyTitle({ children: 'No projects yet' }),
            EmptyDescription({ children: 'Create a project to collect feedback.' }),
            EmptyActions({ children: Button({ children: 'New project' }) }),
        ],
    });
```

## No results

If a filter hides every result, explain what happened and offer a way to clear the filter in `EmptyActions`. Announce dynamic result counts in a nearby `role="status"` region. To frame the empty state, set `--runes-empty-border` and `--runes-empty-background` in your theme.

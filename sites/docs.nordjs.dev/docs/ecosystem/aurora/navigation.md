---
title: Pages and navigation
description: Map Markdown files to routes and give a section its own sidebar.
layout: docs
lastUpdated: true
links:
    prev:
        text: Aurora
        link: /ecosystem/aurora
    next:
        text: Interactive islands
        link: /ecosystem/aurora/islands
---

# Pages and navigation

## Organize the content

Move the first page into `docs/` and add two pages for a handbook. Use `layout: docs` in the frontmatter of all three pages so Aurora renders the sidebar.

```text
aurora.config.ts
docs/
    index.md
    handbook/
        index.md
        releases.md
```

Aurora uses `index.md` for the directory route. The handbook opens at `/handbook` and its release guide at `/handbook/releases`.

For example, the release page can start with this Markdown.

```md title="docs/handbook/releases.md"
---
title: Releases
layout: docs
---

# Releases

Record each release here.
```

## Select a sidebar by route

```ts title="aurora.config.ts"
import { defineConfig } from '@grainular/aurora';

export default defineConfig({
    content: 'docs/**/*.md',
    navigation: [
        {
            root: '/',
            label: 'Field notes',
            children: [
                { path: '/', label: 'Home' },
                { path: '/handbook', label: 'Handbook' },
            ],
        },
        {
            root: '/handbook',
            label: 'Handbook',
            children: [
                { path: '/handbook', label: 'Overview' },
                { path: '/handbook/releases', label: 'Releases' },
                { path: '/', label: 'Back to field notes' },
            ],
        },
    ],
});
```

The most specific matching `root` wins. Opening the release guide shows the Handbook group. Following Back to field notes returns to the main sidebar. Give several top-level groups the same root to show them together.

## Link the reading order

Sidebar links let readers jump anywhere. For a guided sequence, add a `links` block to the frontmatter of `docs/handbook/index.md`.

```yaml
links:
    next:
        text: Releases
        link: /handbook/releases
```

Add a corresponding `prev` link to the release guide. See [Aurora routing](https://aurora.nordjs.dev/routing) for more on paths.

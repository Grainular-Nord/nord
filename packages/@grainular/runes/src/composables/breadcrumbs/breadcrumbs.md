---
title: Breadcrumbs
description: Show where the current page sits in a hierarchy and link to its parents.
playground:
    props:
        items:
            - { label: Runes, href: / }
            - { label: Guide, href: /getting-started }
            - { label: Breadcrumbs }
    fields:
        separator: { label: Separator, initial: '/', options: ['/', '›', '→'] }
        label: { label: Accessible name, initial: Breadcrumb }
---

## Usage

Pass `items` in order from the top level to the current page. Each `href` creates a native link. The last item gets `aria-current="page"` even if it has an `href`. Omit its URL to render plain text.

```ts
import { Breadcrumbs } from '@grainular/runes';

export const ProjectTrail = () =>
    Breadcrumbs({
        items: [{ label: 'Home', href: '/' }, { label: 'Projects', href: '/projects' }, { label: 'Runes' }],
    });
```

Set `label` to localize the navigation landmark or distinguish it from another trail. Use `separator` to change the slash between items. An empty string omits the separators.

## Parts

Pass list items directly in `children` to control the layout. Include a `BreadcrumbSeparator` between items for a decorative divider. It accepts text or an icon and is hidden from assistive technology.

```ts
import { Breadcrumbs, BreadcrumbItem, BreadcrumbSeparator } from '@grainular/runes';

export const ProjectTrail = () =>
    Breadcrumbs({
        children: [
            BreadcrumbItem({ href: '/', children: 'Home' }),
            BreadcrumbSeparator({ children: '›' }),
            BreadcrumbItem({ href: '/projects', children: 'Projects' }),
            BreadcrumbSeparator({ children: '›' }),
            BreadcrumbItem({ children: 'Runes' }),
        ],
    });
```

With explicit parts, `BreadcrumbItem` assumes an item without an `href` is current. Set `current: true` for a linked current page or `current: false` for a plain ancestor. Mark only one item as current.

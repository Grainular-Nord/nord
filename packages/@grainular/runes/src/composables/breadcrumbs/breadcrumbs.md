---
title: Breadcrumbs
description: Show where the current page sits in a hierarchy and link to its parents.
playground:
    children:
        - { component: BreadcrumbItem, props: { href: /, children: Runes } }
        - { component: BreadcrumbSeparator, bind: { children: separator } }
        - { component: BreadcrumbItem, props: { href: /getting-started, children: Guide } }
        - { component: BreadcrumbSeparator, bind: { children: separator } }
        - { component: BreadcrumbItem, props: { children: Breadcrumbs } }
    fields:
        separator: { label: Separator, initial: '/', options: ['/', '›', '→'] }
        label: { label: Accessible name, initial: Breadcrumb }
---

## Usage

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

`BreadcrumbItem` assumes an item without an `href` is current. Set `current: true` for a linked current page or `current: false` for a plain ancestor. Mark only one item as current.

Set `label` to localize the navigation landmark or distinguish it from another trail. Omit the separator components to show just the items.

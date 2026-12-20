---
title: Pagination
description: Navigate between pages using links supplied by your application.
playground:
    children:
        - { component: PaginationPrevious, props: { href: '?page=1' }, bind: { children: previousLabel } }
        - { component: PaginationItem, props: { href: '?page=1', children: '1' } }
        - { component: PaginationItem, props: { current: true, children: '2' } }
        - { component: PaginationItem, props: { href: '?page=3', children: '3' } }
        - { component: PaginationNext, props: { href: '?page=3' }, bind: { children: nextLabel } }
    fields:
        previousLabel: { label: Previous link, initial: Previous }
        nextLabel: { label: Next link, initial: Next }
        label: { label: Accessible name, initial: Search results }
---

## Usage

Pass the parts in display order as `children`. Set `current: true` on one `PaginationItem`. Without an `href`, it renders as text with `aria-current="page"`. Give it an `href` to keep it linked. Use `PaginationEllipsis()` for a gap in the sequence.

```ts
import { Pagination, PaginationPrevious, PaginationItem, PaginationEllipsis, PaginationNext } from '@grainular/runes';

export const Results = () =>
    Pagination({
        label: 'Search results',
        children: [
            PaginationPrevious({ href: '?page=1' }),
            PaginationItem({ href: '?page=1', children: '1' }),
            PaginationItem({ current: true, children: '2' }),
            PaginationItem({ href: '?page=3', children: '3' }),
            PaginationEllipsis(),
            PaginationItem({ href: '?page=12', children: '12' }),
            PaginationNext({ href: '?page=3' }),
        ],
    });
```

## Navigation

Omit `PaginationPrevious` on the first page and `PaginationNext` on the last. Pass `children` to either part to translate its link text. The links use native navigation with `rel="prev"` and `rel="next"`. Your application supplies the URLs, including any query parameters needed to preserve filters.

This example starts on the first page and uses a custom next link. The ellipsis is decorative and never receives focus.

```ts
import { Pagination, PaginationItem, PaginationEllipsis, PaginationNext } from '@grainular/runes';

export const Archive = () =>
    Pagination({
        label: 'Archive pages',
        children: [
            PaginationItem({ current: true, children: '1' }),
            PaginationItem({ href: '/archive/2', children: '2' }),
            PaginationEllipsis(),
            PaginationItem({ href: '/archive/8', children: '8' }),
            PaginationNext({ href: '/archive/2', children: 'Older posts' }),
        ],
    });
```

Use `PaginationPrevious` for the reverse direction. Both directional parts accept text or a fragment. Give icon-only links an accessible name with `VisuallyHidden`.

## Styling

Set `--runes-pagination-gap` to change the space between items and `--runes-pagination-item-size` to adjust the minimum width of page numbers. Links use the small button styles.

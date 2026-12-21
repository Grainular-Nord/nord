---
title: Table
description: Compare related values in rows and columns with native table semantics.
playground:
    children:
        - { component: TableCaption, bind: { children: caption }, optional: true }
        - component: TableHeader
          children:
              - component: TableRow
                children:
                    - { component: TableHeaderCell, props: { scope: col, children: Package } }
                    - { component: TableHeaderCell, props: { scope: col, children: Status } }
        - component: TableBody
          children:
              - component: TableRow
                children:
                    - { component: TableHeaderCell, props: { scope: row }, bind: { children: name } }
                    - component: TableCell
                      children:
                          - { component: Badge, props: { variant: success }, bind: { children: status } }
              - component: TableRow
                children:
                    - { component: TableHeaderCell, props: { scope: row, children: Aurora } }
                    - component: TableCell
                      children:
                          - { component: Badge, props: { variant: neutral, children: Queued } }
    fields:
        caption: { label: Caption, initial: Release checks }
        name: { label: First package, initial: Runes }
        status: { label: First status, initial: Passed }
---

## Usage

Place `TableCaption` first to give the table an accessible name. Use `TableHeaderCell` with `scope: 'col'` for column headings and `scope: 'row'` for the label of each row. Group data rows inside `TableBody`.

```ts
import { Table, TableCaption, TableHeader, TableBody, TableRow, TableHeaderCell, TableCell } from '@grainular/runes';

export const Checks = () =>
    Table({
        children: [
            TableCaption({ children: 'Release checks' }),
            TableHeader({
                children: TableRow({
                    children: [
                        TableHeaderCell({ scope: 'col', children: 'Package' }),
                        TableHeaderCell({ scope: 'col', children: 'Status' }),
                    ],
                }),
            }),
            TableBody({
                children: ['Runes', 'Aurora'].map((name) =>
                    TableRow({
                        children: [
                            TableHeaderCell({ scope: 'row', children: name }),
                            TableCell({ children: 'Passed' }),
                        ],
                    }),
                ),
            }),
        ],
    });
```

## Summary rows

Append `TableFooter` after the body for totals or summaries. Both cell components accept `colSpan` and `rowSpan`.

```ts
import { TableFooter, TableRow, TableCell } from '@grainular/runes';

export const Summary = () =>
    TableFooter({
        children: TableRow({
            children: TableCell({ colSpan: 2, children: 'All checks passed' }),
        }),
    });
```

## Layout

Wrap a wide table in [ScrollArea](/scroll-area) with `axis: 'x'` and a descriptive `label` for keyboard scrolling. Adjust row density with `--runes-table-cell-padding` and the space below the caption with `--runes-table-caption-gap`.

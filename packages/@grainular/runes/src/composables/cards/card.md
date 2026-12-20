---
title: Card
description: Group a heading, body and actions into one surface.
playground:
    children:
        - component: CardMedia
          children:
              - { component: AspectRatio, props: { ratio: '3 / 1', children: Q4 } }
        - { component: CardHeader, bind: { children: header } }
        - { component: CardContent, bind: { children: content } }
        - component: CardFooter
          children:
              - { component: Button, props: { size: sm }, bind: { children: footer }, optional: true }
    fields:
        footer: { label: Footer action, initial: Open report }
        header: { label: Header, initial: Quarterly report }
        content: { label: Body, initial: Revenue grew 12% compared with the previous quarter. }
---

## Usage

Pass parts directly in `children` to choose their order. Use `CardMedia` for edge-to-edge media and `CardFooter` for actions. To group several fragments inside a single content area, pass them as children of `CardContent`.

```ts
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@grainular/runes';

export const ReportCard = () =>
    Card({
        children: [
            CardHeader({
                children: [
                    CardTitle({ children: 'Quarterly report' }),
                    CardDescription({ children: 'October to December' }),
                ],
            }),
            CardContent({ children: 'Revenue grew 12%.' }),
        ],
    });
```

In a `.nord` template, nest the parts directly inside `Card`. The preprocessor passes sibling components as an ordered array.

```ts
import { html } from '@grainular/nord';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@grainular/runes';

export const ReportCard = () => html`
    <Card>
        <CardHeader>
            <CardTitle>Quarterly report</CardTitle>
            <CardDescription>October to December</CardDescription>
        </CardHeader>
        <CardContent>Revenue grew 12%.</CardContent>
    </Card>
`;
```

## Media

`Card` renders an `article`. Place `CardMedia` before the header for a full-width image. Give informative images meaningful alternative text and decorative images an empty `alt`.

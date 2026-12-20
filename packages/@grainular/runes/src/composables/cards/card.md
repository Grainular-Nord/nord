---
title: Card
description: Group a heading, body and actions into one surface with named slots.
playground:
    slots:
        media: { component: AspectRatio, props: { ratio: '3 / 1', children: 'Q4' } }
        footer: { component: Button, props: { size: sm } }
    fields:
        footer: { label: Footer action, initial: Open report }
        header: { label: Header, initial: Quarterly report }
        content: { label: Body, initial: Revenue grew 12% compared with the previous quarter. }
---

## Usage

Use `Card` for a self-contained summary, such as a report, a product or a person. It renders an `article` and places each slot in a fixed position: `media`, `header`, the body (`content`) and `footer`. Every slot is optional. A slot that you leave out renders nothing, so the card never shows an empty padded region.

```ts
import { Button, Card } from '@grainular/runes';

export const Report = () =>
    Card({
        header: 'Quarterly report',
        content: 'Revenue grew 12% compared with the previous quarter.',
        footer: Button({ children: 'Open', size: 'sm' }),
    });
```

Each slot takes text, a fragment or a list of fragments. Pass a list to `footer` for several actions, and a heading element to `header` to give the card a heading at the right level for the page.

```ts
import { html } from '@grainular/nord';
import { Button, Card } from '@grainular/runes';

export const Plan = () =>
    Card({
        header: html`<h3>Team plan</h3>`,
        content: 'Unlimited projects and shared workspaces.',
        footer: [
            Button({ children: 'Upgrade', size: 'sm' }),
            Button({ children: 'Compare', style: 'ghost', size: 'sm' }),
        ],
    });
```

## Media

The `media` slot sits above the header and runs to the edges of the card. Images and videos fill its width. Give an image meaningful `alt` text, or an empty one when it is decorative.

```ts
import { html } from '@grainular/nord';
import { Card } from '@grainular/runes';

export const Trail = () =>
    Card({
        media: html`<img src="/trail.jpg" alt="A path through a pine forest" />`,
        header: html`<h3>Pine Ridge trail</h3>`,
        content: '6 km loop, moderate.',
    });
```

## Parts

Use `children` instead of named slots to render your own layout directly inside the root.

Pass parts directly in `children` to choose their order. Use `CardMedia` for edge-to-edge media and `CardFooter` for actions. To group several fragments inside a single content area, pass them to `content`.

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

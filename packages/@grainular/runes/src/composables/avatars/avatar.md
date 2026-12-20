---
title: Avatar
description: Show a profile image with initials or an icon as a fallback.
playground:
    children:
        - { component: AvatarFallback, bind: { children: fallback } }
        - { component: AvatarImage, bind: { src: src }, optional: true }
    fields:
        label: { label: Accessible name, initial: Runes }
        src: { label: Image URL, initial: /rune.svg }
        fallback: { label: Initials, initial: R }
        size: { label: Size, initial: md, options: [sm, md, lg] }
---

## Usage

Keep the fallback and image as direct siblings. Their order is flexible. The label belongs to the avatar.

```ts
import { Avatar, AvatarFallback, AvatarImage } from '@grainular/runes';

export const Author = () =>
    Avatar({ label: 'Ada Lovelace', children: [AvatarImage({ src: '/ada.jpg' }), AvatarFallback({ children: 'AL' })] });
```

## Image loading

Clear the image URL in the playground to see the fallback. It appears in static HTML and while the image loads. If the request fails, the fallback stays visible. Use initials or a decorative icon inside `AvatarFallback`.

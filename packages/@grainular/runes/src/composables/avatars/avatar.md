---
title: Avatar
description: Show a profile image with initials or an icon as a fallback.
playground:
    fields:
        label: { label: Accessible name, initial: Runes }
        src: { label: Image URL, initial: /rune.svg }
        fallback: { label: Initials, initial: R }
        size: { label: Size, initial: md, options: [sm, md, lg] }
---

## Usage

Clear the image URL in the playground to see the fallback. It also appears while the image loads and stays visible if the request fails. The accessible name comes from `label` in both states.

```ts
import { Avatar } from '@grainular/runes';

export const Profile = (src?: string) => Avatar({ label: 'Ada Lovelace', fallback: 'AL', src, size: 'lg' });
```

Pass a non-interactive icon fragment as `fallback` when initials are unavailable. Static HTML shows the fallback until the component mounts.

## Parts

Keep the fallback and image as direct siblings. Their order is flexible. The label belongs to the avatar.

```ts
import { Avatar, AvatarFallback, AvatarImage } from '@grainular/runes';

export const Author = () =>
    Avatar({ label: 'Ada Lovelace', children: [AvatarImage({ src: '/ada.jpg' }), AvatarFallback({ children: 'AL' })] });
```

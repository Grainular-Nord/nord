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

## Directive

Use `avatar()` for styling your own markup. You control the accessible name and image loading.

```ts
import { html } from '@grainular/nord';
import { avatar } from '@grainular/runes';

export const Initials = () => html`<span ${avatar({ size: 'sm' })} role="img" aria-label="Ada Lovelace">AL</span>`;
```

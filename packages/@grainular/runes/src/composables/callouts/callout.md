---
title: Callout
description: Set a note, warning or error apart from the surrounding content.
playground:
    props: { icon: 'ⓘ' }
    slots:
        actions: { component: Button, props: { children: Rebuild, size: sm, style: outline } }
    fields:
        title: { label: Title, initial: Rebuild required }
        children: { label: Content, initial: Run the build after changing the Runes source. }
        variant: { label: Variant, initial: neutral, options: [primary, neutral, danger, success, warning] }
        announce: { label: Announce, initial: 'off', options: ['off', polite, assertive] }
---

## Usage

Use a callout for a short message that the reader should notice, such as a note in documentation or a warning about an account. It stays in place as part of the page. It does not pop up, time out or block anything, so use a dialog when a decision is required.

```ts
import { Callout } from '@grainular/runes';

export const RebuildNote = () =>
    Callout({
        title: 'Rebuild required',
        children: 'Run the build after changing the Runes source.',
    });
```

Use `variant` for the tone: `neutral` (the default), `primary`, `success`, `warning` or `danger`. Color supports the meaning but never replaces it, so say what happened in the title or text.

All slots except the content are optional. `icon` sits before the text and is hidden from assistive technology. `title` takes text or a heading element at the right level for the page. `actions` takes one or more buttons or links.

```ts
import { html } from '@grainular/nord';
import { Button, Callout } from '@grainular/runes';

export const TrialEnding = (upgrade: () => void) =>
    Callout({
        variant: 'warning',
        icon: html`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M12 9v4m0 4h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />
        </svg>`,
        title: html`<h3>Your trial ends in 3 days</h3>`,
        children: 'Upgrade to keep your projects and shared workspaces.',
        actions: [Button({ children: 'Upgrade', size: 'sm', onClick: upgrade })],
    });
```

## Announcements

By default a callout is part of the ordinary reading order. Set `announce: 'polite'` for a status update or `announce: 'assertive'` for an urgent alert.

For reliable polite announcements, mount the status region first and update its text when the event occurs. Keep the message short. Test with the assistive technologies your readers use.

```ts
import { grain } from '@grainular/grains';
import { html } from '@grainular/nord';
import { Callout } from '@grainular/runes';

export const message = grain('');
export const SaveStatus = () => Callout({ announce: 'polite', children: html`${message}` });
```

Call `message.set('Settings saved')` after saving. The directive preserves an existing role when you omit `announce`. Passing `'off'` explicitly removes the role on mount.

## Directive

Use `callout()` on your own element and mark the regions with `data-part` values of `icon`, `body`, `title`, `content` and `actions`. The title, content and actions belong inside the body.

```ts
import { html } from '@grainular/nord';
import { callout } from '@grainular/runes';

export const Experimental = () => html`
    <aside ${callout({ variant: 'primary' })}>
        <div data-part="body">
            <strong data-part="title">Experimental</strong>
            <p data-part="content">This API may change in a minor release.</p>
        </div>
    </aside>
`;
```

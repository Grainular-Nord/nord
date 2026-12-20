---
title: Callout
description: Set a note, warning or error apart from the surrounding content.
playground:
    children:
        - { component: CalloutIcon, props: { children: 'ⓘ' } }
        - component: CalloutBody
          children:
              - { component: CalloutTitle, bind: { children: title } }
              - { component: CalloutContent, bind: { children: content } }
              - component: CalloutActions
                children:
                    - { component: Button, props: { children: Rebuild, size: sm, style: outline } }
    fields:
        title: { label: Title, initial: Rebuild required }
        content: { label: Content, initial: Run the build after changing the Runes source. }
        variant: { label: Variant, initial: neutral, options: [primary, neutral, danger, success, warning] }
        announce: { label: Announce, initial: 'off', options: ['off', polite, assertive] }
---

## Usage

Place `CalloutIcon` alongside `CalloutBody`. Inside the body, combine a title, content and optional `CalloutActions`.

```ts
import { Callout, CalloutIcon, CalloutBody, CalloutTitle, CalloutContent } from '@grainular/runes';

export const Reminder = () =>
    Callout({
        children: [
            CalloutIcon({ children: 'ⓘ' }),
            CalloutBody({
                children: [
                    CalloutTitle({ children: 'New version available' }),
                    CalloutContent({ children: 'Restart to finish the update.' }),
                ],
            }),
        ],
    });
```

## Announcements

Use `variant` to convey tone and explain what happened in the message itself. Callouts are silent by default. Choose `announce: 'polite'` for status updates or `announce: 'assertive'` for urgent alerts. For status updates, mount the region first and change its content when the event occurs.

---
title: Sharing styles
description: Share one stylesheet across component instances and vary their appearance with classes.
layout: docs
lastUpdated: true
links:
    prev:
        text: Selector scope
        link: /ecosystem/styled/scope
---

# Sharing styles

## Keep the style fragment stable

A list of badges often needs just two appearances. Define the rules once and select a class for each badge.

```ts title="badge.ts"
import { html } from '@grainular/nord';
import { css, withStyles } from '@grainular/styled';

const styles = css`
    .badge {
        padding: 0.25rem 0.5rem;
    }
    .open {
        color: var(--status-open, seagreen);
    }
    .closed {
        color: var(--status-closed, slategray);
    }
`;

export const Badge = (status: 'open' | 'closed') =>
    withStyles(
        () => html`<span class="badge ${status}">${status}</span>`,
        () => styles,
    );
```

The first badge installs the stylesheet. Later badges reuse it because the style fragment has the same identifier. Creating a new `css` fragment inside every call would allocate a new identifier and cache a separate stylesheet for each badge.

## Vary the theme

Define `--status-open` or `--status-closed` on a parent to change the colors for all badges within it. The fallback colors apply when the parent leaves those properties unset.

Interpolations in `css` are evaluated when the style fragment is created. For a class that changes while a component is mounted, bind a [reactive attribute](/directives/events-and-attributes#reactive-attributes) in the template.

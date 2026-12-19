---
title: Empty
description: Explain why a view has no content yet and offer a next step.
playground:
    props: { icon: '+' }
    slots:
        actions: { component: Button, props: { children: New project, size: sm } }
    fields:
        title: { label: Title, initial: No projects yet }
        children: { label: Description, initial: Create a project to start collecting feedback. }
---

## Usage

Use `Empty` where a list, table or search would otherwise show nothing: before the first item exists, after a filter removes every result, or when an inbox is cleared. Say what is missing and, when there is one, offer the action that fills it.

```ts
import { Button, Empty } from '@grainular/runes';

export const NoProjects = (create: () => void) =>
    Empty({
        title: 'No projects yet',
        children: 'Create a project to start collecting feedback.',
        actions: Button({ children: 'New project', onClick: create }),
    });
```

All slots except the description are optional, and a slot you leave out renders nothing. `icon` sits above the title and is hidden from assistive technology. `title` takes text or a heading element at the right level for the page. `actions` takes one or more buttons or links.

An empty state has no border or background of its own, so it blends into whatever contains it, such as a `Card`, a `Panel` or a table body. To give every empty state a frame, set the `--runes-empty-border` and `--runes-empty-background` tokens in your theme:

```css
:root {
    --runes-empty-border: 1px solid var(--runes-border);
    --runes-empty-background: var(--runes-surface);
}
```

## No results

Write empty states that explain the cause. A filtered view should say that nothing matched and offer a way back, rather than suggesting that no data exists.

```ts
import { html } from '@grainular/nord';
import { Button, Empty } from '@grainular/runes';

export const NoResults = (query: string, clear: () => void) =>
    Empty({
        icon: html`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
        </svg>`,
        title: html`<h3>No matches for “${query}”</h3>`,
        children: 'Check the spelling or try a broader search.',
        actions: [Button({ children: 'Clear search', style: 'outline', onClick: clear })],
    });
```

When the empty state replaces results after a search, the change happens without a page load. Announce the result count elsewhere, for example in a `role="status"` region next to the search field, so screen reader users learn that the search finished.

## Directive

Use `empty()` on your own element and mark the regions with `data-part` values of `icon`, `title`, `content` and `actions`.

```ts
import { html } from '@grainular/nord';
import { empty } from '@grainular/runes';

export const InboxZero = () => html`
    <section ${empty()}>
        <h2 data-part="title">You're all caught up</h2>
        <p data-part="content">New messages will appear here.</p>
    </section>
`;
```

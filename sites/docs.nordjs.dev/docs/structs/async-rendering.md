---
title: Async rendering
description: Represent pending, resolved, and failed asynchronous work.
layout: docs
lastUpdated: true
links:
    prev:
        text: Lists
        link: /structs/lists
    next:
        text: Other built-ins
        link: /structs/built-ins
---

# Async rendering

Use `$await` for a promise, `$suspend` for a component that loads asynchronously, and `$try` for a synchronous render that might throw.

## `$await`

Pass `$await` a promise and define the fragment for its fulfilled value. The promise affects only this region of the page.

```ts
import { $await, html } from '@grainular/nord';

const user = fetch('/api/user').then((response) => {
    if (!response.ok) throw new Error('Could not load the profile');
    return response.json() as Promise<{ name: string }>;
});

const Profile = () => html`${$await(user).$then((value) => html`<h1>${value.name}</h1>`)}`;
```

## Pending content

Use `.$pending` to render while the promise is unresolved. Include this branch when rendering on the server because `renderToString` reads it synchronously.

```ts
$await(user)
    .$then((value) => html`<h1>${value.name}</h1>`)
    .$pending(() => html`<p aria-busy="true">Loading profile…</p>`);
```

## Resolved content

`.$then` receives the resolved value. It returns an ordinary fragment, so resolved content can contain components, directives, and further control flow.

## Error content

Add `.$catch` to display a local failure state. The callback receives the rejection reason.

```ts
$await(user)
    .$then((value) => html`<h1>${value.name}</h1>`)
    .$pending(() => html`<p>Loading profile…</p>`)
    .$catch(() => html`<p>Could not load the profile.</p>`);
```

## `$suspend`

`$suspend` is a compact form for components that may return a fragment or a promise of one. It is especially useful for lazy imports.

```ts title="settings.ts"
import { html } from '@grainular/nord';

export const SettingsPanel = () => html`<h2>Settings</h2>`;
```

```ts title="app.ts"
import { $suspend, html } from '@grainular/nord';

const Settings = () =>
    html`${$suspend(() => import('./settings').then(({ SettingsPanel }) => SettingsPanel()), {
        pending: () => html`<p>Loading settings…</p>`,
        error: () => html`<p>Settings are unavailable.</p>`,
    })}`;
```

## `$try`

`$try` is a synchronous error boundary for rendering code that might throw. It catches errors during initial rendering and hydration. Errors in event handlers and later promise rejections fall outside the boundary.

For example, `toISOString()` throws for an invalid date. Calling `Timestamp(NaN)` renders the fallback.

```ts
import { $try, html } from '@grainular/nord';

const Timestamp = (seconds: number) => html`
    ${$try(() => html`<time>${new Date(seconds * 1000).toISOString()}</time>`).$catch(() => html`<p>Invalid date.</p>`)}
`;
```

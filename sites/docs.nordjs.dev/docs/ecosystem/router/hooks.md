---
title: Hooks and redirects
description: Redirect old links, guard a route, and follow the order of navigation hooks.
layout: docs
lastUpdated: true
links:
    prev:
        text: Links and navigation
        link: /ecosystem/router/navigation
    next:
        text: Lazy routes and data
        link: /ecosystem/router/loading
---

# Hooks and redirects

A route’s `use` array contains hooks. Choose a hook according to which page you need to inspect.

| Hook   | Receives                                     | Typical use             |
| ------ | -------------------------------------------- | ----------------------- |
| `post` | The route being left                         | Check for unsaved edits |
| `pre`  | The requested destination                    | Redirect an old URL     |
| `load` | The destination after its component resolves | Start background work   |

Despite its name, `post` runs **before** the destination opens. On the first visit there is no previous route, so the router starts with `pre`.

## Keep old bookmarks working

```ts title="routes.ts"
import { html } from '@grainular/nord';
import { load, post, pre, type Route } from '@grainular/router';

export const routes: Route[] = [
    {
        path: '/work',
        component: () => html``,
        use: [pre(({ redirect }) => redirect('/projects'))],
    },
    {
        path: '/projects',
        component: () => html`<a href="/projects/42">Open project</a>`,
        use: [post(({ path }) => console.log('Leaving', path))],
    },
    {
        path: '/projects/:id',
        component: () => html`<h1>Project details</h1>`,
        use: [
            pre(({ params }) => console.log('Opening', params.id)),
            load(async ({ path }) => {
                console.log('Starting work for', path);
            }),
        ],
    },
];
```

Pass `routes` to `createRouter('/', routes)` and mount the [outlet](/ecosystem/router#mount-an-outlet). Visiting `/work` redirects to `/projects`. Following the project link logs “Leaving /projects”, “Opening 42”, then “Starting work for /projects/42”.

## Stop or redirect

`pre` and `post` run synchronously. Returning `false` stops the remaining checks and cancels that navigation. For example, attach this hook to an editor route and supply a function that compares the current draft with the saved version.

```ts title="leave-editor.ts"
import { post } from '@grainular/router';

export const confirmLeave = (hasEdits: () => boolean) =>
    post(() => !hasEdits() || window.confirm('Discard unsaved changes?'));
```

This guard covers navigations handled by the router. Closing a tab or leaving for an unmatched URL bypasses it.

Calling `redirect(path)` schedules a different destination. Only the first requested redirect is followed. Keep the target outside the redirect condition to avoid a loop.

## Read the right values

Hooks receive `path`, `resolved`, `params`, and `query`. During `pre` and `load`, use those arguments for the destination. The router publishes the new grains after it starts the load hooks.

The router does not wait for `load` promises or use their results to block navigation. Handle failures inside the hook. For work the page depends on, see [lazy routes and data](/ecosystem/router/loading).

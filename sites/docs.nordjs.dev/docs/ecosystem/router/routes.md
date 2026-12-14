---
title: Route parameters and queries
description: Read path parameters and query values as reactive bindings.
layout: docs
lastUpdated: true
links:
    prev:
        text: Router
        link: /ecosystem/router
    next:
        text: Links and navigation
        link: /ecosystem/router/navigation
---

# Route parameters and queries

A project ID identifies a page. A query parameter can select a view within that page. In `/projects/42?tab=activity`, `42` is the ID and `activity` is the selected tab.

## Read the current match

```ts title="main.ts"
import { derived } from '@grainular/grains';
import { html, mount } from '@grainular/nord';
import { $outlet, createRouter } from '@grainular/router';

const router = createRouter('/', [
    { path: '/', component: () => html`<p>Choose a project.</p>` },
    { path: '/projects/:id', component: () => Project() },
]);

const id = router.params.select((params) => params.id ?? '');
const tab = derived(router.query, (query) => query.tab ?? 'overview');

const Project = () =>
    html`<h1>Project ${id}</h1>
        <p>Tab: ${tab}</p>`;

const App = () => html`
    <a href="/projects/42">Overview</a>
    <a href="/projects/42?tab=activity">Activity</a>
    ${$outlet({ for: router })}
`;

mount(App, { to: document.querySelector('#app') });
```

The router creates the destination fragment before it publishes the new parameters. Interpolate `id` directly so the heading receives the current value when the fragment mounts. Calling `id()` during component creation can read the previous match.

## Match order and base paths

The first matching pattern wins. Put `/projects/new` before `/projects/:id` so the literal word `new` never becomes a project ID.

With a base of `/app/`, the relative path `projects/:id` resolves to `/app/projects/:id`. A leading slash starts at the site root.

## Inspect navigation

Read `router.state().path` for the actual pathname and `router.state().resolved` for the matched pattern. Both start as `null`. Query values are strings. Repeated query keys keep the last value.

## Check a match without navigating

`router.match` accepts a `URL`. It returns a pair containing the matched pattern and the route definition, or `null` if no route matches. Use the instance you intend to mount. The following example runs on its own with a base of `/app/`.

```ts title="match.ts"
import { html } from '@grainular/nord';
import { createRouter } from '@grainular/router';

const router = createRouter('/app/', [
    { path: 'projects/new', component: () => html`<h1>New project</h1>` },
    { path: 'projects/:id', component: () => html`<h1>Project</h1>` },
]);

const match = router.match(new URL('https://example.org/app/projects/new'));
console.assert(match?.[1].path === 'projects/new');
```

The base resolves route definitions. In HTML links and calls to `navigate`, include the full pathname, such as `/app/projects/new`.

## Handle unknown paths

To show a client-side fallback inside the application, add a final route with `path: '/app/*'`. Keep it after all specific routes. A catch-all at `/*` also matches other paths on the site, including pages that you might want the browser to load normally.

For a direct visit, the server handles the request first. Configure your host to serve the application entry point under `/app/` while leaving asset and API requests alone.

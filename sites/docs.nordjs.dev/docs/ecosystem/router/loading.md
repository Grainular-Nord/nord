---
title: Lazy routes and data
description: Split page code into a separate module and render a loading state for page data.
layout: docs
lastUpdated: true
links:
    prev:
        text: Hooks and redirects
        link: /ecosystem/router/hooks
    next:
        text: View transitions
        link: /ecosystem/router/transitions
---

# Lazy routes and data

Loading a route’s code and loading its data have different effects on the outlet. The router waits for the component module before replacing the current page. Once the component is available, the page can display its own loading state while it fetches data.

## Load a component on demand

Export a component function from its own module. A default export lets you use the result of `import()` directly.

```ts title="reports.ts"
import { html } from '@grainular/nord';

export default function Reports() {
    return html`<h1>Reports</h1>`;
}
```

```ts title="main.ts"
import { html, mount } from '@grainular/nord';
import { $outlet, createRouter } from '@grainular/router';

const router = createRouter('/', [
    { path: '/', component: () => html`<h1>Home</h1>` },
    {
        path: '/reports',
        component: () =>
            import('./reports')
                .then((module) => module.default)
                .catch(() => () => html`<p role="alert">Could not load Reports. Reload to try again.</p>`),
    },
]);

const App = () => html`
    <nav><a href="/">Home</a> <a href="/reports">Reports</a></nav>
    <main>${$outlet({ for: router })}</main>
`;

mount(App, { to: document.querySelector('#app') });
```

While the import is pending, the previous page stays in the outlet. On a direct visit, the outlet starts empty. Place navigation or other content that should appear immediately outside the outlet.

Both the success and fallback branches resolve to a **component function**. Without a fallback you can use `component: () => import('./reports')` directly. An asynchronous route must resolve to a function or a module with a default component. For a named export, use `component: () => import('./reports').then((module) => module.Reports)` after changing the export accordingly.

## Show progress inside the page

To show the page heading before its data arrives, replace the contents of `reports.ts` with the following component. It expects `/api/reports` to return an array.

```ts title="reports-with-data.ts"
import { $await, createDirective, html } from '@grainular/nord';

export default function Reports() {
    const controller = new AbortController();
    const reports = fetch('/api/reports', { signal: controller.signal }).then((response) => {
        if (!response.ok) throw new Error('Request failed');
        return response.json() as Promise<unknown[]>;
    });

    return html`
        <section ${createDirective(() => () => controller.abort())}>
            <h1>Reports</h1>
            ${$await(reports)
                .$then((items) => html`<p>${items.length} reports</p>`)
                .$pending(() => html`<p>Loading reports…</p>`)
                .$catch(() => html`<p role="alert">Could not load the reports.</p>`)}
        </section>
    `;
}
```

The directive aborts the request when the section is removed. For a page that reloads data when filters change, [Resource](/ecosystem/resource) handles cancellation and retries. A `load` hook runs after the component is created, so the component cannot rely on its result being available during construction.

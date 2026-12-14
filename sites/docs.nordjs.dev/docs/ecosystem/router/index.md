---
title: Router
description: Match URLs and render pages with the browser’s Navigation API.
layout: docs
lastUpdated: true
links:
    prev:
        text: Ecosystem
        link: /ecosystem
    next:
        text: Route parameters and queries
        link: /ecosystem/router/routes
---

# Router

`@grainular/router` renders the component that matches the current URL. Keep the navigation and other shared UI outside `$outlet` so they stay mounted when the page changes.

## Installation

```bash
npm install @grainular/router @grainular/nord @grainular/grains
```

Router uses the browser’s [Navigation API](https://developer.mozilla.org/en-US/docs/Web/API/Navigation_API) and [URLPattern](https://developer.mozilla.org/en-US/docs/Web/API/URLPattern). Run this example in a browser that supports both. Serve the same application entry point at `/` and `/projects` so a direct visit or a refresh works on either page.

## Mount an outlet

```ts title="main.ts"
import { html, mount } from '@grainular/nord';
import { $outlet, active, createRouter } from '@grainular/router';

const router = createRouter('/', [
    { path: '/', component: () => html`<h1>Home</h1>` },
    { path: '/projects', component: () => html`<h1>Projects</h1>` },
]);

const App = () => html`
    <nav>
        <a href="/" ${active('current')}>Home</a>
        <a href="/projects" ${active('current')}>Projects</a>
    </nav>
    <main>${$outlet({ for: router })}</main>
`;

mount(App, { to: document.querySelector('#app') });
```

Open Projects, then use the browser’s Back button. The heading changes inside `<main>`. The `active` directive moves the `current` class to the link whose `href` matches the pathname. You can style that class with ordinary CSS.

## Where the router lives

Create one router for the application. `$outlet` attaches it and renders the initial match. Give each route a component function so it can produce a fresh fragment on navigation.

Each `main.ts` in this guide is a standalone entry point. When adding an example to an existing app, put its routes in the existing route array before calling `createRouter`. If you already have the same path, edit that route in place.

Routers in the same module share a pattern registry. The first matching pattern wins, even when it belongs to another router. Registering a second router for the same path can leave its outlet empty.

## Where to go next

- Give each project a [shareable URL](/ecosystem/router/routes) and [highlight its navigation link](/ecosystem/router/navigation).
- [Redirect old links](/ecosystem/router/hooks) or check for unsaved changes before leaving a page.
- [Load a page on demand](/ecosystem/router/loading) and [animate the outlet](/ecosystem/router/transitions).

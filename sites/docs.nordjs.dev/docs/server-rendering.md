---
title: Server rendering
description: Generate static HTML with Nørd and activate independent client applications.
layout: docs
lastUpdated: true
links:
    prev:
        text: Creating structs
        link: /structs/custom
    next:
        text: Tooling
        link: /tooling
---

# Server rendering

Use the same components in a static build, an HTTP handler, or a browser application. On the server, Nørd turns their fragments into HTML strings.

## `renderToString`

`renderToString` evaluates a component and returns its current HTML snapshot.

```ts title="page.ts"
import { html, renderToString } from '@grainular/nord';

export const Page = () => html`<main><h1>Hello from Nørd</h1></main>`;

const page = renderToString(Page);
// <main><h1>Hello from Nørd</h1></main>
```

Nørd does not add a document shell. Put the result into the HTML document your server or build process already creates.

```ts title="document.ts"
import { renderToString } from '@grainular/nord';
import { Page } from './page';

const document = `<!doctype html>
<html lang="en">
    <head><title>Example</title></head>
    <body>${renderToString(Page)}</body>
</html>`;
```

:::Caution
Keep untrusted text in ordinary text interpolations. HTML escaping alone cannot validate URLs or make arbitrary scripts safe. Only pass trusted markup to `$unsafeHtml` and custom snapshot callbacks.
:::

## Static generation

Static generation is the natural use of server rendering: evaluate each route during a build, then write the resulting document to the output directory. The browser receives ordinary HTML that works before JavaScript loads.

Aurora uses this model for documentation pages, but Nørd itself has no dependency on Aurora. Any build tool, server runtime, or file writer can call `renderToString`.

## Client activation

`mount` activates a browser application by creating a fresh DOM fragment, connecting its reactive bindings, then replacing the target's existing children in one operation.

```ts title="client.ts"
import { mount } from '@grainular/nord';
import { Counter } from './counter';

mount(Counter, { to: document.querySelector('#counter') });
```

Mounting replaces the server-rendered nodes inside the target. Any edits a visitor made to those nodes before mounting, such as text entered in a form, are lost.

## Island architecture

Render the static page normally, then reserve small, independent hosts for the parts that require a browser. Each island can load and mount independently.

```html title="page.html"
<article>
    <h1>Mostly static content</h1>
    <div id="newsletter-signup"></div>
    <div id="counter"></div>
</article>
```

```ts title="islands.ts"
import { mount } from '@grainular/nord';
import { Counter } from './counter';
import { NewsletterSignup } from './newsletter-signup';

mount(NewsletterSignup, { to: document.querySelector('#newsletter-signup') });
mount(Counter, { to: document.querySelector('#counter') });
```

Islands do not need a shared application root. They can communicate through ordinary shared modules, browser APIs, or the state layer you already use. An island may also live inside another Nørd application when that composition is useful.

## State and serialization

Each client mount creates fresh component state. The HTML snapshot contains the rendered output and leaves JavaScript closures on the server.

When the client needs server data, pass it explicitly through a suitable channel such as an API endpoint or the page URL.

## When to mount

Leave static articles, navigation links, and ordinary HTML forms in place. Mount only the regions that need reactive state or browser APIs.

---
title: Getting started
description: Set up a Nørd project or use Nørd directly in the browser.
layout: docs
lastUpdated: true
links:
    prev:
        text: Overview
        link: /
    next:
        text: Templates and components
        link: /templates-and-components
---

# Getting started

Try Nørd in the [playground](https://playground.nordjs.dev) or open a [Vite and TypeScript project on StackBlitz](https://stackblitz.com/edit/grainular-nord-vite-ts?file=src%2Fapp.ts).

To work locally, create a project with the CLI or [use a CDN](#using-nrd-from-a-cdn) for a single HTML page.

## Installation

Run the CLI with your preferred package manager.

:::CodeGroup{label="Create a Nørd project"}

```bash title="npm"
npm create @grainular/nord@latest
```

```bash title="pnpm"
pnpm create @grainular/nord@latest
```

```bash title="Bun"
bun create @grainular/nord
```

:::

Choose a directory and a template. **Nørd Web** uses native browser modules. **Nørd Vite** includes a development server and bundler, with a choice of JavaScript or TypeScript. The CLI can install dependencies and start the Vite server for you.

## Existing projects

Install the renderer and the optional Grains package used throughout these examples.

:::CodeGroup{label="Install manually"}

```bash title="npm"
npm install @grainular/nord @grainular/grains
```

```bash title="pnpm"
pnpm add @grainular/nord @grainular/grains
```

```bash title="Bun"
bun add @grainular/nord @grainular/grains
```

:::

Already have a state library? Install just `@grainular/nord` and connect your state through the [subscribable interface](/reactivity#subscribable-values).

## Using Nørd from a CDN

Save this page as `index.html` and serve it with a local HTTP server. The browser loads both libraries as ES modules.

```html title="index.html"
<!doctype html>
<html lang="en">
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>My Nørd application</title>
    </head>
    <body>
        <main id="app"></main>

        <script type="module">
            import { html, mount, on } from 'https://unpkg.com/@grainular/nord@2.5.0/dist/esm/index.mjs';
            import { grain } from 'https://unpkg.com/@grainular/grains@2.5.0/dist/esm/index.mjs';

            const count = grain(0);
            const App = () => html`
                <button ${on('click', () => count.update((value) => value + 1))}>Count: ${count}</button>
            `;

            mount(App, { to: document.querySelector('#app') });
        </script>
    </body>
</html>
```

Click the button to increment the count. The browser runs this JavaScript directly, with no build step.

## Project setup

The Vite TypeScript starter includes these files by default.

```text
my-app/
├── index.html
├── package.json
├── public/
│   └── nord-logo.svg
├── tsconfig.json
└── src/
    ├── app.ts
    ├── logo.ts
    ├── main.ts
    └── style.css
```

`index.html` provides the application root. `src/main.ts` mounts the `App` component from `src/app.ts`. Try editing its template and saving the file.

If you skipped automatic setup, open the project directory, install dependencies, and start the development server.

:::CodeGroup{label="Run the project"}

```bash title="npm"
npm install
npm run dev
```

```bash title="pnpm"
pnpm install
pnpm dev
```

```bash title="Bun"
bun install
bun run dev
```

:::

Run the starter’s `build` script to create production assets and `preview` to inspect them locally.

## Next steps

Continue with [Templates and components](/templates-and-components) to build your first component, then [Reactivity and grains](/reactivity) to add state.

---
title: Tooling
description: Editors, formatting, debugging, and browser tools for Nørd projects.
layout: docs
lastUpdated: true
links:
    prev:
        text: Server rendering
        link: /server-rendering
    next:
        text: API reference
        link: /api-reference
---

# Tooling

Nørd components are JavaScript or TypeScript functions, and templates are tagged template literals. Use your existing editor, formatter, and browser debugger.

## Editors

### VS Code

Install [Nørd for VS Code](https://marketplace.visualstudio.com/items?itemName=iamsebastiandev.grainular-nord-vscode) for HTML highlighting, element completion, HTML comments, and folding in Nørd templates.

### Zed

[Zed](https://zed.dev/) supports tagged templates in its built-in language tooling, so it works well with Nørd templates without an additional extension.

## Formatting

Choose [Prettier](https://prettier.io/) or [Oxfmt](https://oxc.rs/docs/guide/usage/formatter) in the Vite starter to format your source files and embedded HTML templates.

## Debugging

Nørd does not need a dedicated browser-devtools extension. Use your browser's regular developer tools to inspect the rendered DOM, styles, events, network activity, and performance. Nørd renders standard DOM nodes, so the Elements panel shows the same nodes the browser is operating on.

Use the editor or browser debugger for breakpoints in components, directives, event handlers, and callbacks. A regular `debugger` statement works too:

```ts title="counter.ts"
import { html, on } from '@grainular/nord';

export const Counter = () => {
    const increment = () => {
        debugger;
        // Inspect local values and step through ordinary TypeScript here.
    };

    return html`<button ${on('click', increment)}>Increment</button>`;
};
```

When a problem involves state updates, start by placing a breakpoint where the value changes or where its callback runs. When it involves rendering, inspect the resulting DOM in the Elements panel. This is usually more direct than switching to framework-specific tools.

## Experimental preprocessor

[`@grainular/preprocessor`](https://github.com/Grainular-Nord/nord/tree/main/packages/@grainular/preprocessor) is an experiment with writing components as tags, such as `<Card title="Hi" />`, in `.nord` files. It is not needed to use Nørd, is not recommended for production, and can change or be removed in any release.

It requires a release candidate of TypeScript 7.1 and some additional setup, which its README describes.

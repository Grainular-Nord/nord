---
title: Nørd Overview
description: Nørd's core ideas and a quick tour of its rendering API.
layout: docs
lastUpdated: true
links:
    next:
        text: Getting started
        link: /getting-started
---

# Nørd

Nørd is a small JavaScript library for building reactive UIs. Write components as functions, describe markup with HTML template literals, and bind state directly to the DOM.

[Get started](/getting-started) or [try Nørd in the playground](https://playground.nordjs.dev).

## Tenets

Simplicity, developer experience, and staying close to the browser guide Nørd’s design. These tenets are non-negotiable.

### Philosophy

- **Nørd** is a JavaScript library for building reactive UIs.
- **Nørd’s runtime** has zero third-party dependencies.
- **Nørd** fully supports TypeScript and works equally well with plain JavaScript.
- **Nørd** requires no build tools and integrates with modern build setups.
- **Nørd** treats performance as a design priority. We work to keep it competitive.
- **Nørd** stays small and focused. We aim for a fully tree-shakable runtime under 10 kB.

### Architecture & Reactivity

- **Nørd** does not prescribe a reactive primitive. Any value that implements the [`Subscribable` interface](/reactivity#subscribable-values) works.
- **Nørd** updates only the affected parts of the DOM, without diffing, rerendering components, or using a virtual DOM.
- **Nørd** uses ordinary functions and closures to express state and UI.
- **Nørd** lets you compose UIs declaratively and access the DOM imperatively.
- **Nørd** uses native browser features wherever possible.

## Core concepts

- [Templates and components](/templates-and-components) describe the HTML to render. Call a component to get a fragment.
- [Reactive values](/reactivity) keep text and attributes in sync with state.
- [Directives](/directives) attach behavior to individual elements.
- [Structs](/structs) manage regions of the DOM, including conditional branches and lists.
- [Server rendering](/server-rendering) produces static HTML. Mount interactive components where you need them.

## Performance trade-offs

Nørd parses templates at runtime. Creating a large table can be expensive, but updating a single bound cell leaves the surrounding rows in place.

Compare initial creation and updates separately in [JS Benchmarks](https://jsbenchmarks.com/) and [js-framework-benchmark](https://krausest.github.io/js-framework-benchmark/). Results vary by browser, hardware, and workload.

## Ecosystem

Explore the [Nørd ecosystem](/ecosystem) and install the packages your project needs.

- [`@grainular/forms`](/ecosystem/forms) provides reactive controls, validation, bindings, and error rendering.
- [`@grainular/router`](/ecosystem/router) provides client-side routing, navigation, outlets, hooks, and transitions.
- [`@grainular/resource`](/ecosystem/resource) provides abortable reactive asynchronous resources.
- [`@grainular/silo`](/ecosystem/silo) provides small selector-based stores.
- [`@grainular/styled`](/ecosystem/styled) provides scoped component styles.
- [`@grainular/custom-elements`](/ecosystem/custom-elements) exposes Nørd components as platform custom elements.
- [`@grainular/aurora`](/ecosystem/aurora) builds static documentation and content sites with optional independent islands.

For internationalization, use the browser’s `Intl` APIs or a library of your choice.

## Examples

### Hello World

```ts title="app.ts"
import { html, mount } from '@grainular/nord';

const App = () => html`Hello World`;

mount(App, { to: document.querySelector('#app') });

// Inline version
// mount(() => html`Hello World`, { to: document.querySelector('#app') });
```

### Components are just functions

Pass props as an object and call the child component in the parent’s template.

```ts title="app.ts"
import { html } from '@grainular/nord';

const Greeting = ({ name }: { name: string }) => html`<h1>Hej, ${name}!</h1>`;

export const App = () => html`<main>${Greeting({ name: 'Nørd' })}</main>`;
```

[Templates and components](/templates-and-components) covers props, children, and composition.

### Component functions only run once per fragment

Nørd evaluates a component when its fragment is created, then maintains the reactive bindings and structs inside that fragment. It does not call the component again for every update.

```ts title="app.ts"
import { html } from '@grainular/nord';

export const App = () => {
    console.log('Created once');
    return html`<p>This fragment can still contain reactive values.</p>`;
};
```

### Grains are not scoped — unless you scope them

Each call to `Counter()` creates a button bound to the same module-level grain. Move `grain(0)` inside `Counter` to give each button its own count.

```ts title="counter.ts"
import { grain } from '@grainular/grains';
import { html, on } from '@grainular/nord';

export const count = grain(0);

export const Counter = () => html`
    <button ${on('click', () => count.update((value) => value + 1))}>Count: ${count}</button>
`;

export const App = () => html`${Counter()} ${Counter()}`;
```

[Reactivity and grains](/reactivity) explains local state, shared state, derived values, and other subscribable sources.

### Comments are just HTML comments

Templates use HTML syntax. Nothing special is required for a comment:

```ts title="app.ts"
import { html } from '@grainular/nord';

export const App = () => html`
    <main>
        <!-- This comment is invisible on the page. -->
    </main>
`;
```

### Directives get their hands on the DOM

Directives are small functions placed on an element. The built-in `on` directive attaches an event listener and cleans it up when the element leaves the document.

```ts title="button.ts"
import { html, on } from '@grainular/nord';

export const Button = () => html`<button ${on('click', () => console.log('Clicked'))}>Click me!</button>`;
```

[Directives](/directives) cover events, attributes, refs, portals, and custom directives.

### What if we used `$if`?

Structs manage dynamic regions rather than a property on a single element. `$if` replaces its region when the condition changes.

```ts title="status.ts"
import { grain } from '@grainular/grains';
import { $if, html } from '@grainular/nord';

const isReady = grain(true);

export const Status = () => html`
    ${$if(isReady)
        .$then(() => html`Ready`)
        .$else(() => html`Not ready`)}
`;
```

### Async is not an issue

Promises can have pending, resolved, and error fragments without introducing a separate component type.

```ts title="profile.ts"
import { $await, html } from '@grainular/nord';

const profile = fetch('/api/profile').then((response) => {
    if (!response.ok) throw new Error('Profile unavailable');
    return response.json() as Promise<{ name: string }>;
});

export const Profile = () => html`
    ${$await(profile)
        .$then((user) => html`<p>Hej, ${user.name}!</p>`)
        .$pending(() => html`<p>Loading...</p>`)
        .$catch((error) => html`<p>${error.message}</p>`)}
`;
```

### Lists are the final boss

`$each` tracks objects by reference. Keep each user object and update its name grain directly.

```ts title="users.ts"
import { grain } from '@grainular/grains';
import { $each, html } from '@grainular/nord';

const users = grain([
    { id: 'ada', name: grain('Ada') },
    { id: 'lin', name: grain('Lin') },
]);

export const Users = () => html`
    <ul>
        ${$each(users).$as((user) => html`<li>${user.name}</li>`)}
    </ul>
`;
```

Use `users()[0].name.set('Ada Lovelace')` to update the first name in place. Update the [list](/structs/lists) when users join, leave, or change position.

### If Nørd doesn’t have what you need, build it yourself

`createDirective` and `createStruct` expose the same extension points used by the built-in primitives.

```ts title="color.ts"
import { createDirective, html } from '@grainular/nord';

const color = (value: string) =>
    createDirective<HTMLElement>((node) => {
        node.style.backgroundColor = value;
    });

export const App = () => html`<p ${color('rebeccapurple')}>Custom directive.</p>`;
```

Learn how to build [custom directives](/directives/custom) and [custom structs](/structs/custom).

### Turns out HTML is a string

The same component model can produce static HTML on the server:

```ts title="server.ts"
import { renderToString } from '@grainular/nord';
import { App } from './app';

const html = renderToString(App);
```

[Server rendering](/server-rendering) explains static generation and independent islands.

## Next steps

[Create your first project](/getting-started) or explore the [API reference](/api-reference).

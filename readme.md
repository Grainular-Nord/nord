<h1 align="center">
  <img src="./sites/nordjs.dev/public/nord-logo.svg" width="112" height="112" alt="" />
  <br />
  Nørd
</h1>

<p align="center">A small JavaScript library for building reactive UIs with ordinary functions and HTML.</p>

<p align="center">
  <a href="https://docs.nordjs.dev">Documentation</a> ·
  <a href="https://playground.nordjs.dev">Playground</a> ·
  <a href="./contributing.md">Contributing</a> ·
  <a href="./license.md">MIT License</a>
</p>

<a id="-tenets-of-nord"></a>

## Tenets of Nørd

Simplicity, developer experience, and staying close to the browser guide Nørd’s design. These tenets are non-negotiable.

### Philosophy

- **Nørd** is a JavaScript library for building reactive UIs.
- **Nørd’s runtime** has zero third-party dependencies.
- **Nørd** fully supports TypeScript and works equally well with plain JavaScript.
- **Nørd** requires no build tools and integrates with modern build setups.
- **Nørd** treats performance as a design priority. We work to keep it competitive.
- **Nørd** stays small and focused. We aim for a fully tree-shakable runtime under 10 kB.

### Architecture & Reactivity

- **Nørd** does not prescribe a reactive primitive. Any value that implements the [`Subscribable` interface](https://docs.nordjs.dev/reactivity#subscribable-values) works.
- **Nørd** updates only the affected parts of the DOM, without diffing, rerendering components, or using a virtual DOM.
- **Nørd** uses ordinary functions and closures to express state and UI.
- **Nørd** lets you compose UIs declaratively and access the DOM imperatively.
- **Nørd** uses native browser features wherever possible.

## Get started

Create a Nørd app with the official CLI.

```sh
npm create @grainular/nord@latest
```

Choose **Nørd Vite** and let the CLI install dependencies and start the dev server. Open the local URL it prints, then edit `src/app.js` (JavaScript) or `src/app.ts` (TypeScript) to see your changes in the browser.

For a setup without a build step, see [Using Nørd from a CDN](https://docs.nordjs.dev/getting-started#using-nrd-from-a-cdn).

## Example

```js
import { html, on } from '@grainular/nord';
import { grain } from '@grainular/grains';

function Team({ name }) {
    const score = grain(0);
    const addPoint = () => score.update((points) => points + 1);

    return html`<button ${on('click', addPoint)}>${name}: ${score}</button>`;
}

export function App() {
    return html`
        <main>
            <h1>Scoreboard</h1>
            ${Team({ name: 'Home' })} ${Team({ name: 'Away' })}
        </main>
    `;
}
```

Each call to `Team` creates its own `score`. Passing `score` directly into the template binds it to a text node. When Home scores, Nørd updates just that number without running `Team` or `App` again.

## Contributing

Bug reports, documentation fixes, and pull requests are welcome. The [contributing guide](./contributing.md) covers local setup, tests, and how to propose a change.

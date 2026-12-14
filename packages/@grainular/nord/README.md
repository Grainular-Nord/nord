# @grainular/nord

[Nørd](https://docs.nordjs.dev) is a small, dependency-free JavaScript library for building reactive UIs. Components are functions and templates are tagged HTML literals. Nørd supports TypeScript and runs in the browser without a build step.

## Installation

Install Nørd and the optional Grains package used below.

```bash
npm install @grainular/nord @grainular/grains
# or
bun add @grainular/nord @grainular/grains
```

## Usage

Add `<div id="app"></div>` to your page. This example uses [Grains](https://docs.nordjs.dev/reactivity) for state. Nørd works with any compatible subscribable value.

```ts
import { grain } from '@grainular/grains';
import { html, mount, on } from '@grainular/nord';

function Counter() {
    const count = grain(0);
    const increment = () => count.update((n) => n + 1);

    return html`<button ${on('click', increment)}>Count: ${count}</button>`;
}

mount(Counter, { to: document.querySelector('#app')! });
```

## Directives and structs

- **Directives** attach behavior to elements. In the counter, `on` registers the click listener. Use `createDirective` to define your own.
- **Structs** handle control flow in templates, including conditionals, loops, async content, and error boundaries. Use `createStruct` to define your own.

## Performance

Clicking the button updates just the bound text node. Nørd keeps the button in place without rerunning the component or diffing a virtual DOM.

Nørd parses templates at runtime, so creating large lists or tables can be more expensive than updating existing rows. Compare those workloads separately in [JS Benchmarks](https://jsbenchmarks.com/) and [js-framework-benchmark](https://krausest.github.io/js-framework-benchmark/). Results vary by browser, hardware, and methodology.

## Contributing

Bug reports, documentation fixes, and pull requests are welcome. See the [contributing guide](../../../contributing.md) for setup and testing instructions.

## License

[MIT](../../../license.md)

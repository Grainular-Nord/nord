# @grainular/custom-elements

Turn [Nørd](https://docs.nordjs.dev) components into native Web Components.

## Installation

```bash
npm install @grainular/custom-elements @grainular/nord
# or
bun add @grainular/custom-elements @grainular/nord
```

## Usage

```ts
import { createCustomElement } from '@grainular/custom-elements';
import { html, syncReactive } from '@grainular/nord';

createCustomElement(
    (ctx) => {
        const name = syncReactive({
            get: () => ctx.state().name ?? 'stranger',
            subscribe: ctx.state.subscribe,
        });

        return html`<p>Hello, ${name}!</p>`;
    },
    { selector: 'hello-greeting', attributes: ['name'] },
);
```

```html
<hello-greeting name="Nørd"></hello-greeting>
```

Changing the `name` attribute updates the greeting. The component receives the element instance as `ctx`.

- `ctx.state` — a reactive value containing the element's observed attributes
- `ctx.emit(event, payload)` — dispatch a `CustomEvent` from the element

## Options

Pass these options as the second argument to `createCustomElement`.

- `selector` — the custom element tag name (must contain a hyphen)
- `attributes` — attribute names to observe and expose via `ctx.state`
- `scoped` — render into a shadow root (default `true`)
- `styles` — an array of CSS strings adopted into the element's style root
- `onMount` / `onUnmount` — lifecycle callbacks

## Contributing

Bug reports, documentation fixes, and pull requests are welcome. See the [contributing guide](../../../contributing.md) for setup and testing instructions.

## License

[MIT](../../../license.md)

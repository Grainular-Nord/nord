# @grainular/styled

Scoped component styles for [Nørd](https://docs.nordjs.dev).

## Installation

```bash
npm install @grainular/styled @grainular/nord
# or
bun add @grainular/styled @grainular/nord
```

## Usage

```ts
import { css, withStyles } from '@grainular/styled';
import { html } from '@grainular/nord';

const Card = () =>
    withStyles(
        () => html`<div class="card">Hello</div>`,
        () => css`
            .card {
                padding: 1rem;
                border-radius: 0.5rem;
            }
        `,
    );
```

The `css` tag creates a style fragment with a scope identifier. `withStyles` returns a component fragment that applies the same identifier to the stylesheet selectors and the rendered elements.

## Contributing

Bug reports, documentation fixes, and pull requests are welcome. See the [contributing guide](../../../contributing.md) for setup and testing instructions.

## License

[MIT](../../../license.md)

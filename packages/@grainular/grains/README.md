# @grainular/grains

Grains are synchronous, subscribable values. Use them on their own or bind them directly to [Nørd](https://docs.nordjs.dev) templates.

## Installation

```bash
npm install @grainular/grains
# or
bun add @grainular/grains
```

## Usage

```ts
import { grain } from '@grainular/grains';

const count = grain(0);
const unsubscribe = count.subscribe((value) => console.log(value));

count.set(1); // Logs 1
count.update((n) => n + 1); // Logs 2
unsubscribe();

console.log(count()); // 2
```

## Primitives

- `grain` creates a writable value.
- `readonly` exposes a grain without its write methods.
- `derived` maps a grain to a new value.
- `combined` reads multiple grains as a tuple.
- `flattened` follows a grain that holds another grain.

Read more about [reactivity and grains](https://docs.nordjs.dev/reactivity).

## Contributing

Bug reports, documentation fixes, and pull requests are welcome. See the [contributing guide](../../../contributing.md) for setup and testing instructions.

## License

[MIT](../../../license.md)

# @grainular/resource

Manage async data, loading state, and cancellation with [Nørd](https://docs.nordjs.dev) and [Grains](https://docs.nordjs.dev/reactivity).

## Installation

```bash
npm install @grainular/resource @grainular/grains
# or
bun add @grainular/resource @grainular/grains
```

## Usage

```ts
import { resource } from '@grainular/resource';
import { grain } from '@grainular/grains';

const userId = grain(1);

const user = resource(
    async ({ abortSignal }) => {
        const response = await fetch(`/api/users/${userId()}`, { signal: abortSignal });
        if (!response.ok) throw new Error(`Request failed (${response.status})`);
        return response.json();
    },
    [userId], // re-fetches whenever userId changes
);

user.state.subscribe((state) => {
    if (state === 'idle') console.log(user.data());
    if (state === 'error') console.error(user.error());
});
```

`resource(fetcher, deps?)` starts immediately. When a dependency changes, it aborts the previous request and starts a new one. Pass `abortSignal` to `fetch` so it can cancel the request.

Read `state()` for the current status (`pending`, `idle`, or `error`). The `pending` and `idle` grains expose boolean flags. Read `data()` when idle and `error()` when a request fails.

## Resource methods

- `refresh()` — rerun the fetcher
- `abort()` — cancel the current request without changing `data`
- `mutate(next)` — set `data` directly without fetching
- `destroy()` — unsubscribe from dependencies and abort any in-flight request

## Contributing

Bug reports, documentation fixes, and pull requests are welcome. See the [contributing guide](../../../contributing.md) for setup and testing instructions.

## License

[MIT](../../../license.md)

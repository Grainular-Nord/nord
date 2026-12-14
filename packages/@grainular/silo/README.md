# @grainular/silo

Manage shared state with [Grains](https://docs.nordjs.dev/reactivity), actions, subscriptions, and derived selectors.

## Installation

```bash
npm install @grainular/silo @grainular/grains
# or
bun add @grainular/silo @grainular/grains
```

## Usage

```ts
import { silo } from '@grainular/silo';

type CounterStore = {
    count: number;
    increment: () => void;
};

const counterStore = silo<CounterStore>((set) => ({
    count: 0,
    increment: () => set({ count: counterStore().count + 1 }),
}));

const count = counterStore.select((state) => state.count);
const unsubscribe = count.subscribe((value) => console.log(value));

counterStore().increment(); // Logs 1
unsubscribe();
```

Call `counterStore()` to read the current state. Define the state and actions in `CounterStore`, then use `set` inside actions to update the store.

`counterStore.subscribe` receives every store update. A selector such as `count` only notifies subscribers when its selected value changes.

## Contributing

Bug reports, documentation fixes, and pull requests are welcome. See the [contributing guide](../../../contributing.md) for setup and testing instructions.

## License

[MIT](../../../license.md)

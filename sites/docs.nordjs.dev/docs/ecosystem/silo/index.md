---
title: Silo
description: Share state through actions and subscribe to selected values.
layout: docs
lastUpdated: true
links:
    prev:
        text: Ecosystem
        link: /ecosystem
    next:
        text: Selectors and subscriptions
        link: /ecosystem/silo/selectors
---

# Silo

Use `@grainular/silo` when several components share a set of values and the actions that change them. For a single independent value, start with a [grain](/reactivity).

## Installation

```bash
npm install @grainular/silo @grainular/grains @grainular/nord
```

Silo uses Grains for selectors. The example uses Nørd for the buttons.

## Keep state and actions together

```ts title="cart.ts"
import { html, on } from '@grainular/nord';
import { silo } from '@grainular/silo';

type Cart = {
    quantity: number;
    add: () => void;
    clear: () => void;
};

const cart = silo<Cart>((set) => ({
    quantity: 0,
    add: () => set({ quantity: cart().quantity + 1 }),
    clear: () => set({ quantity: 0 }),
}));

const quantity = cart.select((state) => state.quantity);

export const AddButton = () => html` <button ${on('click', cart().add)}>Add to cart</button> `;

export const Summary = () => html`
    <p>Items: ${quantity}</p>
    <button ${on('click', cart().clear)}>Clear cart</button>
`;
```

Mount both components anywhere in the same application. Clicking Add changes the quantity displayed by Summary. The store lives at module scope, so every instance uses the same cart.

## Read the latest state

`cart()` returns the current snapshot. Read it inside the action when the new value depends on the previous one. The initializer runs before the store is available, so defer calls to `cart()` until an action runs.

`set` accepts a partial update. Changing `quantity` leaves `add` and `clear` in the next snapshot. Use a [selector](/ecosystem/silo/selectors) for values that should update the DOM.

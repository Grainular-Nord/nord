---
title: Selectors and subscriptions
description: Subscribe to the part of a store a component displays.
layout: docs
lastUpdated: true
links:
    prev:
        text: Silo
        link: /ecosystem/silo
    next:
        text: Actions and nested state
        link: /ecosystem/silo/actions
---

# Selectors and subscriptions

## Select a value

A selector returns a readonly grain. Read it as a function, subscribe to changes, or interpolate it directly in a template.

```ts title="selection.ts"
import { silo } from '@grainular/silo';

type Selection = {
    id: string;
    choose: (id: string) => void;
};

const selection = silo<Selection>((set) => ({
    id: '',
    choose: (id) => set({ id }),
}));

const hasSelection = selection.select((state) => state.id !== '');
const stop = hasSelection.subscribe((selected) => console.log(selected));

selection().choose('a'); // true
selection().choose('b'); // still true, no notification
selection().choose(''); // false
stop();
```

## What counts as a change?

Each subscribed selector runs on every store update. Silo compares its result with the previous result using `Object.is`. Selecting a boolean avoids notifying the button that depends on it when the selection changes from one valid ID to another.

A selector that creates a fresh array or object returns a different reference on every run. Select an existing field when the consumer needs that field alone.

## Observe the whole store

Use `selection.subscribe(listener)` when you need the whole snapshot on every update. Read `selection()` separately for the initial value. Save the unsubscribe function and call it when the observer’s owner goes away. Template bindings handle this cleanup automatically.

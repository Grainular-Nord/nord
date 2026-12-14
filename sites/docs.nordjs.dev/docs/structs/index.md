---
title: Control flow
description: Control dynamic DOM regions with conditions, lists, and asynchronous work.
layout: docs
lastUpdated: true
links:
    prev:
        text: Creating directives
        link: /directives/custom
    next:
        text: Conditional rendering
        link: /structs/conditional-rendering
---

# Control flow

Structs control regions of the DOM. Place them between tags to render a conditional branch, a list, or the result of an asynchronous operation.

## How structs work

Each struct has a small comment anchor in the rendered template. When its input changes, it adds, removes, or replaces only the nodes immediately before that anchor. The rest of the component remains untouched.

This keeps control flow local. A condition does not rerun its parent component; a list update does not recreate its neighbours.

## Built-in structs

- [Conditional rendering](/structs/conditional-rendering) uses `$if` and `$switch` to select a branch.
- [Lists](/structs/lists) use `$each(items).$as(render)` to track objects by reference. Update grains on each object to edit a row in place.
- [Async rendering](/structs/async-rendering) covers promises with `$await`, lazy components with `$suspend`, and synchronous errors with `$try`.
- [Other built-ins](/structs/built-ins) cover reactive fragments, dynamic tags, and trusted HTML.

## Reactive dependencies

`$if`, `$switch`, and `$each` accept a subscribable or a getter. A subscribable keeps the region up to date. A plain getter supplies only the initial value.

```ts
import { grain } from '@grainular/grains';
import { $if, html } from '@grainular/nord';

const visible = grain(true);

const Message = () => html`${$if(visible).$then(() => html`<p>Visible</p>`)}`;
```

## DOM ownership

A struct owns the nodes it renders. Replacing a branch, removing an item, or unmounting the containing component disconnects those nodes and runs their registered cleanup. Nodes outside the struct remain in place.

This is why struct callbacks return fragments instead of already-mounted nodes: Nørd can give each rendered region a complete lifecycle.

## Creating a struct

The built-ins cover ordinary application flow. Reach for `createStruct` only when you need a reusable primitive that manages its own DOM region, such as an integration with a browser API or a specialised renderer.

See [Creating structs](/structs/custom) for the lower-level API.

---
title: API reference
description: Reference for Nørd’s public application, directive, struct, and component APIs.
layout: docs
lastUpdated: true
links:
    prev:
        text: Tooling
        link: /tooling
---

# API reference

Import the application, template, directive, and struct APIs from `@grainular/nord`. Import the [Grains APIs](#grains) from `@grainular/grains`.

## Application

### `mount`

`mount(component, { to })` replaces the children of an `Element` or `DocumentFragment` with the rendered component. It throws for an invalid target. The returned function processes cleanup for disconnected nodes and stops observation. [Remove the rendered nodes first](/lifecycle-and-cleanup#mounting-an-application).

### `renderToString`

`renderToString(component)` evaluates a component and returns its HTML snapshot as a string. It is the server-side entry point for static output; browser activation remains a separate concern and can be applied only where it is needed.

### `syncReactive`

`syncReactive({ get, subscribe })` adapts an external reactive source into a readonly Nørd subscribable. The source is read synchronously through `get`, subscribed lazily when Nørd needs it, and unsubscribed once its final consumer disconnects.

### `Subscribable`

`Subscribable<T>` is Nørd's reactive input contract: a callable getter paired with `subscribe(listener)`. Nørd accepts a compatible value wherever a reactive interpolation, attribute, or control-flow source is expected; Grains are one implementation of this contract.

```ts
type Subscribable<T> = {
    (): T;
    subscribe: (listener: (value: T) => void) => (() => void) | void;
};
```

Return an unsubscribe function to support automatic cleanup when the binding is removed.

## Templates and components

### `html`

`html` is the tagged template function used to create a `ComponentFragment`. Static strings become HTML, while interpolated primitives, fragments, and subscribable values become the corresponding dynamic parts of that fragment.

### `ComponentFragment`

`ComponentFragment` is the value returned by `html` and by Nørd components. It represents a fragment that can be rendered to an HTML string or hydrated into live DOM nodes, allowing fragments to compose without a separate virtual-node type.

### `Fragment`

`Fragment` is the lower-level render unit behind component fragments, directives, structs, primitive values, and reactive bindings. Most application code should use `ComponentFragment`; use `Fragment` when writing a reusable low-level primitive such as a directive or struct.

### `PureComponent`

`PureComponent` is the conventional type for a component function returning a `ComponentFragment`. It accepts no argument when a component has no props, or a typed props object when it does; any function with the same shape is a valid Nørd component.

### `ComponentProps`

`ComponentProps` is the base constraint for component prop objects. It is useful when writing reusable component helpers or generic component types, while most components can simply infer their own explicit props object.

### `PropsWithChildren`

`PropsWithChildren<T>` adds a `children` field to a props object. Children are passed explicitly as a string, `ComponentFragment`, or `null`; they are ordinary props rather than a separate slot or special component syntax.

## Directives

### `attr`

`attr(record)` applies each key/value pair in a record as an attribute on the host element. Values may be static or subscribable; reactive attributes stay synchronized and their subscriptions are cleaned up with the element.

### `on`

`on(event, listener, options?)` attaches a typed browser event listener to the host element. The listener is removed automatically when that element is disconnected, so event behavior can remain colocated with the template that owns it.

### `mounted`

`mounted(callback)` runs once the lifecycle observer sees the host connected to the document. The callback receives the element and must return a cleanup function. If there is nothing to release, return `() => {}`.

### `portal`

`portal(target)` moves the host element into the target. Removing its original parent can leave the element connected. See [portal cleanup](/directives/portals#cleanup).

### `ref` and `createRef`

`createRef<T>()` returns a `Ref<T>` with `current` initialized to `null`. The `ref(reference)` directive assigns the host element to `current` during hydration. The reference remains set after removal.

### `createDirective`

`createDirective(handler, snapshot?)` calls `handler(element, lifecycle)` during hydration. The handler may return a cleanup function. The optional `snapshot` callback returns the attribute markup to include during server rendering.

## Structs

### `$if`

`$if(condition)` creates a conditional region from a boolean getter or subscribable. Chain `.$then(...)` for the true branch and optionally `.$else(...)` for the false branch; the active fragment is replaced when a reactive condition changes.

### `$switch`

`$switch(source)` reads a getter or subscribable and selects the matching case. Chain `.$case(value, render)` for matching values and finish with `.$default(render)` for the fallback; a subscribable source updates the selected fragment as its value changes.

### `$each`

`$each(source).$as(render)` reads an array from a getter or subscribable. The callback receives the item, a reactive index, and the array at the time the row was created. Chain `.$empty(render)` for an [empty state](/structs/lists#empty-collections).

By default, each item is its own key. Use [`.$withKey(key).$as(render)`](/structs/lists#explicit-keys) to choose a different key. A matching key keeps the existing row and its original bindings.

### `$await`

`$await(value)` accepts a promise or immediate value. Chain `.$then(render)` for the result, `.$pending(render)` while waiting, and `.$catch(render)` for errors. Provide a pending branch for server rendering.

### `$suspend`

`$suspend(component, { pending, error })` is an async component boundary with required loading and error fragments. It accepts a function that returns a component fragment or a promise for one, which makes it particularly useful for dynamically imported UI.

### `$try`

`$try(render).$catch(fallback)` creates a synchronous error boundary for a dynamic region. It catches errors thrown while the initial fragment is created and renders the fallback instead; it does not handle errors that occur later in event handlers or asynchronous work.

### `$render`

`$render(source)` renders the `ComponentFragment` held by a subscribable and replaces the region whenever that fragment changes. It is useful when the fragment itself, rather than a value inside it, is the reactive unit.

### `$tag`

`$tag({ as, children, use }, onMount?)` creates an HTML element programmatically, with optional child content, directives, and lifecycle callback. It is mainly useful when the tag name is dynamic or when element creation needs to be driven by data rather than static template markup.

### `$unsafeHtml`

`$unsafeHtml(trustedHtml)` inserts a raw HTML string without parsing it as a Nørd template. It does not sanitize its input, so it must only receive HTML that is fully trusted and never unsanitized user content.

### `createStruct`

`createStruct(handler, snapshot?)` creates a dynamic region anchored by a comment node. The handler owns DOM inserted around that anchor and may return cleanup; the optional snapshot supplies its server-rendered HTML, making this the extension point for custom structs.

## Grains

### `grain`

`grain(initialValue, compare?)` creates a synchronous writable reactive value. Call it to read its current value, use `.set(next)` or `.update(updater)` to change it, and `.subscribe(listener)` to observe changes; updates notify subscribers only when the comparison reports a difference.

### `derived`

`derived(source, map)` creates a readonly grain by transforming one source grain. Reads apply the mapping immediately, and subscriptions are forwarded from the source with the mapped value.

### `combined`

`combined(sources)` combines several grains into one readonly grain containing their current values as a typed tuple or array. It notifies subscribers when any source changes, which is useful when a calculation depends on several independent values.

### `flattened`

`flattened(nested)` turns a grain containing another grain into one readonly grain. It follows the current inner grain, switches subscriptions when the outer grain changes, and exposes only the inner value.

### `readonly`

`readonly(source)` exposes the read and subscribe surface of a grain without its write methods. It is a lightweight way to share state with consumers while keeping mutation with the owner.

## Grains types

- `Grain<T>` is a callable getter with a `subscribe` method.
- `WritableGrain<T>` adds `set` and `update`.
- `Subscriber<T>` receives the new value when the grain changes.
- `Unsubscribe` is the cleanup function returned by `subscribe`.

---
title: Lists
description: Render and update collections with $each.
layout: docs
lastUpdated: true
links:
    prev:
        text: Conditional rendering
        link: /structs/conditional-rendering
    next:
        text: Async rendering
        link: /structs/async-rendering
---

# Lists

Use `$each` to render one fragment per item in an array. When the array changes, Nørd adds, removes, or moves the corresponding DOM nodes.

## Rendering a list

Pass a getter or subscribable that returns an array to `$each`. The `.$as` callback describes how to render one item.

```ts title="tasks.ts"
import { grain } from '@grainular/grains';
import { $each, html } from '@grainular/nord';

const draft = { title: grain('Write the guide') };
const publish = { title: grain('Publish it') };
const tasks = grain([draft, publish]);

const TaskList = () => html`
    <ul>
        ${$each(tasks).$as((task) => html`<li>${task.title}</li>`)}
    </ul>
`;
```

A plain getter supplies the initial array. A subscribable such as `tasks` also tells Nørd when the collection changes.

## Updating individual items

Each task owns a `title` grain. The interpolation `${task.title}` binds that grain to the text inside its `<li>`. To rename a task, update its title directly.

```ts
draft.title.set('Revise the guide');
```

Only the text changes. The `tasks` grain keeps the same array, so `$each` has no rows to reconcile.

## Updating a collection

To add, remove, or reorder tasks, give `tasks` a new array. Keep the existing task objects so Nørd can reuse their rows.

```ts
const review = { title: grain('Review the guide') };

tasks.update((current) => [...current, review]);
tasks.set([draft, review, publish]);
tasks.update((current) => current.filter((task) => task !== draft));
```

The first update creates a row for `review`. The second moves it before `publish`, preserving its DOM nodes, bindings, and event listeners. The last removes the `draft` row and triggers cleanup for its disconnected nodes.

## Item identity

Nørd uses a key to match each item to its row. By default, the item itself is the key. Objects are compared by reference and primitives by value. Each key must be unique within the list.

Two tasks can have the same title because they are distinct objects. Including the same task object twice would give both rows the same key.

### Explicit keys

Use `.$withKey` to choose a stable identifier. For example, a language picker can use a language code to preserve its rows when a new array contains fresh objects.

```ts title="languages.ts"
import { grain } from '@grainular/grains';
import { $each, html } from '@grainular/nord';

const languages = grain([{ code: 'en' }, { code: 'de' }]);

const Languages = () => html`
    <ul>
        ${$each(languages)
            .$withKey((language) => language.code)
            .$as((language) => html`<li>${language.code}</li>`)}
    </ul>
`;
```

With the list mounted, calling `languages.set([{ code: 'de' }, { code: 'en' }])` reorders the two existing rows.

A matching key keeps the original bindings and event handlers. Nørd does not call the render callback again with the replacement object.

For example, suppose you key tasks by ID and replace a task with another object that has the same ID. The row stays subscribed to the original `title` grain. Update that grain to change the displayed title.

## Reactive indices

The second argument to `.$as` is a subscribable that tracks the item’s zero-based index. In the task list, bind it alongside the title to show each task’s current position.

```ts
const IndexedTasks = () => html`
    <ul>
        ${$each(tasks).$as((task, index) => html`<li>${index}. ${task.title}</li>`)}
    </ul>
`;
```

When items are inserted, removed, or reordered, Nørd updates the affected indices automatically.

As with any subscribable, interpolating `index` establishes a reactive binding, while calling `index()` reads its current value.

## Empty collections

By default, `$each` renders nothing when the collection is empty.

Chain `.$empty` after `.$as` to provide an alternative fragment.

```ts
const TasksWithFallback = () => html`
    <ul>
        ${$each(tasks)
            .$as((task) => html`<li>${task.title}</li>`)
            .$empty(() => html`<li>No tasks yet.</li>`)}
    </ul>
`;
```

The fallback has its own lifecycle. It is removed when the first item enters the collection and recreated when the collection becomes empty again.

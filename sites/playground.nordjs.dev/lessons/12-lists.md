---
title: Lists
description: Render a reactive collection with $each.
layout: lesson
playground:
    src: /lessons/12-lists/
    title: Lists
links:
    prev:
        text: Conditional Rendering
        link: /11-conditional-rendering
    next:
        text: Async Rendering
        link: /13-async-rendering
---

# Lists with `$each`

Use `$each(tasks).$as(...)` to render a list of tasks. Each task object is its own key, even when it also has an ID.

```ts
import { grain } from '@grainular/grains';
import { $each, html } from '@grainular/nord';

const tasks = grain([{ id: 'write', title: 'Write the guide' }]);

const TaskList = () => html`
    <ul>
        ${$each(tasks).$as((task) => html`<li>${task.title}</li>`)}
    </ul>
`;
```

To add a task, use `tasks.update((current) => [...current, newTask])`. The new array keeps the existing task objects, so Nørd can reuse their rows.

If titles are editable, give each task a title grain and call `task.title.set('Revise the guide')` to update its text directly.

:::Tip{title="Your task"}
Two things are unfinished in `main.ts`: the `$each` call renders an empty fragment for every item, and `addTask` doesn't add anything. Complete `.$as` so each task shows as an `<li>`, and make `addTask` append a new task to the list.
:::

::::Details{title="Reveal solution"}

```ts title="main.ts"
import { grain } from '@grainular/grains';
import { $each, html, mount, on } from '@grainular/nord';

const tasks = grain([
    { id: 'write', title: 'Write the guide' },
    { id: 'publish', title: 'Publish it' },
]);

const addTask = () => {
    tasks.update((current) => [...current, { id: crypto.randomUUID(), title: 'New task' }]);
};

const App = () => html`
    <main>
        <h1>Lists</h1>
        <button type="button" ${on('click', addTask)}>Add a task</button>
        <ul>
            ${$each(tasks).$as((task) => html`<li>${task.title}</li>`)}
        </ul>
    </main>
`;

mount(App, { to: document.querySelector('#app') });
```

::::

Move on to [async rendering](/13-async-rendering) to connect a promise to a region of the page.

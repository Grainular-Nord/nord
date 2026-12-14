---
title: Resource
description: Fetch data again when its dependencies change and cancel stale requests.
layout: docs
lastUpdated: true
links:
    prev:
        text: Ecosystem
        link: /ecosystem
    next:
        text: Dependencies and cancellation
        link: /ecosystem/resource/dependencies
---

# Resource

Use `@grainular/resource` for data you need to fetch more than once. A resource starts a request immediately and exposes the result, status, and error as grains. For a single promise that belongs to one fragment, [`$await`](/structs/async-rendering) may be enough.

## Installation

```bash
npm install @grainular/resource @grainular/grains @grainular/nord
```

Resource itself needs only Grains. The example uses Nørd to render the result.

## Show a loading state and offer a retry

```ts title="project.ts"
import { $switch, createDirective, html, on } from '@grainular/nord';
import { resource } from '@grainular/resource';

export const Project = () => {
    const project = resource(async ({ abortSignal }) => {
        const response = await fetch('/api/project', { signal: abortSignal });
        if (!response.ok) throw new Error('Could not load the project.');
        return response.json() as Promise<{ name: string }>;
    });

    return html`
        <section ${createDirective(() => project.destroy)}>
            ${$switch(project.state)
                .$case('pending', () => html`<p>Loading project…</p>`)
                .$case(
                    'error',
                    () => html`
                        <p role="alert">${project.error()?.message}</p>
                        <button ${on('click', project.refresh)}>Try again</button>
                    `,
                )
                .$default(() => html`<h1>${project.data().name}</h1>`)}
        </section>
    `;
};
```

This browser example expects `/api/project` to return JSON such as `{"name":"Nørd"}`. The directive returns `project.destroy` so removing the section releases the resource.

## Reading state

- `pending` means the fetcher is running. Before the first successful result, `data()` is undefined.
- `idle` means a result is available. Read `data()` here.
- `error` means the fetcher rejected. Read `error()` for the failure.

Use `project.pending` and `project.idle` when you only need a boolean, for example to disable a refresh button.

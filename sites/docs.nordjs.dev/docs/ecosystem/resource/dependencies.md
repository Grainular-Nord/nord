---
title: Dependencies and cancellation
description: Reload data when a grain changes and cancel the request it replaces.
layout: docs
lastUpdated: true
links:
    prev:
        text: Resource
        link: /ecosystem/resource
    next:
        text: Updates and cleanup
        link: /ecosystem/resource/lifecycle
---

# Dependencies and cancellation

## Declare dependencies

Pass an array of grains after the fetcher. A grain you read inside the fetcher triggers a reload only if you include it in that array.

```ts title="projects.ts"
import { grain } from '@grainular/grains';
import { resource } from '@grainular/resource';

export function createProjects() {
    const page = grain(1);
    const filter = grain('open');

    const projects = resource(
        async ({ abortSignal }) => {
            const query = new URLSearchParams({ page: String(page()), filter: filter() });
            const response = await fetch('/api/projects?' + query, { signal: abortSignal });
            if (!response.ok) throw new Error('Could not load projects.');
            return response.json() as Promise<{ id: string; name: string }[]>;
        },
        [page, filter],
    );

    return { page, filter, projects };
}
```

After `const { page, projects } = createProjects()`, calling `page.set(2)` starts the second request. If the first is still running, Resource aborts its signal and ignores any later result from it.

## Pass the signal through

Forward `abortSignal` to `fetch` or any other operation that supports cancellation. Ignoring the signal can leave the underlying operation running even though the resource will discard its result.

## Cancel or retry

`projects.abort()` cancels the current request without changing the snapshot. A cancelled request can therefore leave `state()` at `'pending'`. If your UI has a Cancel button, represent that choice separately or remove the loading view.

`projects.refresh()` starts another request with the current dependency values. Use it for retries, including when none of the dependencies changed.

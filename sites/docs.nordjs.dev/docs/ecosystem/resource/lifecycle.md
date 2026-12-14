---
title: Updates and cleanup
description: Choose between a local update and a refetch, and release dependencies when a view closes.
layout: docs
lastUpdated: true
links:
    prev:
        text: Dependencies and cancellation
        link: /ecosystem/resource/dependencies
---

# Updates and cleanup

## Replace a result

`mutate(next)` changes the data immediately. It leaves the request status alone. Use it after a successful save when the server already returned the updated record.

```ts title="title.ts"
import { derived } from '@grainular/grains';
import { resource } from '@grainular/resource';

export function createTitle(load: () => Promise<{ title: string }>) {
    const record = resource(load);
    const title = derived(record.data, (current) => current?.title ?? '');

    const rename = (next: string) => {
        if (record.idle()) record.mutate({ title: next });
    };

    return { title, rename, refresh: record.refresh, destroy: record.destroy };
}
```

Interpolate `title` to keep the displayed text in sync. A call to `mutate` neither writes to the server nor cancels a request. A later response can overwrite the local change. Call `refresh()` when the server needs to supply the authoritative result.

## Match the owner’s lifetime

Create a resource inside a component when that component owns it. Attach its cleanup to a stable element surrounding all loading, error, and success branches. Attaching cleanup to a loading indicator would destroy the resource as soon as the indicator disappears.

If several components share a resource, let their common owner call `destroy()`. This unsubscribes from the dependency grains and aborts the current request. Release any subscriptions you created yourself as well. See [Lifecycle and cleanup](/lifecycle-and-cleanup) for teardown when removing an entire application.

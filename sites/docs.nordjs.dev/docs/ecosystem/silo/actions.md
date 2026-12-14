---
title: Actions and nested state
description: Update nested data without losing sibling fields and decide which components share a store.
layout: docs
lastUpdated: true
links:
    prev:
        text: Selectors and subscriptions
        link: /ecosystem/silo/selectors
---

# Actions and nested state

## Replace a nested object

`set` merges the top level of the store. To update a nested field, copy its parent and replace the field in that copy.

```ts title="preferences.ts"
import { silo } from '@grainular/silo';

type Preferences = {
    editor: { fontSize: number; lineNumbers: boolean };
    resize: (fontSize: number) => void;
};

export function createPreferences() {
    const preferences = silo<Preferences>((set) => ({
        editor: { fontSize: 14, lineNumbers: true },
        resize: (fontSize) => {
            const { editor } = preferences();
            set({ editor: { ...editor, fontSize } });
        },
    }));
    return preferences;
}
```

After `const settings = createPreferences()`, calling `settings().resize(16)` retains the current `lineNumbers` setting. It also gives selectors that read `editor` a new reference. Mutating the old object in place would leave those selectors with the same reference.

## Choose a lifetime

Call `createPreferences()` once at the application boundary to share settings across all editors. Call it once per editor for independent settings. Pass the resulting store or selected grains to child components through props.

When [rendering on the server](/server-rendering), create a fresh store for each request if it contains user-specific data. A module-level store can survive across requests.

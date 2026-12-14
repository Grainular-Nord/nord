---
title: Controls and bindings
description: Choose a binding, model input values, and track field interaction.
layout: docs
lastUpdated: true
links:
    prev:
        text: Forms
        link: /ecosystem/forms
    next:
        text: Validation and errors
        link: /ecosystem/forms/validation
---

# Controls and bindings

For a search box, a writable grain may be all you need. Use a control when you also need to track focus, edits, or errors. Use `form` when several controls contribute to one submission.

## Bind a grain directly

```ts title="filter.ts"
import { bind } from '@grainular/forms';
import { grain } from '@grainular/grains';
import { html } from '@grainular/nord';

export const Filter = () => {
    const query = grain('');
    return html`
        <label>Filter <input type="search" ${bind(query)} /></label>
        <p>Showing results for ${query}</p>
    `;
};
```

`bind(query)` writes the initial value to the input and keeps the two in sync. For a different event, pass its name as the second argument, for example `bind(query, 'change')`.

## Track a field

```ts title="quantity.ts"
import { control } from '@grainular/forms';
import { html, on } from '@grainular/nord';

export const Quantity = () => {
    const quantity = control<number | null>(1);

    return html`
        <label>Quantity <input type="number" ${quantity.bind()} /></label>
        <p>Current quantity: ${quantity.value}</p>
        <button type="button" ${on('click', quantity.reset)}>Restore quantity</button>
    `;
};
```

Clear the input and the control reads `null`. Restore the quantity and it reads `1` again. Choose the initial model type to match what the browser can produce.

| Element                | Value read by Forms                                                             |
| ---------------------- | ------------------------------------------------------------------------------- |
| Text input or textarea | A string, including `''` when cleared                                           |
| Checkbox               | A boolean from `checked`                                                        |
| Radio buttons          | The selected button’s string value                                              |
| Number or range input  | A number, or `null` for an empty field                                          |
| Single select          | The selected option’s string value, or `undefined` without a selection          |
| Multiple select        | An array of strings via [`multiselect`](/ecosystem/forms/collections)           |
| File input             | The browser’s `files` property. Setting the grain cannot populate a file input. |

For a radio group, give the inputs the same `name`, distinct `value` attributes, and a separate call to `field.bind()` on each input.

## Choose when to read the input

`field.bind()` listens for `input`. Use `field.bind({ updateOn: 'change' })` for a committed change or `field.bind({ updateOn: 'blur' })` to wait for focus to leave. A write to `field.value` updates the bound element regardless of this setting.

If pressing Enter can submit the form while the field still has focus, prefer `input`. A blur-only binding may still hold the previous value at submission.

## Read interaction state

- `focused()` is true while the bound field has focus.
- `touched()` becomes true on blur or when validation touches the field.
- `dirty()` records a value notification while bound. Programmatic writes count too. To check for unsaved changes, compare the current value with the saved one.
- `disabled.set(true)` disables the bound element. The field still belongs to the form model and its schema.

Use `field.reset()` to restore the initial value and clear errors. Restoring a different value while bound can set `dirty` again. See [submitting and resetting](/ecosystem/forms/submission) for how a form-wide reset differs.

---
title: Forms
description: Bind inputs, validate fields, and display errors on submission.
layout: docs
lastUpdated: true
links:
    prev:
        text: Ecosystem
        link: /ecosystem
    next:
        text: Controls and bindings
        link: /ecosystem/forms/controls
---

# Forms

`@grainular/forms` turns an initial model into controls. Each control owns its value and interaction state. The form combines the values into an object with the same shape as the model.

## Installation

```bash
npm install @grainular/forms @grainular/nord @grainular/grains
```

## Bind a field

```ts title="profile.ts"
import { form } from '@grainular/forms';
import { html, on } from '@grainular/nord';

export const Profile = () => {
    const profile = form({ name: 'Ada', contact: { city: 'London' } });
    const { name, contact } = profile.controls;

    return html`
        <label>Name <input ${name.bind()} /></label>
        <label>City <input ${contact.city.bind()} /></label>
        <p>${name.value} lives in ${contact.city.value}.</p>
        <button type="button" ${on('click', profile.reset)}>Restore values</button>
    `;
};
```

Type into either field. The preview updates as you type because `bind()` listens for input by default. To commit edits when the user leaves a field, use `name.bind({ updateOn: 'blur' })`. You can also choose `'change'`.

## Read and replace values

Read `profile.value()` when you need the whole object. Use `name.value.set('Grace')` to update one field, or `profile.set({ name: 'Grace', contact: { city: 'New York' } })` to replace both values.

`profile.reset()` writes the initial model back to the controls. For a single field, call `name.reset()`. See [reset behavior](/ecosystem/forms/submission#choose-a-reset-point) for how this affects interaction state.

For a single field outside a form, `control('Ada')` gives you the same value, binding, and [interaction state](/ecosystem/forms/controls).

## Where to go next

- Choose a [binding and value type](/ecosystem/forms/controls) for a checkbox, number input, or file picker.
- [Display field errors](/ecosystem/forms/validation) and [compare two fields](/ecosystem/forms/validators).
- [Validate a changing list of guests](/ecosystem/forms/collections#validate-every-row) or bind a multiple selection.
- [Save a draft](/ecosystem/forms/submission), retry a failed request, and restore the last saved values.

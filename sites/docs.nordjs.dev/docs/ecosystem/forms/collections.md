---
title: Lists and multiple selections
description: Edit a list of fields or bind one multiple-selection input to a string array.
layout: docs
lastUpdated: true
links:
    prev:
        text: Custom validators
        link: /ecosystem/forms/validators
    next:
        text: Submitting and resetting
        link: /ecosystem/forms/submission
---

# Lists and multiple selections

## One row per item

An array in the initial model creates a `ControlList`. Its `controls` grain contains the controls for the current rows, so you can pass it directly to [`$each`](/structs/lists).

```ts title="guests.ts"
import { form } from '@grainular/forms';
import { $each, html, on } from '@grainular/nord';

export const Guests = () => {
    const booking = form({ guests: [{ name: 'Ada' }] });
    const guests = booking.controls.guests;

    return html`
        ${$each(guests.controls).$as(
            (guest) => html`
                <label>Guest <input ${guest.name.bind()} /></label>
                <button type="button" ${on('click', () => guests.remove(guest))}>Remove</button>
            `,
        )}
        <button type="button" ${on('click', () => guests.add({ name: '' }))}>Add guest</button>
    `;
};
```

`guests.add` takes a value. `guests.remove` takes the row’s control object, so it still removes the correct guest after another row disappears. Use `guests.at(0)` to look up the first row. It returns `undefined` for an empty list.

## One field with several selections

Use `multiselect` when the whole array belongs to one `<select multiple>`.

```ts title="topics.ts"
import { form, multiselect } from '@grainular/forms';
import { html, on } from '@grainular/nord';

export const Topics = () => {
    const preferences = form({ topics: ['news'] });
    const topics = multiselect(preferences.controls.topics);

    return html`
        <label
            >Topics
            <select multiple ${topics}>
                <option value="news">News</option>
                <option value="events">Events</option>
            </select>
        </label>
        <button type="button" ${on('click', topics.control.reset)}>Reset topics</button>
    `;
};
```

Read `preferences.value().topics` for the selected strings. Calling `preferences.controls.topics.set(['events'])` updates the browser selection. The binding exposes `topics.control` for the field’s own interaction state. Its `reset()` restores the original selection and clears errors and interaction flags.

## Validate every row

Call `validateEach` inside the form schema to apply a rule to the current controls. Rows added later participate the next time the schema runs.

```ts title="invitations.ts"
import { form, required, validateEach } from '@grainular/forms';

const invitations = form({ guests: [{ name: 'Ada' }] }, ({ guests }) => {
    validateEach(guests, (guest) => {
        required(guest.name, { message: 'Enter a guest name.' });
    });
});

invitations.controls.guests.add({ name: '' });
console.assert(!invitations.validate());
console.assert(invitations.controls.guests.at(1)?.name.errors().length === 1);
```

Render `$controlErrors(guest.name, ...)` inside the row so the message follows that guest. `invitations.errors()` combines messages from all rows into a flat array.

## Replace or edit a list

Calling `guests.set(values)` creates a fresh set of row controls. To edit a single guest without losing its row’s interaction state, write to `guest.name.value` instead. Use `add` and `remove` for changes to membership.

`guests.reset()` restores the original row controls, including edits made to those objects. To rebuild the rows from the initial values, use the parent form’s `reset()`.

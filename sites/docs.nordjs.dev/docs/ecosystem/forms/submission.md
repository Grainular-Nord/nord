---
title: Submitting and resetting
description: Submit a validated snapshot, handle a failed request, and restore saved values.
layout: docs
lastUpdated: true
links:
    prev:
        text: Lists and multiple selections
        link: /ecosystem/forms/collections
---

# Submitting and resetting

A form can pass local validation and still fail to save. Keep the request status separate from field errors so a failed request leaves the draft available for another attempt.

## Save a draft

This component takes a `save` function that resolves on success and rejects on failure. The parent decides where to send the data.

```ts title="editor.ts"
import { $controlErrors, form, required } from '@grainular/forms';
import { grain } from '@grainular/grains';
import { attr, html, on } from '@grainular/nord';

type Draft = { title: string };

export const Editor = (initial: Draft, save: (draft: Draft) => Promise<void>) => {
    const draft = form(initial, ({ title }) => {
        required(title, { message: 'Enter a title.' });
    });
    const title = draft.controls.title;
    const pending = grain(false);
    const status = grain('');
    let saved = initial;

    const submit = async (event: Event) => {
        event.preventDefault();
        if (pending()) return;
        status.set('');
        if (!draft.validate()) return;

        const snapshot = draft.value();
        pending.set(true);
        try {
            await save(snapshot);
            saved = snapshot;
            status.set('Saved.');
        } catch {
            status.set('Could not save. Try again.');
        } finally {
            pending.set(false);
        }
    };

    return html`
        <form ${on('submit', submit)}>
            <fieldset ${attr({ disabled: pending })}>
                <legend>Edit project</legend>
                <label>Title <input ${title.bind()} /></label>
                ${$controlErrors(title, (message) => html`<p>${message}</p>`)}
                <button type="submit">Save</button>
                <button
                    type="button"
                    ${on('click', () => {
                        draft.set(saved);
                        status.set('');
                    })}
                >
                    Discard changes
                </button>
            </fieldset>
            <p role="status">${status}</p>
        </form>
    `;
};
```

The handler cancels native submission before any asynchronous work. The fieldset prevents edits while saving, and the guard prevents a second submission. When using `fetch`, check `response.ok` and throw on a failed HTTP status so the handler reaches the failure branch.

## Choose a reset point

Try opening the editor with the title “Notes”, saving “Minutes”, and then typing “Agenda”.

- **Discard changes** calls `draft.set(saved)` and restores “Minutes”, the last successful save.
- `draft.reset()` would restore “Notes”, the model supplied to `form`. Later calls to `set` leave that original model unchanged.
- `title.reset()` restores the field’s initial value and clears its errors, touched state, and focus flag. A bound field can become dirty again when restoring a different value triggers its binding.

For a new record with its own initial values and interaction history, create a fresh form. Resetting the browser’s native form alone leaves the reactive model unchanged.

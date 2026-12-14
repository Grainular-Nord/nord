---
title: Validation and errors
description: Validate a form on submission and show errors beside the fields that need attention.
layout: docs
lastUpdated: true
links:
    prev:
        text: Controls and bindings
        link: /ecosystem/forms/controls
    next:
        text: Custom validators
        link: /ecosystem/forms/validators
---

# Validation and errors

## Validate before submitting

Pass a schema callback as the second argument to `form`. It receives the controls, so each rule can refer to the current values of other fields.

```ts title="signup.ts"
import { $controlErrors, form, pattern, required } from '@grainular/forms';
import { html, on } from '@grainular/nord';

export const Signup = (save: (name: string) => void) => {
    const signup = form({ username: '' }, ({ username }) => {
        required(username, { message: 'Choose a username.' });
        pattern(username, {
            regex: /^[a-z0-9_]+$/,
            message: 'Use lowercase letters, digits, or underscores.',
        });
    });

    const field = signup.controls.username;
    return html`
        <form
            ${on('submit', (event) => {
                event.preventDefault();
                if (signup.validate()) save(signup.value().username);
            })}
        >
            <label>Username <input ${field.bind()} aria-describedby="errors" /></label>
            <div id="errors" aria-live="polite">${$controlErrors(field, (message) => html`<p>${message}</p>`)}</div>
            <button type="submit">Sign up</button>
        </form>
    `;
};
```

Try submitting an empty field, then typing `Ada` and `ada`. The first attempt triggers `required`, the second value fails `pattern`, and the last one passes. The pattern validator accepts an empty string so you can also use it on optional fields.

## When errors appear

The form runs the schema at creation and as values or touch state change. Built-in validators skip untouched fields. An empty error list on a fresh form therefore tells you very little. Call `validate()` to touch every field, run the schema, and get a boolean result.

`$controlErrors` gives its renderer a grain containing the joined messages. Its default display policy requires a touched control. Passing `{ showOn: 'always' }` as the third argument displays existing errors even on untouched controls. It does not run validation.

## Inspect the result

Read `field.errors()` for one field or `signup.errors()` for all messages. `signup.isTouched()` becomes true when any field is touched. Use `signup.isValid` for a live status indicator after validation.

## Choose a built-in rule

Every rule takes a control and an options object with a `message`. The other options depend on the rule.

| Rule                        | Applies to            | Behavior                                                                          |
| --------------------------- | --------------------- | --------------------------------------------------------------------------------- |
| `required`                  | Any control           | Rejects whitespace-only strings and falsy values such as `false`, `0`, and `null` |
| `email`                     | Strings               | Checks email syntax and accepts empty input                                       |
| `pattern`                   | Strings               | Tests `regex` against nonempty input                                              |
| `min` and `max`             | Numbers               | Check inclusive `min` or `max` bounds and allow `null`                            |
| `minLength` and `maxLength` | Array-valued controls | Check the number of items using `min` or `max`                                    |

For a text length constraint, use `pattern` or a [custom validator](/ecosystem/forms/validators). For a minimum number of selected options, apply `minLength` to the [multiple-selection control](/ecosystem/forms/collections#one-field-with-several-selections).

## Validate a number

```ts title="seats.ts"
import { form, max, min, required } from '@grainular/forms';

export const booking = form<{ seats: number | null }>({ seats: null }, ({ seats }) => {
    required(seats, { message: 'Enter the number of seats.' });
    min(seats, { min: 1, message: 'Reserve at least one seat.' });
    max(seats, { max: 8, message: 'Reserve up to eight seats.' });
});
```

An empty number input produces `null`. If zero is a valid answer, replace `required` with a rule that specifically checks for `null`. Otherwise zero will fail even when the lower bound is zero.

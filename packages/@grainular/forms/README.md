# @grainular/forms

Form state, validation, and binding for [Nørd](https://docs.nordjs.dev).

## Installation

```bash
npm install @grainular/forms @grainular/nord @grainular/grains
# or
bun add @grainular/forms @grainular/nord @grainular/grains
```

## How it works

`form(model, schema)` creates reactive controls for each field, including nested objects and arrays. Each field tracks its value, errors, and interaction state. The form combines them into `value`, `errors`, `isValid`, and `isTouched` grains.

```ts
import { form, required } from '@grainular/forms';
import { html } from '@grainular/nord';

const { controls, validate } = form({ email: '', password: '' }, (schema) => {
    required(schema.email, { message: 'Required' });
    required(schema.password, { message: 'Required' });
});

const LoginFields = () => html`
    <input type="email" ${controls.email.bind()} />
    <input type="password" ${controls.password.bind()} />
`;
```

Call `validate()` before submitting. It marks all controls as touched, runs the validators, and returns `true` if the form has no errors. Other validators include `email`, `min`, and `pattern`. Read a field’s errors with `controls.email.errors()`.

## Multiple selections

For a single `<select multiple>` backed by a string array, use the `multiselect` directive:

```ts
import { form, multiselect } from '@grainular/forms';
import { html } from '@grainular/nord';

const preferences = form({ topics: ['news'] });
const topics = multiselect(preferences.controls.topics);

const Topics = () => html`
    <select multiple ${topics}>
        <option value="news">News</option>
        <option value="events">Events</option>
    </select>
`;
```

Selecting options updates the list of strings in `preferences.value().topics`. Calling `preferences.controls.topics.set(['events'])` updates the selection in the browser.

`topics.control` tracks `touched`, `dirty`, `disabled`, and `errors` separately from the list items. Call `topics.control.reset()` to restore the initial selection and clear interaction state and errors.

## Contributing

Bug reports, documentation fixes, and pull requests are welcome. See the [contributing guide](../../../contributing.md) for setup and testing instructions.

## License

[MIT](../../../license.md)

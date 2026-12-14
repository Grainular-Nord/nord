---
title: Custom validators
description: Create a reusable rule and compare values across fields.
layout: docs
lastUpdated: true
links:
    prev:
        text: Validation and errors
        link: /ecosystem/forms/validation
    next:
        text: Lists and multiple selections
        link: /ecosystem/forms/collections
---

# Custom validators

Use `createValidator` when the built-in rules do not express a constraint. It handles the touched check and gives your rule two functions to add or clear its message.

## Compare two fields

For an email confirmation, report a mismatch beside the confirmation field. If that field is empty, let `required` explain what is missing.

```ts title="confirmation.ts"
import { createValidator, form, required } from '@grainular/forms';

const matches = createValidator<{ expected: string }, string>((field, setError, clearError, { expected }) => {
    const value = field.value();
    if (value === '' || value === expected) clearError();
    else setError();
});

export const createConfirmation = () =>
    form({ address: '', confirm: '' }, ({ address, confirm }) => {
        required(address, { message: 'Enter your email address.' });
        required(confirm, { message: 'Repeat your email address.' });
        matches(confirm, {
            expected: address.value(),
            message: 'The addresses differ.',
        });
    });
```

The first type argument describes the options your rule needs. The second describes the field value. Forms handles `message` separately and passes the remaining options to the callback.

Read `address.value()` inside the schema. Once the confirmation field is touched, editing either field runs the comparison with the latest address.

## Check the rule without a browser

```ts title="check.ts"
import { createConfirmation } from './confirmation';

const signup = createConfirmation();
signup.set({ address: 'ada@example.org', confirm: 'eve@example.org' });

console.assert(!signup.validate());
console.assert(signup.controls.confirm.errors().includes('The addresses differ.'));

signup.controls.address.value.set('eve@example.org');
console.assert(signup.isValid());
```

## Keep errors independent

Forms identifies an error by its message within a control. Give rules on the same field distinct, stable messages. If two rules use the same message, one can clear the other’s error.

Always call `clearError()` when a previously invalid value becomes valid. If a rule is conditional, put the condition inside the validator so it can also clear the message when the condition stops applying.

Keep validators synchronous. For checks that require a request, such as username availability, handle the response in the [submission flow](/ecosystem/forms/submission).

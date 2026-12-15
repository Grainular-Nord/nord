# Runes component ledger

**Implemented** means the component is exported on this branch. **Next** marks a proposed first pass through the Runes playground. **Proposed** entries are candidates with provisional names and scope.

## First use in the playground

1. Replace the label text control with `Label` and `Input` inside a `Field`. Verify that the label focuses the input and that a hint and an error can share it.
2. Use `NativeSelect` for theme and appearance, and `Checkbox` for disabled state. Check keyboard operation and reset in both themes and headless mode.
3. Use `Tabs` for Preview and Code. Preserve edited props, the selected syntax and focus when switching panels.

## Primitives

A primitive enhances one native element. Provide a ready-made component and a directive for consumers who own the markup. Preserve native form and keyboard behavior.

| Component                                           | Status      | Native element and scope                                               |
| --------------------------------------------------- | ----------- | ---------------------------------------------------------------------- |
| [Button](src/primitives/buttons/button.md)          | Implemented | `button` for actions, with `button()` for appearance                   |
| [IconButton](src/primitives/buttons/icon-button.md) | Implemented | `button` with an accessible name and icon, plus `iconButton()`         |
| Label                                               | Next        | `label` with explicit or nested control association                    |
| Input                                               | Next        | Single-line `input` for text, search, email and similar values         |
| NativeSelect                                        | Next        | `select` with native options, groups and form submission               |
| Checkbox                                            | Next        | `input[type=checkbox]` with checked, disabled and indeterminate states |
| Textarea                                            | Proposed    | Multiline `textarea` with rows, limits and resize styling              |
| Radio                                               | Proposed    | `input[type=radio]` with native name-based grouping                    |
| Link                                                | Proposed    | `a` with a real destination, usable with any router                    |
| Range                                               | Proposed    | Single-value `input[type=range]` with min, max and step                |
| Progress                                            | Proposed    | `progress` with determinate and indeterminate states                   |
| Separator                                           | Proposed    | `hr` for a thematic break                                              |
| Details                                             | Proposed    | `details` with a native `summary` trigger for independent disclosure   |

## Composables

A composable assembles elements into a reusable interface. Allow callers to supply the parts they need. The individual controls retain their own behavior.

| Component   | Status   | Parts and responsibility                                                                                 |
| ----------- | -------- | -------------------------------------------------------------------------------------------------------- |
| Field       | Next     | Associate a label, control, hint and error using stable IDs. Accept validation messages from the caller. |
| Fieldset    | Proposed | Group related controls under a legend with shared help and disabled state                                |
| InputGroup  | Proposed | Combine a control with prefixes, suffixes and independently focusable actions                            |
| ButtonGroup | Proposed | Arrange related buttons while keeping each in the normal tab order                                       |
| Card        | Proposed | Compose a heading, body, optional media and footer actions                                               |
| Callout     | Proposed | Present a titled note, warning or error with optional actions                                            |
| Avatar      | Proposed | Pair an image with initials or an icon fallback                                                          |
| Badge       | Proposed | Pair a short status label with an optional icon                                                          |
| Breadcrumbs | Proposed | Render ordered navigation links and identify the current page                                            |
| Pagination  | Proposed | Compose page links and previous and next controls from caller-supplied destinations                      |
| Table       | Proposed | Compose a caption, headers, rows and cells using native table semantics                                  |

## Interactables

An interactable coordinates state, focus or keyboard behavior across elements. Pair the component with a factory when consumers need to attach the behavior to their own markup. Prefer browser behavior where it covers the interaction.

| Component                                       | Status      | Interaction contract                                                                      |
| ----------------------------------------------- | ----------- | ----------------------------------------------------------------------------------------- |
| [Popover](src/interactables/popover/popover.md) | Implemented | `createPopover` connects a trigger, panel and close action through the native Popover API |
| Tabs                                            | Next        | One active panel, linked tabs and panels, arrow navigation and predictable focus          |
| Dialog                                          | Proposed    | Native modal dialog with initial focus, cancellation and focus return                     |
| Accordion                                       | Proposed    | Coordinate disclosure items with single or multiple open panels                           |
| Tooltip                                         | Proposed    | Describe a trigger on hover and focus, with Escape dismissal                              |
| Switch                                          | Proposed    | Toggle a persistent on/off setting with an accessible label and form value                |
| ToggleGroup                                     | Proposed    | Coordinate single or multiple pressed choices and keyboard navigation                     |
| Menu                                            | Proposed    | Navigate actions by keyboard, activate an item and return focus to the trigger            |
| Select                                          | Proposed    | Choose a value from a custom listbox with typeahead and form integration                  |
| Combobox                                        | Proposed    | Coordinate editable text, suggestions, active option and committed value                  |
| Toast                                           | Proposed    | Queue announcements and manage dismissal, timing and focus                                |
| SplitPane                                       | Proposed    | Resize two regions with a pointer or keyboard within declared bounds                      |

## Scope decisions

- Start with `NativeSelect` for ordinary choices. Add `Select` when a real interface needs custom option rendering.
- Keep layout and selection separate. A `ButtonGroup` can contain independent actions. A `ToggleGroup` owns selection.
- Keep generic bindings and variant utilities in `src/core`. Keep domain-specific helpers beside the components that use them.
- Keep full interfaces such as a login form or a settings panel as copyable documentation examples.

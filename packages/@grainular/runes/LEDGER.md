# Runes component ledger

**Implemented** means the component is exported on this branch. **Next** marks a proposed priority for the Runes site. **Proposed** entries are candidates with provisional names and scope. **Deferred** entries are on hold.

## Suggested first uses

1. Use `Tabs` for Preview and Code. Preserve edited props, the selected syntax and focus when switching panels.
2. Use `ButtonGroup` for joined actions such as choosing an export format. Keep each action independently focusable.
3. Use `Link` for documentation navigation. Preserve native anchor behavior and identify the current page.

## Deferred domains

- **Forms** will cover data entry, selection, field composition and validation presentation. Keep native form submission available and integration with `@grainular/forms` optional. The playground can use native controls in the meantime.
- **Prose** is a potential home for Markdown rendering and document typography. Aurora keeps its existing Markdown styles for now.

## Primitives

A primitive represents one control or visual element. It can enhance native HTML or give a small piece of information a consistent appearance. Offer a directive when consumers benefit from applying the same styling to their own markup.

| Component                                                   | Status      | Role and examples                                                                                          |
| ----------------------------------------------------------- | ----------- | ---------------------------------------------------------------------------------------------------------- |
| [Button](src/primitives/buttons/button.md)                  | Implemented | `button` for actions, with `button()` for appearance                                                       |
| [Link](src/primitives/links/link.md)                        | Implemented | `a` with a real destination and `aria-current`, usable with any router, with `link()` for existing anchors |
| [Badge](src/primitives/badges/badge.md)                     | Implemented | `span` for a category, status or count; `shape: 'pill'` rounds it, with `badge()` for existing markup      |
| Indicator                                                   | Deferred    | Show presence or activity with a dot and a text alternative, such as “Online”                              |
| [Kbd](src/primitives/keyboard/kbd.md)                       | Implemented | Display a key or shortcut in a native `kbd` element, such as ⌘K for search                                 |
| [Spinner](src/primitives/spinners/spinner.md)               | Implemented | `span` with `role="status"` and a hidden text label for work in progress                                   |
| [Progress](src/primitives/progress/progress.md)             | Implemented | `progress` with determinate and indeterminate states                                                       |
| [Separator](src/primitives/separators/separator.md)         | Implemented | `hr` for a thematic break                                                                                  |
| [Panel](src/primitives/panels/panel.md)                     | Implemented | Neutral surface with optional padding                                                                      |
| [ScrollArea](src/primitives/scroll-areas/scroll-area.md)    | Implemented | Native scrolling along a configurable axis                                                                 |
| [AspectRatio](src/primitives/aspect-ratios/aspect-ratio.md) | Implemented | Preferred proportions for a container or media frame                                                       |

## Helpers

| Component                                                   | Status      | Role                                                                  |
| ----------------------------------------------------------- | ----------- | --------------------------------------------------------------------- |
| [VisuallyHidden](src/core/accessibility/visually-hidden.md) | Implemented | Hide text visually while keeping it available to assistive technology |

## Composables

A composable assembles elements into a reusable interface. Pass parts in display order through `children`. Keep configuration on the root and content on each part. The individual controls retain their own behavior.

| Component                                                    | Status      | Parts and responsibility                                                            |
| ------------------------------------------------------------ | ----------- | ----------------------------------------------------------------------------------- |
| [ButtonGroup](src/composables/button-groups/button-group.md) | Implemented | Join related buttons while keeping each in the normal tab order                     |
| [Details](src/composables/details/details.md)                | Implemented | Compose a summary and content inside a native `details` element                     |
| [Card](src/composables/cards/card.md)                        | Implemented | Group media, header, content and footer in an article                               |
| [Empty](src/composables/empty/empty.md)                      | Implemented | Combine an illustration, title, description and actions                             |
| [Item](src/composables/items/item.md)                        | Implemented | Compose a row with optional media, description, and actions                         |
| [Callout](src/composables/callouts/callout.md)               | Implemented | Compose a message with an optional icon, actions and live announcement              |
| [Avatar](src/composables/avatars/avatar.md)                  | Implemented | Pair an image with initials or an icon fallback                                     |
| [Breadcrumbs](src/composables/breadcrumbs/breadcrumbs.md)    | Implemented | Render ordered navigation links and identify the current page                       |
| [Pagination](src/composables/pagination/pagination.md)       | Implemented | Compose page links and previous and next controls from caller-supplied destinations |
| [Table](src/composables/tables/table.md)                     | Implemented | Compose a caption, headers, rows and cells using native table semantics             |
| [Toolbar](src/composables/toolbars/toolbar.md)               | Implemented | Group controls visually while preserving native tab order                           |

## Interactables

An interactable coordinates state, focus or keyboard behavior across elements. Pair the component with a factory when consumers need to attach the behavior to their own markup. Prefer browser behavior where it covers the interaction.

| Component                                       | Status      | Interaction contract                                                                      |
| ----------------------------------------------- | ----------- | ----------------------------------------------------------------------------------------- |
| [Popover](src/interactables/popover/popover.md) | Implemented | `createPopover` connects a trigger, panel and close action through the native Popover API |
| Tabs                                            | Next        | One active panel, linked tabs and panels, arrow navigation and predictable focus          |
| Dialog                                          | Proposed    | Native modal dialog with initial focus, cancellation and focus return                     |
| Accordion                                       | Proposed    | Coordinate disclosure items with single or multiple open panels                           |
| Tooltip                                         | Proposed    | Describe a trigger on hover and focus, with Escape dismissal                              |
| ToggleGroup                                     | Proposed    | Coordinate single or multiple pressed choices and keyboard navigation                     |
| Menu                                            | Proposed    | Navigate actions by keyboard, activate an item and return focus to the trigger            |
| Toast                                           | Proposed    | Queue announcements and manage dismissal, timing and focus                                |
| SplitPane                                       | Proposed    | Resize two regions with a pointer or keyboard within declared bounds                      |

## Scope decisions

- Use native HTML and CSS wherever they provide the behavior. Add JavaScript only for interactions the browser cannot handle.
- Badge covers categories, statuses and counts. Neutral means no color meaning; the other variants add it.
- Keep display primitives passive. A removable badge composes `Badge` and a `Button` with `shape: 'icon'`. Selectable badges can use `ToggleGroup`.
- Use `Details` for one independent disclosure and `Accordion` when several disclosures need coordinated behavior.
- Keep layout and selection separate. A `ButtonGroup` can contain independent actions. A `ToggleGroup` owns selection.
- Keep generic bindings and variant utilities in `src/core`. Keep domain-specific helpers beside the components that use them.
- Keep full interfaces such as a login form or a settings panel as copyable documentation examples.

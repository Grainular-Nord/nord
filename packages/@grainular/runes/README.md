# Runes

Runes provides components, directives and behavior factories for Nørd. The JavaScript entry point imports no CSS.

## Try it locally

From the repository root, run `npm run docs:dev --workspace runes.nordjs.dev` to compare Runes, Aurora and native controls. Build the workspace packages first with `npm run build:packages`.

## Choose a theme

Import `@grainular/runes/themes/runes.css` or `@grainular/runes/themes/aurora.css` for a page-wide theme. To compare themes, import both and explicitly set `data-runes-theme` on the root and each themed region to `runes`, `aurora` or `headless`. Without a root selection the last imported theme supplies the defaults.

Themes use CSS `@scope` and `light-dark()`. Each region follows the system appearance unless you set `data-theme="light"` or `data-theme="dark"` on it. Override custom properties such as `--runes-accent` and `--runes-radius` on the region in your own stylesheet.

## Choose the markup

```ts
import { html } from '@grainular/nord';
import { Button, button, createPopover } from '@grainular/runes';
import '@grainular/runes/themes/runes.css';

export const Actions = () => {
    const help = createPopover('save-help');
    return html`
        ${Button({ type: 'submit', children: 'Save' })}
        <button type="button" ${button({ style: 'ghost' })} ${help.trigger()}>Help</button>
        <aside ${help.content()}>
            Saving creates a new revision.
            <button type="button" ${button({ size: 'sm' })} ${help.close()}>Close</button>
        </aside>
    `;
};
```

`Button` and `IconButton` default to `type="button"`. Supply a label and an icon fragment to `IconButton`. The lowercase directives only set appearance attributes, leaving native semantics and event handlers to the caller.

| Attribute      | Options                                                        |
| -------------- | -------------------------------------------------------------- |
| `data-rune`    | `button`, `icon-button`, `pill`, `tag`, `popover`              |
| `data-variant` | `primary`, `neutral`, `danger`                                 |
| `data-style`   | `solid`, `outline`, `ghost` (buttons), `soft` (pills and tags) |
| `data-size`    | `sm`, `md`, `lg`                                               |

For a ready-made trigger and panel use `Popover({ id, trigger, children })`. Both APIs use the browser's native Popover API, including dismissal and Escape handling. Supply a unique, stable ID for each instance. Static HTML retains this behavior without client JavaScript.

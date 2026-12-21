# Runes

Runes provides components, directives and behavior factories for Nørd. The JavaScript entry point imports no CSS.

## Try it locally

From the repository root, run `npm run docs:dev --workspace runes.nordjs.dev` to compare Runes, Aurora and native controls. Build the workspace packages first with `npm run build:packages`.

## Compose parts

Pass parts as `children` in display order. In `.nord` templates, nest the same parts directly inside the root. When migrating from named props, move each value into its corresponding part and omit parts you do not need.

```ts
import { Card, CardHeader, CardContent } from '@grainular/runes';

export const Report = () =>
    Card({
        children: [CardHeader({ children: 'Quarterly report' }), CardContent({ children: 'Revenue grew 12%.' })],
    });
```

## Choose a theme

Import `@grainular/runes/themes/runes.css` or `@grainular/runes/themes/aurora.css` for a page-wide theme. To compare themes, import both and explicitly set `data-runes-theme` on the root and each themed region to `runes`, `aurora` or `headless`. Without a root selection the last imported theme supplies the defaults.

Themes use CSS `@scope` and `light-dark()`. Each region follows the system appearance unless you set `data-theme="light"` or `data-theme="dark"` on it. Override custom properties such as `--runes-accent` and `--runes-radius` on the region in your own stylesheet.

## Customize a theme

Import one of the theme stylesheets above. It loads the three layers together. Use custom properties in your application CSS to adjust them.

| Layer                                   | Responsibility                                       | Example                                                    |
| --------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------------- |
| [Tokens](themes/tokens.css)             | Define reusable scales and palettes                  | `--runes-space-8` is eight times `--runes-space-unit`      |
| [Definitions](themes/definitions.css)   | Assign values to shared roles and component settings | `--runes-card-padding` defaults to `var(--runes-space-8)`  |
| [Component styles](themes/controls.css) | Apply definitions to elements, parts and states      | Card applies its padding to the header, content and footer |

[Runes](themes/runes.css) and [Aurora](themes/aurora.css) supply theme-specific definitions such as the control height, surface color and corner radius. Set base tokens on `:root` or the element that starts a theme region. Set a component definition on a wrapper to customize just its descendants.

```css
:root {
    --runes-space-unit: 1.5px;
}

.project-list {
    --runes-card-padding: var(--runes-space-12);
}
```

With a single page-wide theme, this gives cards in the project list 18px of padding and other cards 12px. An explicit `data-runes-theme` region starts a fresh scale. See the [theme guide](https://runes.nordjs.dev/themes) for scoped examples.

### Adding a style

Reuse a base token or extend the scale in `tokens.css`. Define the component property in `definitions.css`, or in both theme entry points if its value differs between themes. Reference the definition in `controls.css`. Keep layout mechanics such as wrapping, alignment and visually hidden positioning in the component styles. The [theme tests](tests/themes/layers.test.ts) check the reference direction and required properties for both themes.

## Native attributes

Pass HTML attributes directly to any single-root component or part. Use HTML names such as `class`, `tabindex`, `aria-describedby` and `data-action`. Nørd's `attr()` handles reactive values and native boolean attributes.

```ts
import { Button } from '@grainular/runes';

export const SaveAction = () =>
    Button({
        children: 'Save',
        type: 'submit',
        form: 'editor',
        class: 'save-action',
        'aria-describedby': 'save-hint',
    });
```

Attributes apply to the outer element. For example, `PaginationItem` puts `id` on the `li`. Avoid setting an attribute that the component already manages. For example, `Button` uses `style` for its appearance and `label` sets `aria-label`. Use `onClick` for button events. Pass only trusted attribute names because extra props go directly to `attr()`.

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

`Button` defaults to `type="button"`. Both `Button` and `button()` require a `label` when `shape` is `'icon'`. The label becomes `aria-label`. Pass the icon as the button's children.

| Attribute          | Options                                                                         |
| ------------------ | ------------------------------------------------------------------------------- |
| `data-rune`        | `button`, `badge`, `kbd`, `link`, `spinner`, `progress`, `separator`, `popover` |
| `data-shape`       | `default`, `icon` (buttons), `pill` (badges)                                    |
| `data-variant`     | `primary`, `neutral`, `danger`, `success`, `warning`                            |
| `data-style`       | `solid`, `outline`, `ghost` (buttons), `soft` (badges)                          |
| `aria-orientation` | `horizontal`, `vertical` (separators)                                           |
| `data-size`        | `sm`, `md`, `lg`                                                                |

For a ready-made trigger and panel use `Popover({ id, trigger, children })`. Both APIs use the browser's native Popover API, including dismissal and Escape handling. Supply a unique, stable ID for each instance. Static HTML retains this behavior without client JavaScript.

# runes.nordjs.dev

An Aurora documentation site with a live Runes preview. After installing workspace dependencies, run these commands from the repository root.

```sh
npm run build:packages
npm run docs:dev --workspace runes.nordjs.dev
npm run docs:build --workspace runes.nordjs.dev
npm run docs:preview --workspace runes.nordjs.dev
```

The manual site deployment workflow publishes `dist/` to the dedicated directory configured in `UPCLOUD_RUNES_PATH`. The host must serve that directory at `https://runes.nordjs.dev`. An explicit Runes deployment requires the path. Deploying all sites skips Runes until the path is set.

## Component pages

Each component has a Markdown description next to its implementation in `packages/@grainular/runes/src/<category>/<domain>/`, for example `primitives/buttons/button.md`. Set `title` and `description` in frontmatter and begin the body with a level-two heading. Aurora's loader and sidebar both discover Markdown through `src/pages.ts`. The filename determines the route and component name (`button.md` becomes `/button` and `Button`). Slugs must be unique across categories.

Add an optional `playground` section to that same frontmatter. Aurora passes it to the interactive preview, gallery and code examples. The filename must match a public component export from `@grainular/runes`. Omit `playground` for a prose-only guide.

```yaml
playground:
    fields:
        children: { label: Label, initial: Save changes }
        variant: { label: Variant, initial: primary, options: [primary, neutral, danger, success, warning] }
        size: { label: Size, initial: md, options: [sm, md, lg] }
        disabled: { label: Disabled, initial: false }
```

Fields map directly to props. A boolean creates a checkbox, a list of options creates a select, and other strings create text inputs. An integer with `min` and `max` creates a slider. A checkbox with `omit: value` removes the `value` prop when checked and keeps the slider position for later. Set `checked` on a checkbox to pass a specific value when selected and omit the prop otherwise. Use `props` for fixed values and `groups` to nest fields under a prop, as in `popover.md`. The `icon` setting supplies the glyph for icon shape and turns the text into its accessible label.

Describe composables with a tree of `playground.children`. Each entry names a public `component` and can supply static `props`, nested `children` and a `bind` map from prop names to field names. For example, `bind: { children: footer }` sends the footer field to the button inside `CardFooter`. Bound fields stay off the root. Set `optional: true` to omit a part when a text prop is blank. Wrappers disappear when all their children are omitted. The preview, TypeScript and `.nord` examples share the resulting tree.

For an interactable, set `playground.factory` to the exported factory and the values it registers, as in `tabs.md`. The entries in `children` then name the parts it returns, and the example has no root component.

The gallery pairs `variant` with `style`, `underline` or `size` when available. Set `gallery` to override field defaults in the table.

The Tokens section on each page lists the custom properties named after the component, such as `--runes-card-padding` for Card. `src/tokens.ts` reads them from `definitions.css` and the two theme files in the Runes package.

The site imports `@grainular/runes` by name. Rebuild the package after changing its implementation.

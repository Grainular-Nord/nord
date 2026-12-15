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

Each component has a Markdown description next to its implementation in `packages/@grainular/runes/src/<category>/<domain>/`, for example `primitives/buttons/button.md`. Set `title` and `description` in frontmatter and begin the body with a level-two heading. Aurora's loader and sidebar both discover Markdown through `src/pages.ts`. The filename determines the route and component name (`icon-button.md` becomes `/icon-button` and `IconButton`). Slugs must be unique across categories.

To add interactive controls, create `src/playground/<slug>.preview.ts` in this site. Export a default `definePreview` with the fields, a function mapping them to props, and the component. An optional fourth argument supplies shorter labels for the gallery. See `button.preview.ts` for an example. Vite discovers these files automatically. A guide without a preview renders as documentation alone.

The site imports `@grainular/runes` by name. Rebuild the package after changing its implementation.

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

Each component has a Markdown description next to its implementation in `packages/@grainular/runes/src/<category>/<domain>/`. Use the kebab-case component name, for example `primitives/buttons/icon-button.md` for `IconButton`. Set `title` and `description` in frontmatter and begin the body with a level-two heading. Keep component-specific explanations, examples and accessibility notes there.

Register the preview in `src/playground/examples.ts`. The catalog derives each slug and sidebar group from the preview registry. Aurora expands `docs/[...]/index.md` through `src/components.loader.ts` at build time. The layout merges the description headings with the shared gallery heading. The gallery reads its columns and rows from the variant and style controls.

Define the editable fields and map them to the component's props once. The same props drive the live preview, TypeScript example and experimental component tags. Open **Code** and use the syntax selector to switch. The selection stays in this browser when local storage is available. The selector only changes generated examples. Handwritten Markdown code fences remain unchanged.

Run `npm test --workspace runes.nordjs.dev` after building the workspace packages. The tests compile the generated tags with the Nørd preprocessor and compare rendered HTML with TypeScript and the live example. The preprocessor runs only in tests.

# @grainular/aurora

## 2.4.1

### Patch Changes

- [#219](https://github.com/Grainular-Nord/nord/pull/219) [`d842292`](https://github.com/Grainular-Nord/nord/commit/d842292f0b4be3434aa42ff233fa5782fea9dfca) Thanks [@IamSebastianDev](https://github.com/IamSebastianDev)! - Update package READMEs with corrected setup instructions, examples, and documentation links. Clarify mounting, cleanup, and list item identity in Nørd’s API documentation.

- [#219](https://github.com/Grainular-Nord/nord/pull/219) [`adb0fc5`](https://github.com/Grainular-Nord/nord/commit/adb0fc53d4e47cdff44c5a64d6f651997779e974) Thanks [@IamSebastianDev](https://github.com/IamSebastianDev)! - Add [Nørd ecosystem guides](https://docs.nordjs.dev/ecosystem) with dedicated navigation, installation instructions, and examples for each package. The Forms and Router guides cover custom validation, saving drafts, navigation hooks, lazy loading, and view transitions.
- Updated dependencies [[`d842292`](https://github.com/Grainular-Nord/nord/commit/d842292f0b4be3434aa42ff233fa5782fea9dfca)]:
    - vite-plugin-nord-md@2.2.1

## 2.4.0

### Minor Changes

- [#206](https://github.com/Grainular-Nord/nord/pull/206) [`c8ccdd2`](https://github.com/Grainular-Nord/nord/commit/c8ccdd27d11c85c26dfe99eee0cb9b6968cbc48c) Thanks [@IamSebastianDev](https://github.com/IamSebastianDev)! - Add frontmatter loaders to Aurora. A loader can supply data and metadata to one page or generate multiple routes from a Markdown template. Components and islands can read the current page's data through `readData` with a synchronous Standard Schema validator.

    Add the optional `deferContent` setting to the Markdown plugin so consumers can create the content after setting up the page's render context.

- [#208](https://github.com/Grainular-Nord/nord/pull/208) [`54b8fa8`](https://github.com/Grainular-Nord/nord/commit/54b8fa8ddd5a2f80571a32d4cfb1893c9551dd00) Thanks [@IamSebastianDev](https://github.com/IamSebastianDev)! - Add an opt-in `viewTransitions` setting that crossfades the main content on supported same-origin page navigations and respects reduced-motion preferences.

### Patch Changes

- Updated dependencies [[`c8ccdd2`](https://github.com/Grainular-Nord/nord/commit/c8ccdd27d11c85c26dfe99eee0cb9b6968cbc48c)]:
    - vite-plugin-nord-md@2.2.0

## 2.3.1

### Patch Changes

- [`0ba295b`](https://github.com/Grainular-Nord/nord/commit/0ba295b0101c03d6cf4a732a41b7de8dacd776b3) Thanks [@IamSebastianDev](https://github.com/IamSebastianDev)! - Ensure CSS imported from `aurora.config.ts` is included in the client bundle.

## 2.3.0

### Minor Changes

- [#169](https://github.com/Grainular-Nord/nord/pull/169) [`c23b479`](https://github.com/Grainular-Nord/nord/commit/c23b479c340addd72b25749b201ab19d6b74fdbb) Thanks [@IamSebastianDev](https://github.com/IamSebastianDev)! - Export generated heading metadata from Markdown modules and render Aurora page outlines as static, two-level hierarchies with a client-side active-section observer.

- [#166](https://github.com/Grainular-Nord/nord/pull/166) [`33bef82`](https://github.com/Grainular-Nord/nord/commit/33bef8258f98d3938c57d2cb20d21603a9d22439) Thanks [@IamSebastianDev](https://github.com/IamSebastianDev)! - Add optional `source` page frontmatter for rendering a See source link in the built-in docs layout.

- [#165](https://github.com/Grainular-Nord/nord/pull/165) [`7b243d1`](https://github.com/Grainular-Nord/nord/commit/7b243d16693a9856e3c6778bf5904d25c18924a4) Thanks [@IamSebastianDev](https://github.com/IamSebastianDev)! - Make routable top-level navigation groups collapsible and use consistent font weight across all top-level items.

- [#167](https://github.com/Grainular-Nord/nord/pull/167) [`0bebe9e`](https://github.com/Grainular-Nord/nord/commit/0bebe9e278f2d3d2c183d8a6eb4097779efd7821) Thanks [@IamSebastianDev](https://github.com/IamSebastianDev)! - Expose programmatic `dev`, `build`, and `preview` functions and use them to run the Aurora CLI commands.

- [#163](https://github.com/Grainular-Nord/nord/pull/163) [`1baf1c2`](https://github.com/Grainular-Nord/nord/commit/1baf1c2a11cc435c58c9c459ee932c5ae36b42e5) Thanks [@IamSebastianDev](https://github.com/IamSebastianDev)! - Add route-specific sidebar navigation views through optional top-level `root` fields.

### Patch Changes

- Updated dependencies [[`c23b479`](https://github.com/Grainular-Nord/nord/commit/c23b479c340addd72b25749b201ab19d6b74fdbb)]:
    - vite-plugin-nord-md@2.1.0

## 2.2.0

### Minor Changes

- [#137](https://github.com/Grainular-Nord/nord/pull/137) [`1876771`](https://github.com/Grainular-Nord/nord/commit/1876771d0d470937da492b6472bd378b38ac8937) Thanks [@IamSebastianDev](https://github.com/IamSebastianDev)! - Adds a 'lastUpdated' frontmatter property, to allow displaying the last generation timestamp, per page

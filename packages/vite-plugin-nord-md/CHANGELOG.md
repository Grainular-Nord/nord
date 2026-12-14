# vite-plugin-nord-md

## 2.2.1

### Patch Changes

- [#219](https://github.com/Grainular-Nord/nord/pull/219) [`d842292`](https://github.com/Grainular-Nord/nord/commit/d842292f0b4be3434aa42ff233fa5782fea9dfca) Thanks [@IamSebastianDev](https://github.com/IamSebastianDev)! - Update package READMEs with corrected setup instructions, examples, and documentation links. Clarify mounting, cleanup, and list item identity in Nørd’s API documentation.

## 2.2.0

### Minor Changes

- [#206](https://github.com/Grainular-Nord/nord/pull/206) [`c8ccdd2`](https://github.com/Grainular-Nord/nord/commit/c8ccdd27d11c85c26dfe99eee0cb9b6968cbc48c) Thanks [@IamSebastianDev](https://github.com/IamSebastianDev)! - Add frontmatter loaders to Aurora. A loader can supply data and metadata to one page or generate multiple routes from a Markdown template. Components and islands can read the current page's data through `readData` with a synchronous Standard Schema validator.

    Add the optional `deferContent` setting to the Markdown plugin so consumers can create the content after setting up the page's render context.

## 2.1.0

### Minor Changes

- [#169](https://github.com/Grainular-Nord/nord/pull/169) [`c23b479`](https://github.com/Grainular-Nord/nord/commit/c23b479c340addd72b25749b201ab19d6b74fdbb) Thanks [@IamSebastianDev](https://github.com/IamSebastianDev)! - Export generated heading metadata from Markdown modules and render Aurora page outlines as static, two-level hierarchies with a client-side active-section observer.

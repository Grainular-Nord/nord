---
'@grainular/aurora': minor
'vite-plugin-nord-md': minor
---

Add frontmatter loaders to Aurora. A loader can supply data and metadata to one page or generate multiple routes from a Markdown template. Components and islands can read the current page's data through `readData` with a synchronous Standard Schema validator.

Add the optional `deferContent` setting to the Markdown plugin so consumers can create the content after setting up the page's render context.

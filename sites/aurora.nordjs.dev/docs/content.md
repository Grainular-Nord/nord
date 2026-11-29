---
title: Content and loaders
description: Load page data and generate pages from Markdown templates.
layout: docs
lastUpdated: true
links:
    prev:
        text: Configuration
        link: /configuration
    next:
        text: Markdown
        link: /markdown
---

# Content and loaders

Aurora selects Markdown pages with the `content` option. Routes are inferred from file paths, and each page can load data during generation.

```ts title="aurora.config.ts"
export default defineConfig({
    content: 'docs/**/*.md',
});
```

`content` accepts a glob or an array of globs. Patterns form one content tree relative to their common directory. See [Routing](/routing) for route inference.

## Page loaders

Any page can declare a loader in its frontmatter. The loader path is relative to the Markdown file and may point outside the content tree. A loader returning a single entry supplies data and optional metadata to that page.

```md title="docs/modules/index.md"
---
loader: ./overview.loader.ts
layout: docs
---

# Modules
```

```ts title="docs/modules/overview.loader.ts"
import type { AuroraContentLoader } from '@grainular/aurora';

const loadOverview = (async () => ({
    data: { modules: [] },
    meta: { title: 'Modules' },
})) satisfies AuroraContentLoader;

export default loadOverview;
```

## Dynamic pages

When a loader returns an array, Aurora generates a page for each entry. A `[...]` directory marks where the slug goes in the route. This allows an overview page and dynamic pages to share a route prefix.

```text
docs/
  index.md
  modules/
    index.md
    [...]/
      index.md
      modules.loader.ts
```

```md title="docs/modules/[...]/index.md"
---
loader: ./modules.loader.ts
layout: docs
---

# Module
```

The loader's default export returns an array of entries. Each entry supplies a `slug`, a `data` object, and optional page metadata. The slug can include multiple path segments.

```ts title="docs/modules/[...]/modules.loader.ts"
import { basename } from 'node:path';
import type { AuroraContentLoader } from '@grainular/aurora';

type Module = { name: string };

const loadModules = (async () => {
    const files = import.meta.glob<Module>('../../../data/modules/*.json', { import: 'default' });

    return Promise.all(
        Object.entries(files).map(async ([file, load]) => {
            const module = await load();
            const slug = basename(file, '.json');

            return {
                slug,
                data: { module },
                meta: { title: module.name },
            };
        }),
    );
}) satisfies AuroraContentLoader;

export default loadModules;
```

For example, `data/modules/ripples.json` generates `/modules/ripples` from the shared Markdown page. Slugs can include multiple path segments, such as `filters/ripples`. A single entry with a slug also works in a `[...]` directory. For a page without a `[...]` directory, an array appends each slug to the page's route. An empty array generates no pages. Entry metadata overrides the page's frontmatter.

Components can read the current page's data with a synchronous Standard Schema validator. The schema determines the return type and validates the value both during static rendering and in client islands.

```ts
import { readData } from '@grainular/aurora';
import { html } from '@grainular/nord';
import { moduleSchema } from './module-schema';

const ModuleDetails = () => {
    const module = readData('module', moduleSchema);
    return html`<p>${module.name}</p>`;
};

export default ModuleDetails;
```

Aurora embeds loader data in the generated HTML so client islands can access it. A missing key, invalid value, or asynchronous schema causes an error identifying the page and key.

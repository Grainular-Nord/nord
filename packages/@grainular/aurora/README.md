# Aurora

Aurora is a Markdown-first static site framework built with Nørd. It emits static HTML and activates only configured client components as independent islands.

## Configuration

Start with `index.md`. Add an optional `aurora.config.ts` to configure routes, metadata, components, layouts, styles, or Vite options.

```ts
import { defineConfig } from '@grainular/aurora';

export default defineConfig({
    content: 'docs/**/*.md',
    navigation: [
        { path: '/', label: 'Home' },
        {
            label: 'Guide',
            children: [
                { path: '/guide', label: 'Getting started' },
                { path: '/api', label: 'API' },
            ],
        },
    ],
});
```

Here, `content` matches Markdown files under `docs/`, including `index.md`, `guide.md`, and `api.md`. Navigation links point to the resulting routes. Both links and groups can have `children`.

Aurora supplies its default theme automatically. Any CSS imported by the config joins the client bundle and can override it.

## Development and builds

```bash
aurora dev
aurora build
aurora preview
```

Production builds include a documentation index (`llms.txt`) and the full text of configured Markdown pages (`llms-full.txt`).

Use the `vite` property for advanced Vite settings. Aurora manages the project root, application mode, and build entry.

## Contributing

Bug reports, documentation fixes, and pull requests are welcome. See the [contributing guide](../../../contributing.md) for setup and testing instructions.

## License

[MIT](../../../license.md)

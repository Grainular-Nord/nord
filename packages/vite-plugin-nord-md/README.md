# vite-plugin-nord-md

Compile Markdown into [Nørd](https://docs.nordjs.dev) templates with GitHub Flavored Markdown, YAML frontmatter, and custom directive blocks.

## Usage

Register the plugin in `vite.config.ts`. This example uses the `Note` component from `@grainular/aurora`.

```ts
import { defineConfig } from 'vite';
import { nordMarkdown } from 'vite-plugin-nord-md';

export default defineConfig({
    plugins: [
        nordMarkdown({
            components: [{ identifier: 'Note', importPath: '@grainular/aurora/runtime' }],
        }),
    ],
});
```

Use the registered component in a Markdown file.

```md
:::Note
This block renders inside the Note component.
:::
```

Each `.md` module exports `meta` for the frontmatter and `content` for the Nørd fragment. Set `deferContent: true` to export a function that creates the fragment on demand.

Use `transforms` to preprocess Markdown before parsing. Extend the [unified](https://unifiedjs.com) pipeline with `remarkPlugins` and `rehypePlugins`.

## Contributing

Bug reports, documentation fixes, and pull requests are welcome. See the [contributing guide](../../contributing.md) for setup and testing instructions.

## License

[MIT](../../license.md)

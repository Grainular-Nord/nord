# @grainular/preprocessor (experimental)

> [!WARNING]
> **This is an experiment.** Syntax and behaviour can change or be removed in any release. It is not needed to use Nørd,
> and not recommended for production yet.
>
> It needs an advanced TypeScript setup: a **release candidate of TypeScript 7.1**, permission to run code from a
> package in the compiler and editor, and in VS Code the **TypeScript 7** and **Nørd** extensions. Without them, `.nord`
> files are not type checked, and organizing imports can remove imports which are only used as tags.

Component tags for Nørd `html` templates, written in `.nord` files. A `.nord` file is ordinary TypeScript. The output is
ordinary Nørd code, so the runtime and rendering model are unchanged.

```ts
// card.nord
html`
    <Card title="Hi" count=${count}>
        <p>Body</p>
    </Card>
`;

// compiles to
html`${Card({ title: 'Hi', count: count, children: html`<p>Body</p>` })}`;
```

Tags in `.ts` files are not transformed.

## Requirements

| What                                    | Why                                                       |
| --------------------------------------- | --------------------------------------------------------- |
| `@grainular/nord` 2                     | The compiled code is ordinary Nørd                        |
| Vite 8                                  | The only build integration so far                         |
| TypeScript 7.1 (`typescript@rc`)        | Content mappers, which let `tsc` and editors read `.nord` |
| `tsc --runExternalCode`                 | A content mapper runs code of this package                |
| VS Code: **TypeScript 7** extension     | The built-in TypeScript 6 cannot run content mappers      |
| VS Code: **Nørd for VS Code** extension | Highlighting, and announces `.nord` files to TypeScript   |

Other editors have not been tried.

## Setup

```bash
npm install -D @grainular/preprocessor typescript@rc
```

Add the Vite plugin, which transforms the files for development and builds:

```ts
// vite.config.ts
import { nordPreprocessor } from '@grainular/preprocessor/vite';
import { defineConfig } from 'vite';

export default defineConfig({ plugins: [nordPreprocessor()] });
```

Register the content mapper, which lets TypeScript check `.nord` files:

```json
// tsconfig.json
{
    "contentMappers": [{ "package": "@grainular/preprocessor", "extensions": [".nord"] }],
    "include": ["src"]
}
```

```bash
tsc --runExternalCode -p tsconfig.json
```

Import `.nord` files with their extension.

### VS Code

VS Code ships TypeScript 6, which never runs the mapper. You need:

1. The **TypeScript 7** extension (`TypeScriptTeam.native-preview`).
2. The **Nord for VS Code** extension, which highlights `.nord` files and announces them to TypeScript.
3. The TypeScript of your project instead of the built-in one, as version 7.0 cannot run content mappers:

```json
// .vscode/settings.json
{ "js/ts.experimental.useTsgo": true, "js/ts.tsdk.path": "node_modules/typescript" }
```

Then allow the content mapper when asked.

## Syntax

| Written                          | Compiles to                       |
| -------------------------------- | --------------------------------- |
| `<Card />`, `<ui.Card />`        | `Card({})`, `ui.Card({})`         |
| `title="Hi"`                     | `title: "Hi"` (always a string)   |
| `count=${1}`                     | `count: 1` (keeps its type)       |
| `count="${count}"`               | `count: count` (keeps its type)   |
| `title="Item ${id}"`             | ``title: `Item ${id}` ``          |
| `open`                           | `open: true`                      |
| `...${props}`                    | `...props`                        |
| `<List>${renderItem}</List>`     | `children: renderItem`            |
| `<Card><Title /></Card>`         | `children: Title({})`             |
| `<Card><Title /><Body /></Card>` | `children: [Title({}), Body({})]` |
| `<Card><p>Hi</p></Card>`         | ``children: html`<p>Hi</p>` ``    |

When the children are exclusively component tags, whitespace between them is ignored. Mixed content keeps its template, including any spaces between text and components. To keep a space between two inline components, use an explicit interpolation such as `${' '}`.

A component used as a tag receives one object with its attributes. One which takes a value instead, such as
`(count: number) => …`, is reported by the type check. A tag is a component if it starts with a capital letter, contains a dot. Interpolated tags such as `<${Card}>` are not supported and
reported as an error: assign the component to a variable, such as `const Tag = …`, and write `<Tag />`. Directives cannot be
applied to components.

Props can be collected and passed on with rest and spread, which are type checked like any attribute. Later ones win:

```ts
export const Fancy = ({ title, ...rest }: CardProps) => html` <Card title="Fancy ${title}" ...${rest} /> `;
```

The dots go in front of the interpolation. `${{ ...props }}` is read as a directive, which components do not take.

## While typing

Editors keep working while markup is incomplete. An unfinished tag is reported and treated as self closing, and the rest
of the file is checked as usual. While the TypeScript does not parse, all imports of the file
count as used.

The build is strict, and fails for any invalid markup.

## Known limits

- Tried with TypeScript 7.1.1-rc and version 1.0.2 of the TypeScript 7 extension, on macOS.
- Attribute completion needs at least one typed character inside of a tag.
- Internal helpers, whose names start with `__nord`, can show up in completion lists.
- Linters and formatters skip `.nord` files.

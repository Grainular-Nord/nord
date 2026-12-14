# @grainular/codemirror

A CodeMirror workspace for Nørd applications. It manages project files, sharing, and downloads. The host application supplies the theme, preview, and runtime.

## Project utilities

```ts
import { createEditorProject, downloadProject, projectShareUrl } from '@grainular/codemirror';

const project = createEditorProject([{ path: 'main.ts', contents: 'export {};' }]);

const shareUrl = projectShareUrl({ files: project.files() });
downloadProject(project.files(), 'my-app');
```

## Workspace slots

`EditorWorkspace` provides five slots for custom UI — `toolbarStart`, `toolbarEnd`, `sidebar`, `panel`, and `status`.

Use the `data-grainular-editor` attributes to style these regions independently of CodeMirror’s generated class names.

## Contributing

Bug reports, documentation fixes, and pull requests are welcome. See the [contributing guide](../../../contributing.md) for setup and testing instructions.

## License

[MIT](../../../license.md)

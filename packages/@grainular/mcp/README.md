# @grainular/mcp

A local [Model Context Protocol](https://modelcontextprotocol.io) server for [Nørd](https://nordjs.dev). It gives AI agents and editors the documentation and the API signatures of the version installed in your project. It runs over stdio, needs no network access once installed, and sends none of your code anywhere.

## Setup

Add the server to your MCP client's configuration:

```json
{
    "mcpServers": {
        "nord": {
            "command": "npx",
            "args": ["-y", "@grainular/mcp"]
        }
    }
}
```

`get_api` looks for installed packages from the directory the server is started in. If your client starts it somewhere else, add `"--root", "/path/to/project"` to `args`.

## Versions

`@grainular/mcp` is released together with `@grainular/nord` and shares its version number. To get the documentation that matches your project, use the version of Nørd you have installed, for example `"args": ["-y", "@grainular/mcp@2.6.0"]`.

## Tools

| Tool          | Purpose                                                              |
| ------------- | -------------------------------------------------------------------- |
| `search_docs` | Find documentation sections, examples and recommended patterns       |
| `get_doc`     | Read a documentation page, or list all pages                         |
| `get_api`     | Get signatures and doc comments of an installed `@grainular` package |

The documentation covers Nørd and its ecosystem packages. It is bundled with the package, so it reflects the release of `@grainular/mcp` you run. `get_api` always reads the installed package.

## License

MIT

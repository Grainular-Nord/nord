---
title: MCP server
description: Give AI agents and editors Nørd's documentation and the API signatures of your installed version.
layout: docs
lastUpdated: true
links:
    prev:
        text: LLM documentation
        link: /llms
---

# MCP server

`@grainular/mcp` is a [Model Context Protocol](https://modelcontextprotocol.io) server for Nørd. It lets AI agents search this documentation, including the [ecosystem guides](/ecosystem), and read the API signatures of the packages installed in your project, instead of guessing from what they know about other frameworks.

The server runs on your machine over stdio. The documentation ships with the package, and none of your code is sent anywhere by the server. It requires Node.js 20 or newer.

## Choosing a version

`@grainular/mcp` is released together with `@grainular/nord` and shares its version number. Use the version of Nørd your project has installed, so the documentation matches your code. Replace `<version>` in the examples below with that number.

```bash
npm ls @grainular/nord
```

## Setup

### Claude Code

```bash
claude mcp add nord -- npx -y @grainular/mcp@<version>
```

### opencode

Add the server to your `opencode.json`:

```json title="opencode.json"
{
    "mcp": {
        "nord": {
            "type": "local",
            "command": ["npx", "-y", "@grainular/mcp@<version>"],
            "enabled": true
        }
    }
}
```

### Other clients

Most clients that support local servers accept this format:

```json
{
    "mcpServers": {
        "nord": {
            "command": "npx",
            "args": ["-y", "@grainular/mcp@<version>"]
        }
    }
}
```

## Tools

| Tool          | Purpose                                                              |
| ------------- | -------------------------------------------------------------------- |
| `search_docs` | Find documentation sections, examples, and recommended patterns      |
| `get_doc`     | Read a documentation page, or list all pages                         |
| `get_api`     | Get signatures and doc comments of an installed `@grainular` package |

## Troubleshooting

### No types found

`get_api` looks for installed packages from the directory the server is started in. If your client starts it outside your project, pass the project's absolute path with `--root`:

```json
{
    "command": "npx",
    "args": ["-y", "@grainular/mcp@<version>", "--root", "/absolute/path/to/project"]
}
```

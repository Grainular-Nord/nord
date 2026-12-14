---
title: Ecosystem
description: Choose a package for your Nørd application.
layout: docs
lastUpdated: true
---

# Ecosystem

Nørd and [Grains](/reactivity) cover rendering and reactive state. Add a package when you need more. Each guide includes installation instructions and examples you can use in an existing project.

## Building an application

- [Router](/ecosystem/router) maps URLs to components. Start here if a view should survive a reload or be shareable as a link.
- [Forms](/ecosystem/forms) keeps field values, validation errors, and interaction state together. Use it when several inputs need to be validated as a group.
- [Resource](/ecosystem/resource) loads data again when a dependency changes. It can cancel the previous request as the user types or changes pages.
- [Silo](/ecosystem/silo) groups shared state with the actions that change it. Components can subscribe to just the values they display.

## Sharing components

- [Styled](/ecosystem/styled) scopes CSS rules to a component within a Nørd application.
- [Custom Elements](/ecosystem/custom-elements) lets other applications use a Nørd component through an HTML tag, attributes, and DOM events.

## Publishing a site

[Aurora](/ecosystem/aurora) builds Markdown pages as static HTML. Use it for documentation, articles, and sites where only a few components need JavaScript.

## Working with AI agents

[MCP server](/llms/mcp) lets coding agents search these guides and read the API signatures of the packages you have installed.

## Where to start

For a project directory, start with Router so each project has a URL. Pass the selected project ID to Resource to load its details. If the page includes an edit screen, use Forms for the draft. The URL and the resource already hold the selection and the fetched data, so you can leave those out of shared state.

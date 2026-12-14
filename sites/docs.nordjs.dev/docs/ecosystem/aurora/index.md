---
title: Aurora
description: Build a static site from Markdown and add interactive Nørd components.
layout: docs
lastUpdated: true
links:
    prev:
        text: Ecosystem
        link: /ecosystem
    next:
        text: Pages and navigation
        link: /ecosystem/aurora/navigation
---

# Aurora

Aurora is a static site generator built with Nørd. Write pages in Markdown, configure their navigation, and add interactive components where readers need them. This documentation site uses Aurora.

## Installation

Start in an empty directory with a `package.json`. Run `npm init -y` to create one if needed.

```bash
npm install @grainular/nord @grainular/grains
npm install --save-dev @grainular/aurora vite typescript
```

## Create a page

Create `index.md` in the project root. The frontmatter gives the page a title and description. The Markdown below it becomes the body.

```md title="index.md"
---
title: Field notes
description: A notebook for the project team.
---

# Field notes

Keep a record of the decisions behind each release.
```

Run the development server and open the URL it prints.

```bash
npx aurora dev
```

## Build and preview

```bash
npx aurora build
npx aurora preview
```

The build writes static files to `dist/`. Deploy that directory to a static host. To add more pages, [configure the content directory and navigation](/ecosystem/aurora/navigation).

The [Aurora documentation](https://aurora.nordjs.dev/) covers the CLI, configuration, layouts, and deployment in depth.

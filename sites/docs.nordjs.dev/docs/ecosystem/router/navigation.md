---
title: Links and navigation
description: Use native links, mark the active page, and choose how navigation changes history.
layout: docs
lastUpdated: true
links:
    prev:
        text: Route parameters and queries
        link: /ecosystem/router/routes
    next:
        text: Hooks and redirects
        link: /ecosystem/router/hooks
---

# Links and navigation

Use an anchor when the destination is known at render time. Users can copy the link, open it in a new tab, or bookmark it. Use `navigate` when an action determines the destination, such as creating a project.

## Highlight the active link

```ts title="navigation.ts"
import { html } from '@grainular/nord';
import { active } from '@grainular/router';

export const Navigation = () => html`
    <nav aria-label="Main">
        <a href="/" ${active('current')}>Home</a>
        <a href="/projects" ${active('current', { exact: false })}>Projects</a>
        <a href="/settings" ${active('current')}>Settings</a>
    </nav>
`;
```

`active` toggles a CSS class when the link mounts and after a successful navigation. Style `a.current` in your stylesheet. The directive compares the current pathname with the literal `href`, so use root-relative paths without query strings or hashes.

| Current URL              | Link with `current` |
| ------------------------ | ------------------- |
| `/`                      | Home                |
| `/projects/42?tab=files` | Projects            |
| `/settings?tab=profile`  | Settings            |
| `/settings/profile`      | None                |

Matching is exact by default. `exact: false` uses a string prefix, so `/projects` would also match `/projects-archive`. Keep the home link exact because every pathname starts with `/`.

## Navigate after an action

```ts title="open-project.ts"
import { navigate } from '@grainular/router';

export function openProject(id: string, tab: string) {
    const query = new URLSearchParams({ tab });
    navigate('/projects/' + encodeURIComponent(id) + '?' + query);
}

export function finishSetup() {
    navigate({ path: '/projects', history: 'replace' });
}
```

`openProject('42', 'files')` opens `/projects/42?tab=files`. The browser normally adds this destination to history. `finishSetup` replaces the current entry so Back skips the completed setup page.

`navigate` delegates to the browser and returns `void`. To react to the committed route, subscribe to `router.state` and release that subscription when its owner goes away.

## When the browser takes over

The router skips hash-only changes, downloads, events carrying form data, and navigations the browser cannot intercept. It also leaves unmatched paths to the browser. Serve your application entry point at every client route that should support a direct visit.

To navigate after [submitting a form](/ecosystem/forms/submission), prevent the default submission in the form handler and call `navigate` after the save succeeds.

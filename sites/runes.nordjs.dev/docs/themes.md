---
title: Themes
description: Compare the two included themes and headless controls.
layout: docs
---

# Themes

Use the theme selector in the top bar to switch between Runes, Aurora and Headless across all examples. Try saving a change or toggling the star before switching themes.

:::Preview
:::

## Choose a stylesheet

Import one theme for the entire page. Omit both stylesheets for headless use. Your existing CSS still applies.

```ts
import '@grainular/runes/themes/runes.css';
```

For compact controls and sharper corners, use `@grainular/runes/themes/aurora.css`.

## Scope a theme

Import both stylesheets to mix themes. Select a default on the document element with `data-runes-theme="runes"`. Without a selection the last imported theme provides the defaults.

```html
<section data-runes-theme="aurora" data-theme="dark">...</section>
<section data-runes-theme="headless">...</section>
```

The themes use CSS `@scope` and `light-dark()`. Each region follows the system unless you set `data-theme` to `light` or `dark` on it. Override tokens on the region to customize the controls.

```css
[data-runes-theme='runes'] {
    --runes-radius: 4px;
    --runes-control-height: 2.5rem;
}
```

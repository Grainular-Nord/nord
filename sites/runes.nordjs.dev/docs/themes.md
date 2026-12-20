---
title: Themes
description: Choose a Runes theme and customize spacing, colors and individual components with CSS custom properties.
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

For compact controls and sharper corners, use `@grainular/runes/themes/aurora.css`. Importing either stylesheet loads the complete theme. The files described below are included automatically.

## Scope a theme

Import both stylesheets to mix themes. Select a default on the document element with `data-runes-theme="runes"`. Without a selection the last imported theme provides the defaults.

```html
<section data-runes-theme="aurora" data-theme="dark">...</section>
<section data-runes-theme="headless">...</section>
```

A headless region inside a themed page opts out of visual styling. Shared layout and accessibility rules still apply, including the breadcrumb list layout and visually hidden content. Omit both imports to leave all styling to your application.

The themes use CSS `@scope` and `light-dark()`. Each region follows the system unless you set `data-theme` to `light` or `dark` on it. Override tokens on the region to customize the controls.

```css
[data-runes-theme='runes'] {
    --runes-radius: 4px;
    --runes-control-height: 2.5rem;
}
```

## How themes work

A theme connects three layers of CSS. For example, the medium avatar gets its size in three steps.

1. **Tokens** provide the scale. `tokens.css` sets `--runes-space-20` to twenty times the spacing unit.
2. **Definitions** give those values a purpose. `definitions.css` sets `--runes-avatar-size` to `var(--runes-space-20)`. Each theme also supplies its own definitions for colors, control height and corner radius.
3. **Component styles** apply the definitions. `controls.css` uses `--runes-avatar-size` for both dimensions of the avatar.

Importing a theme loads all three layers. Change a token on the theme region to update every definition that uses it. Override a definition closer to the component to change just that part of the interface.

These three layers describe how values flow. The stylesheets share one CSS cascade layer, `@layer runes`. Write overrides in ordinary, unlayered CSS so they take precedence over the theme defaults.

## Configure spacing and sizing

Set custom properties in your own stylesheet. Use `:root` for a page with one theme, or target the element with `data-runes-theme` when you scope themes. Each theme region defines its own defaults.

```css
[data-runes-theme='runes'] {
    --runes-space-unit: 1.5px;
    --runes-control-height: var(--runes-space-18);
    --runes-font-size-md: 0.8125rem;
    --runes-focus-width: 3px;
}
```

The spacing scale multiplies `--runes-space-unit` (0.125rem by default) by the number in each token. For example, `--runes-space-4` is 0.5rem and `--runes-space-8` is 1rem. Cards and panels both use eight units of padding. Set the unit on the theme region so the derived values update together.

Avatars use 16, 20 and 24 units for small, medium and large sizes. Badge gaps use two units, and badge corners are capped at three units. For example, a 1.5px spacing unit yields a 30px medium avatar and a 3px badge gap.

The available spacing steps are 1 through 8, then 10, 11, 12, 14, 16, 18, 20 and 24. Font sizes use a separate scale from `--runes-font-size-xs` to `--runes-font-size-xl`. Changing spacing leaves text sizes alone.

## Override one component

Component properties inherit through the DOM. Set them on a container or on a single control. These examples keep the surrounding theme intact.

```css
.project-list {
    --runes-item-padding: var(--runes-space-4) var(--runes-space-6);
    --runes-item-gap: var(--runes-space-4);
    --runes-avatar-size: var(--runes-space-16);
}

.featured [data-rune='card'] {
    --runes-card-padding: var(--runes-space-12);
    --runes-card-content-gap: var(--runes-space-6);
}
```

Custom properties that refer to other properties resolve where they are declared. For example, changing `--runes-space-unit` on a card cannot recalculate a padding definition it already inherited. Set `--runes-card-padding` on that card instead.

## Customize colors

Set color definitions on the theme region. Use `light-dark()` for values that follow the appearance switch. The first color is used in light mode and the second in dark mode.

```css
[data-runes-theme='runes'] {
    --runes-accent: light-dark(#155437, #8be4b2);
    --runes-surface: light-dark(#f5fbf7, #13251b);
    --runes-focus-color: var(--runes-accent);
}
```

## Common custom properties

| Area              | Custom properties                                                                                                    |
| ----------------- | -------------------------------------------------------------------------------------------------------------------- |
| Typography        | `--runes-font`, `--runes-font-mono`, `--runes-font-size-xs` through `--runes-font-size-xl`                           |
| Borders and focus | `--runes-border-width`, `--runes-radius`, `--runes-focus-color`, `--runes-focus-offset`, `--runes-focus-width`       |
| Buttons           | `--runes-control-height`, `--runes-control-step`, `--runes-button-gap`, `--runes-button-padding-inline`              |
| Inline elements   | `--runes-badge-padding`, `--runes-pill-padding`, `--runes-kbd-padding`, `--runes-icon-size`                          |
| Cards and rows    | `--runes-card-padding`, `--runes-card-content-gap`, `--runes-item-gap`, `--runes-item-padding`, `--runes-action-gap` |
| Avatars           | `--runes-avatar-size`, `--runes-avatar-font-size`                                                                    |
| Navigation        | `--runes-breadcrumbs-gap` accepts a single gap or separate row and column gaps                                       |
| Surfaces          | `--runes-panel-padding`, `--runes-callout-padding`, `--runes-empty-padding`, `--runes-popover-padding`               |
| Status            | `--runes-danger`, `--runes-success`, `--runes-warning`, `--runes-progress-height`, `--runes-spinner-size`            |

For avatars, spinners and progress bars, the base size applies to `md`. Append `-sm` or `-lg` to configure the other sizes. Small and large buttons subtract or add `--runes-control-step` to the base height unless you set `--runes-control-height-sm` or `--runes-control-height-lg` directly.

---
title: Selector scope
description: Understand which elements a scoped rule can match and where global CSS still applies.
layout: docs
lastUpdated: true
links:
    prev:
        text: Styled
        link: /ecosystem/styled
    next:
        text: Sharing styles
        link: /ecosystem/styled/reuse
---

# Selector scope

## Inspect a rule

During hydration, Styled adds a generated attribute to the elements in the template. It appends an attribute selector to the stylesheet rule and adopts the stylesheet into the document.

For a rule such as `.card { padding: 1rem }`, the browser sees a selector resembling `.card[nø-abc123]`. Inspect the element and the matching rule in your browser’s developer tools to see the actual value. It changes between runs.

## Choose a selector

Keep one selector per rule. The current implementation appends the scope to the end of the selector text. In a comma-separated selector such as `.title, .subtitle`, only the final selector receives the attribute. Write two rules to keep both scoped.

```css
.title {
    font-weight: 600;
}

.subtitle {
    font-weight: 600;
}
```

Global styles can still match the card. If an outside rule wins, inspect specificity and source order just as you would with a regular stylesheet. For a browser-enforced style boundary, consider a [custom element with a shadow root](/ecosystem/custom-elements/lifecycle).

## Server rendering

`renderToString` produces the template’s HTML. The stylesheet is installed during browser hydration. If a static page must have styles before any JavaScript runs, include those rules in the page stylesheet.

---
'@grainular/nord': patch
---

Require `Subscribable.subscribe` to return a cleanup function again. This restores compatibility with grains, so a `Subscribable` can be passed to `derived`, `combined` and `flattened`. Custom sources without cleanup can return `() => {}`.

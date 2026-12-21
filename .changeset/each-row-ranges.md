---
'@grainular/nord': patch
---

Fix `$each` misplacing, restoring, or dropping content when a row has a struct such as `$if` at its root. Repeated keys now render once instead of leaving nodes behind, and new rows are created from first to last.

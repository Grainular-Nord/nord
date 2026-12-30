---
'@grainular/nord': patch
---

The disposer returned by `mount` now removes the application's DOM nodes and runs cleanup. You can drop any manual removal of those nodes before calling the disposer.

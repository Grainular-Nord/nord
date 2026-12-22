# @grainular/nord

## 2.6.2

### Patch Changes

- [#232](https://github.com/Grainular-Nord/nord/pull/232) [`62c95f8`](https://github.com/Grainular-Nord/nord/commit/62c95f83310397c53d333931602062e49b020eba) Thanks [@IamSebastianDev](https://github.com/IamSebastianDev)! - Require `Subscribable.subscribe` to return a cleanup function again. This restores compatibility with grains, so a `Subscribable` can be passed to `derived`, `combined` and `flattened`. Custom sources without cleanup can return `() => {}`.

## 2.6.1

### Patch Changes

- [#230](https://github.com/Grainular-Nord/nord/pull/230) [`f383d39`](https://github.com/Grainular-Nord/nord/commit/f383d39e95ded120bcebb483a2a254445db0c76e) Thanks [@IamSebastianDev](https://github.com/IamSebastianDev)! - Fix `$each` misplacing, restoring, or dropping content when a row has a struct such as `$if` at its root. Repeated keys now render once instead of leaving nodes behind, and new rows are created from first to last.

- [#230](https://github.com/Grainular-Nord/nord/pull/230) [`5f71855`](https://github.com/Grainular-Nord/nord/commit/5f71855b7801ac0d260631a6be5e860a65ff036e) Thanks [@IamSebastianDev](https://github.com/IamSebastianDev)! - Resolve issue that would leave nodes inside switch stale

## 2.6.0

### Patch Changes

- [#219](https://github.com/Grainular-Nord/nord/pull/219) [`d842292`](https://github.com/Grainular-Nord/nord/commit/d842292f0b4be3434aa42ff233fa5782fea9dfca) Thanks [@IamSebastianDev](https://github.com/IamSebastianDev)! - Update package READMEs with corrected setup instructions, examples, and documentation links. Clarify mounting, cleanup, and list item identity in Nørd’s API documentation.

## 2.5.0

### Minor Changes

- [#214](https://github.com/Grainular-Nord/nord/pull/214) [`b34994b`](https://github.com/Grainular-Nord/nord/commit/b34994b425bba6f571117428bdcd5a53a7cc5c9a) Thanks [@IamSebastianDev](https://github.com/IamSebastianDev)! - Subscribable interface allows to forego cleanup functions making them optional again

### Patch Changes

- [#215](https://github.com/Grainular-Nord/nord/pull/215) [`baa6f1f`](https://github.com/Grainular-Nord/nord/commit/baa6f1fcffaa9c3b09067c3f728283980e16dfb0) Thanks [@IamSebastianDev](https://github.com/IamSebastianDev)! - Changes $each type T[] to readonly T[] to allow readonly arrays to be read without making them mutatble

- [#214](https://github.com/Grainular-Nord/nord/pull/214) [`5bc8f71`](https://github.com/Grainular-Nord/nord/commit/5bc8f71ae9b80b4d86c8a947916fe89c2ed6e20e) Thanks [@IamSebastianDev](https://github.com/IamSebastianDev)! - Improves lifecycle implementation and fixes nodes not running cleanup during unmount

## 2.4.0

### Minor Changes

- [#200](https://github.com/Grainular-Nord/nord/pull/200) [`ef76cbc`](https://github.com/Grainular-Nord/nord/commit/ef76cbc658709f1e08ac7bfe0bbe19f3e696ce61) Thanks [@IamSebastianDev](https://github.com/IamSebastianDev)! - Remove attributes whose complete bound value is `null` or `undefined` and restore them when the value becomes defined. Nullish values in mixed attributes render as empty segments. The `attr` directive now applies the same attribute rules in SSR, including boolean attributes and escaping. Direct attribute interpolation in SSR retains its existing text-based behavior.

### Patch Changes

- [#202](https://github.com/Grainular-Nord/nord/pull/202) [`b504e35`](https://github.com/Grainular-Nord/nord/commit/b504e354ca7e0a90f2610e771aca9cb85c284aeb) Thanks [@IamSebastianDev](https://github.com/IamSebastianDev)! - Render `$tag` elements, their children, and directive snapshots during server-side rendering, including HTML void elements.

## 2.3.0

### Minor Changes

- [#177](https://github.com/Grainular-Nord/nord/pull/177) [`04c29d1`](https://github.com/Grainular-Nord/nord/commit/04c29d138a1fc8b396df2d69f23c67f29f8379c9) Thanks [@IamSebastianDev](https://github.com/IamSebastianDev)! - Enable providing a generic to mounted to declare what element is being mounted

- [#176](https://github.com/Grainular-Nord/nord/pull/176) [`bd8c0ce`](https://github.com/Grainular-Nord/nord/commit/bd8c0ce5d9a2ac5a465e5efce0689c20e16b5cf9) Thanks [@IamSebastianDev](https://github.com/IamSebastianDev)! - Enables directly interpolation of array fragments inside the template parsing. This aligns the array operation API with the rest of the already possible logic in the template

- [#178](https://github.com/Grainular-Nord/nord/pull/178) [`76a074f`](https://github.com/Grainular-Nord/nord/commit/76a074f6938624550d85e48b8f9a3056102d9077) Thanks [@IamSebastianDev](https://github.com/IamSebastianDev)! - Widens the current ComponentFragment requirement to just Fragment, allowing better composition of primitives

## 2.2.1

### Patch Changes

- [#156](https://github.com/Grainular-Nord/nord/pull/156) [`6e4e6cc`](https://github.com/Grainular-Nord/nord/commit/6e4e6cccc67b7b4daf9ec3a9048df0207b295a85) Thanks [@IamSebastianDev](https://github.com/IamSebastianDev)! - Resolves an issue where during server side evaluation the mutation observer would not be available, even though it's never used

## 2.2.0

### Minor Changes

- [#154](https://github.com/Grainular-Nord/nord/pull/154) [`b596215`](https://github.com/Grainular-Nord/nord/commit/b596215c789e655e1e3297c689694cc2eb6d1e97) Thanks [@IamSebastianDev](https://github.com/IamSebastianDev)! - Add a $empty state to the $each struct

- [#147](https://github.com/Grainular-Nord/nord/pull/147) [`d6b625f`](https://github.com/Grainular-Nord/nord/commit/d6b625fec89d819223be039c88ecc456b80ec2f8) Thanks [@IamSebastianDev](https://github.com/IamSebastianDev)! - Interpolated values are now escaped when serialized on the server

- [#149](https://github.com/Grainular-Nord/nord/pull/149) [`afe915f`](https://github.com/Grainular-Nord/nord/commit/afe915fcb86fc84230ddfdc75275e17c4930b6a8) Thanks [@IamSebastianDev](https://github.com/IamSebastianDev)! - Allows directives to define a optional SSR snapshot to render

- [#146](https://github.com/Grainular-Nord/nord/pull/146) [`efc74e4`](https://github.com/Grainular-Nord/nord/commit/efc74e4b9443757504aaa07bab96533b58403e2e) Thanks [@IamSebastianDev](https://github.com/IamSebastianDev)! - Changes the lifecycle observer from a global singleton to a injected instance. This allows for individual construction and teardown of applications without crosscutting issues between applications

## 2.1.0

# @grainular/router

Client-side routing for [Nørd](https://docs.nordjs.dev), built on the browser's [Navigation API](https://developer.mozilla.org/en-US/docs/Web/API/Navigation_API).

## Installation

```bash
npm install @grainular/router @grainular/nord @grainular/grains
# or
bun add @grainular/router @grainular/nord @grainular/grains
```

## Usage

```ts
import { html, mount } from '@grainular/nord';
import { $outlet, createRouter } from '@grainular/router';

const router = createRouter('/', [
    { path: '/', component: () => html`<h1>Home</h1>` },
    { path: '/about', component: () => html`<h1>About</h1>` },
]);

const App = () => html`
    <nav><a href="/">Home</a> <a href="/about">About</a></nav>
    <main>${$outlet({ for: router })}</main>
`;

mount(App, { to: document.querySelector('#app')! });
```

Add `<div id="app"></div>` to your page. The links change the current route, and `$outlet` renders the matching component. To navigate from code, import `navigate` and call `navigate('/about')`.

## Routing options

- Read route parameters, query values, and the current match through the router’s `params`, `query`, and `state` grains.
- Add navigation hooks (`pre`, `post`, `load`) to a route’s `use` array.
- Set `transition` to use a view transition such as `fade`, `slide`, `scale`, or `crossFade`.
- Use the `active` directive to toggle a class on links that match the current path.

## Contributing

Bug reports, documentation fixes, and pull requests are welcome. See the [contributing guide](../../../contributing.md) for setup and testing instructions.

## License

[MIT](../../../license.md)

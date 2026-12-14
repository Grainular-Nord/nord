import type { Fragment } from '../internals/fragment';
import { createDirective } from './create-directive';

/**
 * A directive that runs a callback when the target element is mounted into the DOM.
 * The callback returns a function that runs when the observer detects removal.
 *
 * ```ts
 * const logMount = mounted((node) => {
 *     console.log('mounted', node);
 *     return () => console.log('unmounted', node);
 * });
 *
 * html`<div ${logMount}>Hello</div>`;
 * ```
 */

/**
 * Creates a directive that runs a callback when the target element is mounted.
 *
 * @param {(element: Element) => () => void} run - A function called
 * with the connected element. Return a cleanup function, or `() => {}`
 * if the callback has nothing to release.
 *
 * @returns {Fragment} A directive fragment attachable to elements in a template.
 *
 * @example
 * ```ts
 * const observe = mounted((node) => {
 *     const observer = new ResizeObserver(() => console.log(node.clientWidth));
 *     observer.observe(node);
 *     return () => observer.disconnect();
 * });
 * html`<div ${observe}>Hello</div>`;
 * ```
 */
export const mounted = <T extends Element>(run: (element: T) => () => void): Fragment => {
    return createDirective<T>((node, lifecycle) => {
        lifecycle.trackNodeForMount(node, () => run(node));
    });
};

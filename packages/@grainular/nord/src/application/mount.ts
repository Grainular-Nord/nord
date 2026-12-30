import type { PureComponent } from '../component/component-types';
import { disconnectNodes } from '../internals/disconnect-nodes';
import { createLifecycleObserver } from './lifecycle-observer';

type MountOptions = {
    to: DocumentFragment | Element | null | undefined;
};

/**
 * Mounts a `PureComponent` into a target DOM element.
 *
 * It ensures the application bootstraps correctly by enforcing that the
 * mount target is a valid `Element` or `DocumentFragment`.
 *
 * Mounting replaces the target’s children synchronously. The lifecycle
 * observer runs mounted callbacks after the nodes connect. Call the
 * returned disposer to remove this application's nodes and run cleanup.
 *
 * @param {PureComponent} component - The component to mount.
 * @param {MountOptions} options - Mount options. `to` specifies the target
 * root element to mount the component into.
 *
 * @throws {ReferenceError} If the target element is null, undefined, or not
 * a valid `Element` or `DocumentFragment`.
 *
 * @returns {() => void} A function that unmounts this application and
 * disconnects its lifecycle observer.
 *
 * @example
 * ```ts
 * import { mount } from "@grainular/nord";
 * import App from "./app.ts";
 *
 * mount(App, { to: document.querySelector("#app") });
 * ```
 */

export const mount = (component: PureComponent, { to: target }: MountOptions) => {
    // We really want to make sure that the target element is defined,
    // As otherwise the whole application start will fail. We also accept
    // a document fragment here, as integration compromise for custom elements
    if (!target || !(target instanceof DocumentFragment || target instanceof Element))
        throw new ReferenceError('Target element is undefined or not an Element');

    // Create a new fragment and build the application
    // dom inside it. This allows to swap the dom without
    // creating layout trashing with concurrent hydration
    const anchor = new Comment();
    const fragment = document.createDocumentFragment();
    fragment.appendChild(anchor);

    // Start the lifecycle and hydrate
    // the component.
    const lifecycle = createLifecycleObserver();
    const dispose = lifecycle.connect(target);
    component().hydrate(anchor, { lifecycle });

    // Inserting the fragment empties it. Keep only this mount's roots so
    // disposing an old application cannot clear a newer one in the same target.
    let roots: ChildNode[] | null = Array.from(fragment.childNodes);
    target.replaceChildren(fragment);

    return () => {
        if (!roots) return;
        const nodes = roots;
        roots = null;
        disconnectNodes(nodes);
        dispose();
    };
};

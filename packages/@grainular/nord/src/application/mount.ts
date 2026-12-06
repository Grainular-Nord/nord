import type { PureComponent } from '../component/component-types';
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
 * NOTE: The method is asynchronous, so that any sync work performed
 * after mount has an accurate application snapshot. Top level async await
 * is baseline by now, so this shouldn't be much of an issue. If you want to listen
 * to the dispose, await mount.
 *
 * @param {PureComponent} component - The component to mount.
 * @param {MountOptions} options - Mount options. `to` specifies the target
 * root element to mount the component into.
 *
 * @throws {ReferenceError} If the target element is null, undefined, or not
 * a valid `Element` or `DocumentFragment`.
 *
 * @returns {Promise<() => void>} A Promise containing a cleanup function that disconnects the lifecycle
 * observer created during mount.
 *
 * @example
 * ```ts
 * import { mount } from "@grainular/nord";
 * import App from "./app.ts";
 *
 * mount(App, { to: document.querySelector("#app") });
 * ```
 */

export const mount = async (component: PureComponent, { to: target }: MountOptions) => {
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

    // Update the nodes and render the application
    // to the actual dom. This will remove all
    // existing nodes, meaning if there was a ssr
    // render beforehand, it's now gone
    target.replaceChildren(fragment);

    // The observers micro task will run now, meaning
    // any further sync operation AFTER calling mount
    // has an up to date snapshot.
    await Promise.resolve();

    // Return a cleanup fn.
    return () => dispose();
};

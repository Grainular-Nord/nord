import type { Subscribable } from '../application/subscribable';
import { createNodeRange, type NodeRange } from '../internals/create-node-range';
import { disconnectNodes } from '../internals/disconnect-nodes';
import type { Fragment } from '../internals/fragment';
import { hydrateFragment } from '../internals/hydrate-fragment';
import { isSubscribableValue } from '../internals/is-subscribable-value';
import { longestIncreasingSubsequence } from '../internals/longest-increasing-subsequence';
import { type Settable, settable } from '../internals/settable';
import { createStruct } from './create-struct';

/**
 * `$each` is a struct for rendering a list of items into the DOM. It accepts
 * a getter or subscribable that returns an array. A subscribable triggers
 * keyed reconciliation whenever it emits a new array.
 *
 * ```ts
 * const items = grain([{ id: 1, name: 'Alice' }, { id: 2, name: 'Bob' }]);
 *
 * html`${$each(items)
 *     .$as(item => html`<p>${item.name}</p>`)
 * }`;
 * ```
 *
 * Use `$withKey` to provide a key function for stable identity across updates.
 * Without it, `$as` is used directly and items are keyed by value identity.
 *
 * If the source is a `Subscribable`, the list is kept in sync automatically.
 * Reconciliation uses a longest-increasing-subsequence algorithm to minimise
 * DOM moves when the list changes.
 */

type KeyFn<T> = (entry: T) => unknown;
type RenderFn<T> = (entry: T, idx: Subscribable<number>, arr: readonly T[]) => Fragment;
type EmptyRenderFn = () => Fragment;

type Row = { range: NodeRange; index: Settable<number> };

type EachFragment = Fragment & {
    /** Renders a fallback whenever the source array is empty. */
    $empty: (render: EmptyRenderFn) => Fragment;
};

type EachStruct<T> = {
    /**
     * Renders each item using the item itself as its key. Prefer stable object
     * references and update editable fields through grains on each object.
     * Each reference or primitive value must be unique within the list.
     */
    $as: (render: RenderFn<T>) => EachFragment;

    /**
     * Provides a key function for stable item identity across reconciliation.
     * Keys must be unique within the list and stable across updates.
     * A reused key retains the original row and its bindings.
     *
     * @param {KeyFn<T>} keyFn - A function that returns a unique key for each item.
     */
    $withKey: (keyFn: KeyFn<T>) => {
        /**
         * Renders each item using the provided template function, keyed by
         * the value returned by the key function.
         */
        $as: (render: RenderFn<T>) => EachFragment;
    };
};

/**
 * Creates a struct that renders and reconciles a list of items.
 *
 * @template T - The type of each item in the list.
 *
 * @param {(() => readonly T[]) | Subscribable<readonly T[]>} source - A getter function or
 * subscribable that returns the current list of items.
 *
 * @returns {EachStruct<T>} An object with `$as` and `$withKey` methods for
 * specifying how items are keyed and rendered. The result of `$as` may be
 * chained with `$empty` to render a fallback for an empty source.
 *
 * @example
 * ```ts
 * const ada = { name: grain('Ada') };
 * const users = grain([ada, { name: grain('Lin') }]);
 *
 * html`<ul>${$each(users)
 *     .$as((user) => html`<li>${user.name}</li>`)
 *     .$empty(() => html`<li>No users yet.</li>`)
 * }</ul>`;
 *
 * ada.name.set('Ada Lovelace');
 * ```
 */
export const $each = <T>(source: (() => readonly T[]) | Subscribable<readonly T[]>): EachStruct<T> => {
    const createEach = (keyFn: KeyFn<T>, render: RenderFn<T>): EachFragment => {
        let renderEmpty: EmptyRenderFn | undefined;

        const struct = createStruct(
            (anchor, lifecycle) => {
                let rows = new Map<unknown, Row>();
                let emptyNodes: Node[] = [];

                const createRow = (item: T, position: number, items: readonly T[]): Row => {
                    const index = settable(position);
                    return { index, range: createNodeRange(hydrateFragment(render(item, index, items), lifecycle)) };
                };

                // Reuse the row of every known key, and create the missing ones
                const collectRows = (items: readonly T[]) => {
                    const next = new Map<unknown, Row>();
                    for (const item of items) {
                        const key = keyFn(item);
                        if (next.has(key)) continue;
                        next.set(key, rows.get(key) ?? createRow(item, next.size, items));
                    }
                    return next;
                };

                const removeMissing = (next: Map<unknown, Row>) => {
                    for (const [key, { range }] of rows) {
                        if (!next.has(key)) disconnectNodes(range.nodes());
                    }
                };

                // Rows that already follow each other in the right order stay in
                // place, so they keep their focus, scroll position and iframes.
                // We place the others back to front, as each row then has a
                // settled neighbour to go in front of.
                const placeRows = (next: Map<unknown, Row>) => {
                    const ordered = [...next.values()];
                    const settled = longestIncreasingSubsequence(
                        Array.from(next, ([key, { index }]) => (rows.has(key) ? index() : -1)),
                    );

                    let cursor: Comment = anchor;
                    for (let position = ordered.length - 1; position >= 0; position--) {
                        const { range, index } = ordered[position];
                        if (!settled.has(position)) cursor.before(...range.nodes());

                        index.set(position);
                        cursor = range.start;
                    }
                };

                const toggleEmpty = (isEmpty: boolean) => {
                    if (isEmpty && emptyNodes.length > 0) return;

                    disconnectNodes(emptyNodes);
                    emptyNodes = isEmpty && renderEmpty ? hydrateFragment(renderEmpty(), lifecycle) : [];
                    anchor.before(...emptyNodes);
                };

                const reconcile = (items: readonly T[]) => {
                    const next = collectRows(items);

                    removeMissing(next);
                    toggleEmpty(next.size === 0);
                    placeRows(next);

                    rows = next;
                };

                reconcile(source());
                const unsubscribe = isSubscribableValue(source) ? source.subscribe(reconcile) : undefined;

                return () => {
                    unsubscribe?.();
                    removeMissing(new Map());
                    disconnectNodes(emptyNodes);
                };
            },
            () => {
                const items = source();
                if (items.length === 0) return renderEmpty?.().render() ?? '';
                return items.map((item, idx) => render(item, settable(idx), items).render()).join('');
            },
        );

        return Object.assign(struct, {
            $empty: (render: EmptyRenderFn) => {
                renderEmpty = render;
                return struct;
            },
        });
    };

    return {
        $as: (render) => createEach((item) => item, render),
        $withKey: (keyFn) => ({ $as: (render) => createEach(keyFn, render) }),
    };
};

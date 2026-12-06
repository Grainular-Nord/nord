import type { Subscribable } from '../application/subscribable';
import { escapeHtml } from './escape-html';
import type { Fragment } from './fragment';
import { createIdentifier } from './identifier';

// Creates a reactive fragment, that also updates the hydrated
// node on update of the subscribable
export const createReactiveFragment = (fragmentValue: Subscribable): Fragment => {
    const fragmentId = createIdentifier();
    return {
        fragmentId: fragmentId,
        resolve: () => `<!--${fragmentId.get()}-->`,
        render: () => escapeHtml(fragmentValue()),
        hydrate: (node: Node, { binding, lifecycle }) => {
            if (node instanceof Comment) {
                const text = new Text(String(fragmentValue() ?? ''));
                node.replaceWith(text);

                lifecycle.trackNode(text, () =>
                    fragmentValue.subscribe((value) => {
                        text.textContent = String(value ?? '');
                    }),
                );
            }

            if (node instanceof Element) {
                binding?.(fragmentValue());

                lifecycle.trackNode(node, () =>
                    fragmentValue.subscribe((value) => {
                        binding?.(value);
                    }),
                );
            }
        },
    };
};

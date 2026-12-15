import { html } from '..';
import { createComponentFragment } from '../component/create-component-fragment';
import { createPrimitiveFragment } from '../internals/create-primitive-fragment';
import { createReactiveFragment } from '../internals/create-reactive-fragment';
import type { Fragment } from '../internals/fragment';
import { createIdentifier } from '../internals/identifier';
import { isPrimitiveValue } from '../internals/is-primitive-value';
import { isSubscribableValue } from '../internals/is-subscribable-value';
import { $each } from '../structs/each.struct';
import type { Subscribable } from './subscribable';

const parseTemplateFragment = (
    fragment: string | number | boolean | bigint | null | undefined | Subscribable | Fragment | Fragment[],
) => {
    switch (true) {
        // For static fragment lists, we can interop them internally
        // into a single fragment, allowing patterns like
        // `<div>${list.map((value) => Fragment(value))}</div>`
        // It's basically a shortcut utilizing a recursive template struct
        case Array.isArray(fragment):
            return $each(() => fragment).$as((fragment) => html`${fragment}`);
        case isSubscribableValue(fragment):
            return createReactiveFragment(fragment);
        case isPrimitiveValue(fragment) || fragment == null:
            return createPrimitiveFragment(fragment);
        default:
            return fragment;
    }
};

const createEmptyFragment = (): Fragment => {
    const fragmentId = createIdentifier();
    return {
        fragmentId,
        resolve: () => '',
        render: () => '',
        hydrate: () => {},
    };
};

type TemplateScanState = {
    mode: 'text' | 'tag' | 'comment';
    quote: '"' | "'" | null;
};

// Walks the static template strings and marks each interpolation that sits
// in attribute position (inside a tag and outside a quoted value). Primitive
// and reactive fragments resolve to comment markers, which cannot be placed
// there without corrupting the tag.
const scanAttributePositions = (stringFragments: TemplateStringsArray): boolean[] => {
    const positions: boolean[] = [];
    const state: TemplateScanState = { mode: 'text', quote: null };

    for (let idx = 0; idx < stringFragments.length; idx++) {
        const str = stringFragments[idx];

        for (let i = 0; i < str.length; i++) {
            const char = str[i];

            if (state.mode === 'comment') {
                if (char === '>' && str[i - 1] === '-' && str[i - 2] === '-') {
                    state.mode = 'text';
                }
                continue;
            }

            if (state.mode === 'text') {
                if (char === '<') {
                    if (str.startsWith('<!--', i)) {
                        state.mode = 'comment';
                        i += 3;
                    } else if (/[a-zA-Z!/]/.test(str[i + 1] ?? '')) {
                        state.mode = 'tag';
                        state.quote = null;
                    }
                }
                continue;
            }

            if (state.quote) {
                if (char === state.quote) state.quote = null;
            } else if (char === '"' || char === "'") {
                state.quote = char;
            } else if (char === '>') {
                state.mode = 'text';
            }
        }

        if (idx < stringFragments.length - 1) {
            positions.push(state.mode === 'tag' && state.quote === null);
        }
    }

    return positions;
};

const attributePositionCache = new WeakMap<TemplateStringsArray, boolean[]>();

const getAttributePositions = (stringFragments: TemplateStringsArray) => {
    const cached = attributePositionCache.get(stringFragments);
    if (cached) return cached;

    const positions = scanAttributePositions(stringFragments);
    attributePositionCache.set(stringFragments, positions);
    return positions;
};

/**
 * Parses a provided html string representation into a `ComponentFragment`,
 * which is a basic hydratable fragment to use in templates or applications
 *
 * @param stringFragments
 * @param valueFragments
 */
export const templateParser = (
    stringFragments: TemplateStringsArray,
    ...valueFragments: (string | number | boolean | bigint | null | undefined | Subscribable | Fragment | Fragment[])[]
) => {
    const fragments: Fragment[] = [];
    const attributePositions = getAttributePositions(stringFragments);

    const template = stringFragments.flatMap((strFragment, idx) => {
        return [
            strFragment,
            ((): string => {
                const value = valueFragments[idx];

                // A nullish value in attribute position renders nothing. Resolving
                // it to a comment marker would leak that marker into the tag and
                // break the element on the client. Keep the fragment slot so the
                // ids of later fragments stay aligned.
                if (value == null && attributePositions[idx]) {
                    fragments.push(createEmptyFragment());
                    return '';
                }

                const fragment = parseTemplateFragment(value);
                if ('fragmentId' in fragment) {
                    fragment.fragmentId.create(String(idx));
                }
                fragments.push(fragment);
                return fragment.resolve();
            })(),
        ];
    });

    return createComponentFragment(template.flat(), fragments);
};

import { attr } from '@grainular/nord';
import type { Binding } from './binding.types';

export type VariantProps<T> = { [K in keyof T]?: Binding<T[K] extends boolean ? boolean : T[K]> };

// Only declared variants become attributes, even when passed a component's full props.
export const variantAttributes = <T extends Record<string, string | boolean>>(rune: string, defaults: T) => {
    const keys = Object.keys(defaults);
    return (props: VariantProps<T> = {}) => {
        const attributes: Record<string, unknown> = { 'data-rune': rune };
        for (const key of keys) attributes['data-' + key] = props[key] ?? defaults[key];
        return attributes;
    };
};

export const variants = <T extends Record<string, string | boolean>>(rune: string, defaults: T) => {
    const attributes = variantAttributes(rune, defaults);
    return (props: VariantProps<T> = {}) => attr(attributes(props));
};

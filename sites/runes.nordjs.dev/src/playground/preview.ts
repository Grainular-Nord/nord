import { html, type ComponentFragment } from '@grainular/nord';
import * as Runes from '@grainular/runes';
import type { ChildExample, Fields, Values } from './examples';

export type PlaygroundConfig = {
    fields: Fields;
    children?: ChildExample[];
    props?: Values;
    groups?: Record<string, string[]>;
    gallery?: Values;
    icon?: string;
};

export function galleryRows({ fields }: PlaygroundConfig) {
    if (!fields.variant?.options) return;
    return ['style', 'underline', 'size'].find((key) => fields[key]?.options);
}

function validField(field: Fields[string], fields: Fields) {
    if (!field?.label) return false;
    if ('min' in field) {
        const { min, initial, max } = field;
        return [min, initial, max].every(Number.isInteger) && min <= initial && initial <= max;
    }
    if (typeof field.initial === 'boolean')
        return !('omit' in field) || (typeof field.omit === 'string' && Object.hasOwn(fields, field.omit));
    if (typeof field.initial !== 'string') return false;
    const { options } = field;
    return (
        options === undefined ||
        (Array.isArray(options) && options.every((item) => typeof item === 'string') && options.includes(field.initial))
    );
}

function resolveComponent(name: string) {
    const component = Runes[name as keyof typeof Runes] as (props: Record<string, unknown>) => ComponentFragment;
    if (!Object.hasOwn(Runes, name) || !/^[A-Z]/.test(name) || typeof component !== 'function')
        throw new Error('Missing Runes component export: ' + name);

    return component;
}

export function previewFor(name: string, { fields, gallery, props, groups, icon, children }: PlaygroundConfig) {
    const component = resolveComponent(name);
    const childExamples = children?.map(({ component, props }) => ({ render: resolveComponent(component), props }));

    if (!fields || typeof fields !== 'object' || Array.isArray(fields))
        throw new Error(name + ' requires playground.fields');
    for (const [key, field] of Object.entries(fields)) {
        if (!validField(field, fields)) throw new Error(name + ': invalid playground field ' + key);
    }

    function example(values: Values, id?: string) {
        const args: Record<string, unknown> = { ...props, ...values };
        if (id && props?.id) args.id = id;
        for (const [key, field] of Object.entries(fields)) {
            if ('omit' in field && field.omit) {
                delete args[key];
                if (values[key]) delete args[field.omit];
            } else if ('checked' in field) {
                if (values[key]) args[key] = field.checked;
                else delete args[key];
            }
        }
        if (icon && values.shape === 'icon') {
            args.label = String(values.children).trim() || fields.children?.initial;
            args.children = icon;
        }
        for (const [group, keys] of Object.entries(groups ?? {})) {
            args[group] = Object.fromEntries(keys.map((key) => [key, args[key]]));
            for (const key of keys) delete args[key];
        }
        return {
            props: args,
            render: () =>
                component(
                    childExamples?.length
                        ? { ...args, children: html`${childExamples.map(({ render, props }) => render(props))}` }
                        : args,
                ),
        };
    }
    return { fields, gallery, example };
}

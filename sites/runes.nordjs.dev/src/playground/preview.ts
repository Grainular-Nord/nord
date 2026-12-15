import type { ComponentFragment } from '@grainular/nord';
import * as Runes from '@grainular/runes';
import type { Fields, Values } from './examples';

export type PlaygroundConfig = {
    fields: Fields;
    props?: Values;
    groups?: Record<string, string[]>;
    gallery?: Values;
    icon?: string;
};

export function galleryRows({ fields }: PlaygroundConfig) {
    if (!fields.variant?.options) return;
    return ['style', 'underline', 'size'].find((key) => fields[key]?.options);
}

export function previewFor(name: string, { fields, gallery, props, groups, icon }: PlaygroundConfig) {
    const component = Runes[name as keyof typeof Runes] as (props: Record<string, unknown>) => ComponentFragment;
    if (!Object.hasOwn(Runes, name) || !/^[A-Z]/.test(name) || typeof component !== 'function')
        throw new Error('Missing Runes component export: ' + name);

    if (!fields || typeof fields !== 'object' || Array.isArray(fields))
        throw new Error(name + ' requires playground.fields');
    for (const [key, field] of Object.entries(fields)) {
        if (
            !field?.label ||
            !['string', 'boolean'].includes(typeof field.initial) ||
            (field.options !== undefined &&
                (!Array.isArray(field.options) ||
                    !field.options.every((value) => typeof value === 'string') ||
                    !field.options.includes(field.initial)))
        )
            throw new Error(name + ': invalid playground field ' + key);
    }

    function example(values: Values, id?: string) {
        const args: Record<string, unknown> = { ...props, ...values };
        if (id && props?.id) args.id = id;
        for (const [key, field] of Object.entries(fields)) {
            if ('checked' in field) {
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
        return { props: args, render: () => component(args) };
    }
    return { fields, gallery, example };
}

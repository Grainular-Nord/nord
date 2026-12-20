import type { ComponentFragment } from '@grainular/nord';
import * as Runes from '@grainular/runes';
import type { ChildExample, Fields, Values } from './examples';

export type PlaygroundConfig = {
    fields: Fields;
    children?: ChildExample[];
    slots?: Record<string, ChildExample>;
    props?: Record<string, unknown>;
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

export function previewFor(name: string, { fields, gallery, props, groups, icon, children, slots }: PlaygroundConfig) {
    const component = resolveComponent(name);
    const parts = Object.entries(slots ?? {}).map(([key, child]) => ({
        key,
        child,
        render: resolveComponent(child.component),
    }));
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
        const namedSlots: Record<string, ChildExample> = {};
        for (const { key, child } of parts) {
            if (Object.hasOwn(values, key)) {
                delete args[key];
                const content = values[key];
                if (typeof content !== 'string') throw new Error(name + ': expected text for slot ' + key);
                if (!content) continue;
                namedSlots[key] = { ...child, props: { ...child.props, children: content } };
            } else {
                namedSlots[key] = child;
            }
        }
        return {
            props: args,
            slots: namedSlots,
            render: () => {
                const rendered = { ...args };
                for (const part of parts) {
                    const slot = namedSlots[part.key];
                    if (slot) rendered[part.key] = part.render(slot.props);
                }
                if (childExamples?.length) rendered.children = childExamples.map(({ render, props }) => render(props));
                return component(rendered);
            },
        };
    }
    return { fields, gallery, example };
}

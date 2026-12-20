import type { ComponentFragment } from '@grainular/nord';
import * as Runes from '@grainular/runes';
import type { ChildExample, Fields, Values } from './examples';

type ChildConfig = {
    component: string;
    props?: Values;
    bind?: Record<string, string>;
    optional?: boolean;
    children?: ChildConfig[];
};

export type PlaygroundConfig = {
    fields: Fields;
    children?: ChildConfig[];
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

function renderChild({ component, props, children }: ChildExample): ComponentFragment {
    return resolveComponent(component)(children ? { ...props, children: children.map(renderChild) } : props);
}

export function previewFor(name: string, { fields, gallery, props, groups, icon, children }: PlaygroundConfig) {
    const component = resolveComponent(name);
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
        function bindChild(child: ChildConfig): ChildExample[] {
            const props = { ...child.props };
            for (const [prop, field] of Object.entries(child.bind ?? {})) {
                const value = values[field];
                if (!Object.hasOwn(fields, field) || value === undefined)
                    throw new Error(name + ': unknown playground field ' + field);
                delete args[field];
                props[prop] = value;
            }
            const nested = child.children?.flatMap(bindChild);
            if (child.optional && Object.values(props).some((value) => typeof value === 'string' && !value.trim()))
                return [];
            if (nested?.length === 0) return [];
            return [{ component: child.component, props, children: nested }];
        }
        const parts = children?.flatMap(bindChild);
        return {
            props: args,
            children: parts,
            render: () => component(parts ? { ...args, children: parts.map(renderChild) } : args),
        };
    }
    return { fields, gallery, example };
}

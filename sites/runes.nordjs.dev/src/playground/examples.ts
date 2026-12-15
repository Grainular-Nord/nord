import type { ComponentFragment } from '@grainular/nord';
import { Button, Badge, Link, Spinner, Popover, type ButtonOptions } from '@grainular/runes';

type Field =
    | { label: string; initial: string; options?: readonly string[] }
    | { label: string; initial: boolean; options?: never };
type Fields = Record<string, Field>;
export type Values = Record<string, string | boolean>;
type Value<F extends Field> = F extends { options: readonly (infer T)[] }
    ? T
    : F['initial'] extends boolean
      ? boolean
      : string;
type Props = Record<string, string | boolean | ComponentFragment | ButtonOptions>;

function definePreview<const F extends Fields, P extends object>(
    category: 'Primitives' | 'Interactables',
    fields: F,
    props: (values: { [K in keyof F]: Value<F[K]> }, id: string) => P,
    component: (props: P) => ComponentFragment,
) {
    return {
        category,
        fields: fields as Fields,
        example(values: Values, id = 'revision-help') {
            const args = props(values as { [K in keyof F]: Value<F[K]> }, id);
            return { props: args as Props, render: () => component(args) };
        },
    };
}

const appearance = {
    variant: { label: 'Variant', initial: 'primary', options: ['primary', 'neutral', 'danger', 'success', 'warning'] },
    style: { label: 'Style', initial: 'solid', options: ['solid', 'outline', 'ghost'] },
    size: { label: 'Size', initial: 'md', options: ['sm', 'md', 'lg'] },
} as const;
const disabled = { label: 'Disabled', initial: false } as const;

const badgeFields = {
    children: { label: 'Label', initial: 'Draft' },
    variant: { ...appearance.variant, initial: 'neutral' },
    style: { label: 'Style', initial: 'soft', options: ['soft', 'solid', 'outline'] },
    size: appearance.size,
    shape: { label: 'Shape', initial: 'default', options: ['default', 'pill'] },
} as const;

export const previews = {
    Button: definePreview(
        'Primitives',
        {
            children: { label: 'Label', initial: 'Save changes' },
            shape: { label: 'Shape', initial: 'default', options: ['default', 'icon'] },
            ...appearance,
            disabled,
        },
        ({ shape, children, ...options }) =>
            shape === 'icon'
                ? { ...options, shape, label: children.trim() || 'Save changes', children: '✓' }
                : { ...options, children },
        Button,
    ),
    Link: definePreview(
        'Primitives',
        {
            children: { label: 'Label', initial: 'Getting started' },
            variant: appearance.variant,
            underline: { label: 'Underline', initial: 'always', options: ['always', 'hover'] },
            current: { label: 'Current page', initial: false },
        },
        ({ current, ...values }) => ({
            ...values,
            href: '#getting-started',
            ...(current ? { current: 'page' as const } : {}),
        }),
        Link,
    ),
    Spinner: definePreview(
        'Primitives',
        {
            label: { label: 'Label', initial: 'Saving changes' },
            variant: appearance.variant,
            size: appearance.size,
        },
        (values) => values,
        Spinner,
    ),
    Badge: definePreview('Primitives', badgeFields, (values) => values, Badge),
    Popover: definePreview(
        'Interactables',
        {
            trigger: { label: 'Trigger', initial: 'About revisions' },
            children: { label: 'Content', initial: 'Saving creates a new revision.' },
            ...appearance,
        },
        ({ trigger, children, ...appearance }, id) => ({ id, trigger, children, appearance }),
        Popover,
    ),
};

export type Name = keyof typeof previews;
export const environment = {
    theme: { label: 'Theme', initial: 'runes', options: ['runes', 'aurora', 'headless'] },
    mode: { label: 'Appearance', initial: 'system', options: ['system', 'light', 'dark'] },
} as const;

export function readValues(fields: Fields, query = new URLSearchParams()): Values {
    return Object.fromEntries(
        Object.entries(fields).map(([key, field]) => {
            const raw = query.get(key);
            if (raw === null) return [key, field.initial];
            if (typeof field.initial === 'boolean') return [key, raw === 'true'];
            if ('options' in field && field.options && !field.options.includes(raw)) return [key, field.initial];
            return [key, raw.slice(0, 120)];
        }),
    );
}

// Both syntaxes serialize the same props passed to the live component.
// Only trusted, static icon fragments become markup. Use interpolation for anything that could alter a template or its markup.
export function source(name: Name, props: Props, tags: boolean, theme: string) {
    const imports = [`import { ${name} } from '@grainular/runes';`];
    if (tags) imports.unshift("import { html } from '@grainular/nord';");
    if (theme !== 'headless') imports.push(`import '@grainular/runes/themes/${theme}.css';`);
    const args = Object.entries(props).map(([key, value]) => {
        const expression =
            typeof value === 'object' && 'render' in value ? 'html`' + value.render() + '`' : JSON.stringify(value);
        return [key, expression] as const;
    });
    let body: string;
    if (tags) {
        const plain = (value: unknown): value is string =>
            typeof value === 'string' && /^[a-zA-Z0-9 .,!?:_-]+$/.test(value) && value.trim() === value;
        const attributes = args
            .filter(([key]) => key !== 'children')
            .map(([key, expression]) => {
                return key + '=' + (plain(props[key]) ? expression : '${' + expression + '}');
            });
        const opening = '<' + name + '\n        ' + attributes.join('\n        ');
        const children = plain(props.children) ? props.children : '${' + JSON.stringify(props.children) + '}';
        const end = props.children === undefined ? '\n    />' : '\n    >' + children + '</' + name + '>';
        body = 'html`\n    ' + opening + end + '\n`';
    } else {
        body = name + '({\n' + args.map(([key, value]) => '    ' + key + ': ' + value + ',').join('\n') + '\n})';
    }
    return imports.join('\n') + '\n\nexport const Example = () => ' + body + ';';
}

type Field =
    | { label: string; initial: string; options?: readonly string[] }
    | { label: string; initial: boolean; checked?: string; omit?: string; options?: never }
    | { label: string; initial: number; min: number; max: number; options?: never };
export type Fields = Record<string, Field>;
export type Values = Record<string, string | boolean | number>;
type Props = Record<string, unknown>;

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
            if ('min' in field) {
                const number = Number(raw);
                return [
                    key,
                    raw.trim() && Number.isInteger(number) && number >= field.min && number <= field.max
                        ? number
                        : field.initial,
                ];
            }
            if ('options' in field && field.options && !field.options.includes(raw)) return [key, field.initial];
            return [key, raw.slice(0, 120)];
        }),
    );
}

// Both syntaxes serialize the same props passed to the live component.
export function source(name: string, props: Props, tags: boolean, theme: string) {
    const imports = [`import { ${name} } from '@grainular/runes';`];
    if (tags) imports.unshift("import { html } from '@grainular/nord';");
    if (theme !== 'headless') imports.push(`import '@grainular/runes/themes/${theme}.css';`);
    const args = Object.entries(props).map(([key, value]) => [key, JSON.stringify(value)] as const);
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

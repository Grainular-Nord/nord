type Field =
    | { label: string; initial: string; options?: readonly string[] }
    | { label: string; initial: boolean; checked?: string; omit?: string; options?: never }
    | { label: string; initial: number; min: number; max: number; options?: never };
export type Fields = Record<string, Field>;
export type Values = Record<string, string | boolean | number>;
export type ChildExample = { component: string; props: Values };
type Props = Record<string, unknown>;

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
const plain = (value: unknown): value is string =>
    typeof value === 'string' && /^[a-zA-Z0-9 .,!?:_-]+$/.test(value) && value.trim() === value;

function tag(name: string, props: Props, nested: ChildExample[] = [], depth = 1): string {
    const pad = '    '.repeat(depth);
    const attributes = Object.entries(props)
        .filter(([key]) => key !== 'children')
        .map(([key, value]) => key + '=' + (plain(value) ? JSON.stringify(value) : '${' + JSON.stringify(value) + '}'));
    const open = attributes.length ? `<${name}\n${pad}    ${attributes.join('\n' + pad + '    ')}\n${pad}` : `<${name}`;
    if (nested.length) {
        const parts = nested.map((child) => pad + '    ' + tag(child.component, child.props, [], depth + 1));
        return `${open}>\n${parts.join('\n')}\n${pad}</${name}>`;
    }
    if (props.children === undefined) return open + '/>';
    const children = plain(props.children) ? props.children : '${' + JSON.stringify(props.children) + '}';
    return `${open}>${children}</${name}>`;
}

export function source(name: string, props: Props, tags: boolean, theme: string, childExamples: ChildExample[] = []) {
    const components = new Set([name, ...childExamples.map(({ component }) => component)]);
    const imports = [`import { ${[...components].join(', ')} } from '@grainular/runes';`];
    if (tags) imports.unshift("import { html } from '@grainular/nord';");
    if (theme !== 'headless') imports.push(`import '@grainular/runes/themes/${theme}.css';`);
    let body: string;
    if (tags) {
        body = 'html`\n    ' + tag(name, props, childExamples) + '\n`';
    } else {
        const args = Object.entries(props)
            .filter(([key]) => key !== 'children' || !childExamples.length)
            .map(([key, value]) => [key, JSON.stringify(value)] as const);
        if (childExamples.length) {
            const calls = childExamples.map(
                ({ component, props }) => `        ${component}(${JSON.stringify(props)}),`,
            );
            args.push(['children', '[\n' + calls.join('\n') + '\n    ]']);
        }
        body = name + '({\n' + args.map(([key, value]) => '    ' + key + ': ' + value + ',').join('\n') + '\n})';
    }
    return imports.join('\n') + '\n\nexport const Example = () => ' + body + ';';
}

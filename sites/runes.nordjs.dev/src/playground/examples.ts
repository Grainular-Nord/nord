type Field =
    | { label: string; initial: string; options?: readonly string[] }
    | { label: string; initial: boolean; checked?: string; omit?: string; options?: never }
    | { label: string; initial: number; min: number; max: number; options?: never };
export type Fields = Record<string, Field>;
export type Values = Record<string, string | boolean | number>;
export type ChildExample = { component: string; props: Values };
type Slots = Record<string, ChildExample>;
const componentCall = (child: ChildExample) => child.component + '(' + JSON.stringify(child.props) + ')';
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

function tag(name: string, props: Props, nested: ChildExample[] = [], depth = 1, slots: Slots = {}): string {
    const pad = '    '.repeat(depth);
    const attributes = Object.entries(props)
        .filter(([key]) => key !== 'children')
        .map(([key, value]) => key + '=' + (plain(value) ? JSON.stringify(value) : '${' + JSON.stringify(value) + '}'));
    for (const [key, child] of Object.entries(slots)) {
        attributes.push(key + '=${' + componentCall(child) + '}');
    }
    const open = attributes.length ? `<${name}\n${pad}    ${attributes.join('\n' + pad + '    ')}\n${pad}` : `<${name}`;
    if (nested.length) {
        const parts = nested.map((child) => pad + '    ' + tag(child.component, child.props, [], depth + 1));
        return `${open}>\n${parts.join('\n')}\n${pad}</${name}>`;
    }
    if (props.children === undefined) return open + '/>';
    const children = plain(props.children) ? props.children : '${' + JSON.stringify(props.children) + '}';
    return `${open}>${children}</${name}>`;
}

export function source(
    name: string,
    props: Props,
    tags: boolean,
    theme: string,
    childExamples: ChildExample[] = [],
    slots: Slots = {},
) {
    const children = [...childExamples, ...Object.values(slots)];
    const components = new Set([name, ...children.map(({ component }) => component)]);
    const imports = [`import { ${[...components].join(', ')} } from '@grainular/runes';`];
    if (tags) imports.unshift("import { html } from '@grainular/nord';");
    if (theme !== 'headless') imports.push(`import '@grainular/runes/themes/${theme}.css';`);
    let body: string;
    if (tags) {
        body = 'html`\n    ' + tag(name, props, childExamples, 1, slots) + '\n`';
    } else {
        const args = Object.entries(props)
            .filter(([key]) => key !== 'children' || !childExamples.length)
            .map(([key, value]) => [key, JSON.stringify(value)] as const);
        for (const [key, child] of Object.entries(slots)) args.push([key, componentCall(child)]);
        if (childExamples.length) {
            const calls = childExamples.map((child) => `        ${componentCall(child)},`);
            args.push(['children', '[\n' + calls.join('\n') + '\n    ]']);
        }
        body = name + '({\n' + args.map(([key, value]) => '    ' + key + ': ' + value + ',').join('\n') + '\n})';
    }
    return imports.join('\n') + '\n\nexport const Example = () => ' + body + ';';
}

type Field =
    | { label: string; initial: string; options?: readonly string[] }
    | { label: string; initial: boolean; checked?: string; omit?: string; options?: never }
    | { label: string; initial: number; min: number; max: number; options?: never };
export type Fields = Record<string, Field>;
export type Values = Record<string, string | boolean | number>;
export type ChildExample = { component: string; props: Values; children?: ChildExample[] };
// A factory such as createTabs, whose parts replace the root component.
export type Factory = { name: string; values: string[] };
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
    typeof value === 'string' && /^[a-zA-Z0-9 .,!?:_=/-]+$/.test(value) && value.trim() === value;

const width = 80;

function tag(name: string, props: Props, nested: ChildExample[] = [], depth = 1): string {
    const pad = '    '.repeat(depth);
    const attributes = Object.entries(props)
        .filter(([key]) => key !== 'children')
        .map(([key, value]) => key + '=' + (plain(value) ? JSON.stringify(value) : '${' + JSON.stringify(value) + '}'));
    const empty = !nested.length && props.children === undefined;
    const end = empty ? ' />' : '>';
    const inline = ['<' + name, ...attributes].join(' ') + end;
    const open =
        pad.length + inline.length <= width || !attributes.length
            ? inline
            : `<${name}\n${pad}    ${attributes.join('\n' + pad + '    ')}\n${pad}${end.trimStart()}`;
    if (empty) return open;
    if (nested.length) {
        const parts = nested.map(
            (child) => pad + '    ' + tag(child.component, child.props, child.children, depth + 1),
        );
        return `${open}\n${parts.join('\n')}\n${pad}</${name}>`;
    }
    const children = plain(props.children) ? props.children : '${' + JSON.stringify(props.children) + '}';
    const leaf = `${open}${children}</${name}>`;
    if (pad.length + leaf.length <= width || open.includes('\n')) return leaf;
    return `${open}\n${pad}    ${children}\n${pad}</${name}>`;
}

function call(name: string, props: Props, children: ChildExample[] = [], depth = 0): string {
    const pad = '    '.repeat(depth);
    const args = Object.entries(props).map(([key, value]) => key + ': ' + JSON.stringify(value));
    if (children.length) {
        const calls = children.map(
            (child) => pad + '        ' + call(child.component, child.props, child.children, depth + 2),
        );
        args.push('children: [\n' + calls.join(',\n') + ',\n' + pad + '    ]');
    }
    if (!args.length) return name + '()';
    if (depth && !children.length) return name + '({ ' + args.join(', ') + ' })';
    return name + '({\n' + args.map((arg) => pad + '    ' + arg + ',').join('\n') + '\n' + pad + '})';
}

export function source(
    name: string,
    props: Props,
    tags: boolean,
    theme: string,
    children: ChildExample[] = [],
    factory?: Factory,
) {
    const components = new Set(factory ? [] : [name]);
    function collect(child: ChildExample) {
        components.add(child.component);
        child.children?.forEach(collect);
    }
    children.forEach(collect);
    const names = factory ? [factory.name] : [...components];
    const line = `import { ${names.join(', ')} } from '@grainular/runes';`;
    const imports = [
        line.length <= width ? line : `import {\n    ${names.join(',\n    ')},\n} from '@grainular/runes';`,
    ];
    if (tags || factory) imports.unshift("import { html } from '@grainular/nord';");
    if (theme !== 'headless') imports.push(`import '@grainular/runes/themes/${theme}.css';`);
    if (factory) {
        const parts = children.map((child) =>
            tags
                ? tag(child.component, child.props, child.children, 2)
                : '${' + call(child.component, child.props, child.children, 2) + '}',
        );
        const values = factory.values.map((value) => JSON.stringify(value)).join(', ');
        return `${imports.join('\n')}

export const Example = () => {
    const { ${[...components].join(', ')} } = ${factory.name}([${values}]);
    return html\`
        ${parts.join('\n        ')}
    \`;
};`;
    }
    const body = tags ? 'html`\n    ' + tag(name, props, children) + '\n`' : call(name, props, children);
    return imports.join('\n') + '\n\nexport const Example = () => ' + body + ';';
}

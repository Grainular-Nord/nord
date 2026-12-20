import { parseSync } from 'rolldown/utils';
import { decodeEntities, decodeTemplateText } from './decode-entities.ts';
import { createOutput, createSourceMap, type Output } from './output.ts';
import { type ComponentElement, type Hole, parseTemplate, type Value } from './parse-template.ts';
import { TransformError } from './transform-error.ts';

export type TransformOptions = {
    filename: string;
    /**
     * Emit code meant to be type checked instead of executed. It refers to closing tags
     * too, and invalid markup is collected in `errors` instead of being thrown.
     */
    typecheck?: boolean;
};

type Template = {
    start: number;
    end: number;
    tag: string;
    holes: Map<number, Hole>;
    /** The same holes in the order they appear in */
    ordered: Hole[];
};

const EMPTY_PROPS_HELPER = '__nordEmpty';
const CLOSING_HELPER = '__nordClose';
const PROPS_HELPER = '__nordProps';

/**
 * A tag passes its attributes as one object. Calling a component which takes a value instead
 * fails with errors about that value, so checked code replaces it by a type whose name says
 * what is wrong. Appears in the error message, keep it short enough not to be truncated.
 */
const PROPS_DECLARATION = `
type __NordValue = string | number | boolean | bigint | symbol | readonly unknown[] | ((...args: never[]) => unknown);
type __NordProps<C> = 0 extends 1 & C
    ? C
    : C extends (first: infer P, ...rest: never[]) => unknown
      ? 0 extends 1 & P
          ? C
          : [NonNullable<P>] extends [never]
            ? C
            : [NonNullable<P>] extends [__NordValue]
              ? { 'Tags pass a props object, take ({ name }) instead of a value': P }
              : C
      : C;
declare function ${PROPS_HELPER}<C>(component: C): __NordProps<C>;
`;

/**
 * A tag without attributes passes `{}`. Components without parameters do not take it, all others
 * are called directly, which checks for missing props however strict the project is.
 */
const EMPTY_DECLARATION = `
declare function ${EMPTY_PROPS_HELPER}<C>(
    component: C,
): 0 extends 1 & C ? C : C extends () => infer R ? (props: {}) => R : C;
`;

type AstNode = { type: string; start: number; end: number; [key: string]: any };

const findTemplates = (source: string, root: unknown) => {
    const templates: Template[] = [];

    const visit = (node: unknown) => {
        if (Array.isArray(node)) return node.forEach(visit);
        if (!node || typeof node !== 'object') return;

        const current = node as AstNode;
        if (current.type === 'TaggedTemplateExpression' && current.tag.name === 'html') {
            const holes = new Map<number, Hole>();
            // The text around an interpolation says where it is, `${` and `}` can also be part of a comment
            const { quasis, expressions } = current.quasi;
            for (const [index, expression] of (expressions as AstNode[]).entries()) {
                const start = quasis[index].end - 2;
                const end = quasis[index + 1].start + 1;
                const sequence = expression.type === 'SequenceExpression';
                holes.set(start, { start, end, expressionStart: start + 2, expressionEnd: end - 1, sequence });
            }
            const { start, end } = current.quasi;
            templates.push({ start, end, tag: current.tag.name, holes, ordered: [...holes.values()] });
        }

        Object.values(current).forEach(visit);
    };

    visit(root);
    return templates.sort((a, b) => a.start - b.start);
};

/** Index of the first of the ordered ranges which starts at or after the offset */
const firstFrom = (ranges: { start: number }[], offset: number) => {
    let low = 0;
    let high = ranges.length;
    while (low < high) {
        const mid = (low + high) >> 1;
        if (ranges[mid].start < offset) low = mid + 1;
        else high = mid;
    }
    return low;
};

/**
 * Code which does not parse cannot be transformed. Its imports still have to count as used,
 * or organizing imports while typing would remove the ones only used as tags. The parser
 * knows them even then. The reference goes in front of the code, where an unterminated
 * string or comment cannot swallow it.
 */
const referenceImports = ({ staticImports }: ReturnType<typeof parseSync>['module']) => {
    const names = staticImports.flatMap(({ entries }) =>
        entries.filter((entry) => !entry.isType).map((entry) => entry.localName.value),
    );
    return names.length > 0 ? `void [${names.join(', ')}];\n` : '';
};

const createEmitter = (
    source: string,
    out: Output,
    templates: Template[],
    typecheck: boolean,
    errors?: TransformError[],
) => {
    let usesHelper = false;
    let usesClosingHelper = false;
    let usesPropsHelper = false;

    /** Copies a range of code, transforming any template found inside of it */
    const emitCode = (start: number, end: number) => {
        let cursor = start;
        for (let i = firstFrom(templates, start); i < templates.length && templates[i].start < end; i++) {
            const template = templates[i];
            // Templates nested inside of an already emitted one start before the cursor
            if (template.start < cursor || template.end > end) continue;

            const contentStart = template.start + 1;
            const contentEnd = template.end - 1;
            const elements = parseTemplate(source, contentStart, contentEnd, template.holes, errors);

            out.copy(cursor, contentStart);
            emitContent(contentStart, contentEnd, elements, template);
            cursor = contentEnd;
        }
        out.copy(cursor, end);
    };

    /** Emits template content, replacing component elements with calls */
    const emitContent = (start: number, end: number, elements: ComponentElement[], template: Template) => {
        let cursor = start;
        for (const element of elements) {
            emitText(cursor, element.start, template);
            out.add('${', element.start);
            emitElement(element, template);
            out.add('}', element.end - 1);
            cursor = element.end;
        }
        emitText(cursor, end, template);
    };

    /**
     * The compiled call mentions a component once. Checked code refers to it a second
     * time for the closing tag, so that renaming and navigation work there as well.
     */
    const emitElement = (element: ComponentElement, template: Template) => {
        const { closing } = element;
        if (!typecheck || !closing) return emitCall(element, template);
        usesClosingHelper = true;
        out.add(`${CLOSING_HELPER}(`, element.start);
        emitCall(element, template);
        out.add(', ', closing.start);
        out.copy(closing.start, closing.end);
        out.add(')', closing.end);
    };

    const emitText = (start: number, end: number, template: Template) => {
        let cursor = start;
        const { ordered } = template;
        for (let i = firstFrom(ordered, start); i < ordered.length && ordered[i].start < end; i++) {
            const hole = ordered[i];
            if (hole.start < cursor || hole.end > end) continue;
            out.copy(cursor, hole.start);
            emitHole(hole, true);
            cursor = hole.end;
        }
        out.copy(cursor, end);
    };

    const emitHole = (hole: Hole, wrapped = false) => {
        const grouped = !wrapped && hole.sequence;
        if (wrapped) out.copy(hole.start, hole.expressionStart);
        if (grouped) out.add('(', hole.expressionStart);
        emitCode(hole.expressionStart, hole.expressionEnd);
        if (grouped) out.add(')', hole.expressionEnd);
        if (wrapped) out.copy(hole.expressionEnd, hole.end);
    };

    const emitValue = (value: Value, origin: number) => {
        if (value.type === 'true') return out.add('true', origin);
        if (value.type === 'hole') return emitHole(value.hole);

        const { range, holes } = value;
        // Quoting a lone interpolation must not turn a grain or a function into a string
        const [only] = holes;
        if (holes.length === 1 && only.start === range.start && only.end === range.end) return emitHole(only);

        if (holes.length === 0) {
            const raw = source.slice(range.start, range.end);
            // Copied where it already is a valid string, so editors can complete inside of it
            if (!/[&\\\r\n]/.test(raw)) return out.copy(range.start - 1, range.end + 1);

            const length = range.end - range.start + 2;
            // Escapes only mean the same as in the rest of the template inside of a template literal
            if (raw.includes('\\')) return out.add(`\`${decodeTemplateText(raw)}\``, range.start - 1, length);
            return out.add(JSON.stringify(decodeEntities(raw)), range.start - 1, length);
        }

        // Mixed values such as "item ${id}" become a template literal
        const emitLiteral = (start: number, end: number) => {
            const raw = source.slice(start, end);
            if (!raw.includes('&')) return out.copy(start, end);
            out.add(decodeTemplateText(raw), start, end - start);
        };

        out.add('`', range.start);
        let cursor = range.start;
        for (const hole of holes) {
            emitLiteral(cursor, hole.start);
            emitHole(hole, true);
            cursor = hole.end;
        }
        emitLiteral(cursor, range.end);
        out.add('`', range.end);
    };

    // A native element, text, comment or interpolation between tags needs the template.
    const onlyComponents = ({ start, end, elements }: NonNullable<ComponentElement['children']>) => {
        if (!elements.length) return false;
        let cursor = start;
        for (const child of elements) {
            if (source.slice(cursor, child.start).trim()) return false;
            cursor = child.end;
        }
        return !source.slice(cursor, end).trim();
    };

    const emitChildren = (children: NonNullable<ComponentElement['children']>, template: Template) => {
        const { start, end, elements } = children;
        const raw = source.slice(start, end);
        const from = start + raw.length - raw.trimStart().length;
        const to = start + raw.trimEnd().length;

        // A single interpolation is passed on as is, which keeps its type
        const only = template.holes.get(from);
        if (only && only.end === to) return emitHole(only);

        if (onlyComponents(children)) {
            const list = elements.length > 1;
            if (list) out.add('[', from);
            for (const [index, child] of elements.entries()) {
                if (index) out.add(', ', child.start);
                emitElement(child, template);
            }
            if (list) out.add(']', to);
            return;
        }

        out.add(`${template.tag}\``, from);
        emitContent(from, to, elements, template);
        out.add('`', to);
    };

    const emitCall = (element: ComponentElement, template: Template) => {
        const { name: tag, attributes, children } = element;
        const hasChildren = !!children && source.slice(children.start, children.end).trim() !== '';
        const tagOrigin = tag.start;
        const tagLength = tag.end - tag.start;

        const emitTag = () => {
            if (typecheck) {
                usesPropsHelper = true;
                out.add(`${PROPS_HELPER}(`, tagOrigin);
            }
            out.copy(tag.start, tag.end);
            if (typecheck) out.add(')', tagOrigin);
        };

        if (attributes.length === 0 && !hasChildren) {
            if (typecheck) {
                usesHelper = true;
                out.add(`${EMPTY_PROPS_HELPER}(`, tagOrigin);
                emitTag();
                out.add(')(', tagOrigin);
                out.add('{}', tagOrigin, tagLength);
                out.add(')', tagOrigin);
            } else {
                emitTag();
                out.add('({})', tagOrigin);
            }
            return;
        }

        emitTag();
        out.add('(', tagOrigin);
        // Errors about the props object as a whole, such as a missing prop, point at the tag
        out.add('{ ', tagOrigin, tagLength);

        attributes.forEach((attribute, position) => {
            if (position > 0) out.add(', ', tagOrigin);
            if (attribute.type === 'spread') {
                out.add('...', attribute.start);
                emitHole(attribute.hole);
            } else {
                const { name, value } = attribute;
                const key = source.slice(name.start, name.end);
                if (key === 'children' && hasChildren) {
                    const message = '`children` is set twice, as attribute and as content';
                    const error = new TransformError(message, name.start);
                    if (!errors) throw error;
                    errors.push(error);
                }
                if (/^[A-Za-z_$][\w$]*$/.test(key)) out.copy(name.start, name.end);
                else out.add(JSON.stringify(key), name.start, name.end - name.start);
                out.add(': ', name.start);
                emitValue(value, name.start);
            }
        });

        if (hasChildren) {
            out.add(attributes.length > 0 ? ', children: ' : 'children: ', tagOrigin);
            emitChildren(children, template);
        }

        out.add(' })', tagOrigin);
    };

    return {
        emit: () => {
            emitCode(0, source.length);
            if (usesPropsHelper) out.add(PROPS_DECLARATION, source.length);
            if (usesClosingHelper) {
                out.add(`\ndeclare function ${CLOSING_HELPER}<T>(child: T, component: unknown): T;\n`, source.length);
            }
            if (usesHelper) out.add(EMPTY_DECLARATION, source.length);
        },
    };
};

/**
 * Rewrites component tags inside of `html` templates into component calls.
 * Returns `null` if the source does not need to change.
 */
export const transform = (source: string, { filename, typecheck = false }: TransformOptions) => {
    // Cheap bail out before parsing files that cannot contain component tags
    if (!source.includes('html') || !source.includes('<')) return null;

    // A `.nord` file contains TypeScript, which the parser cannot tell by its name
    const { program, module, errors: syntaxErrors } = parseSync(filename, source, { lang: 'ts' });
    const out = createOutput(source);
    const errors: TransformError[] = [];

    if (syntaxErrors.length > 0) {
        // Broken code is left to the compiler to report
        const references = typecheck ? referenceImports(module) : '';
        if (!references) return null;

        out.add(references, 0);
        out.copy(0, source.length);
    } else {
        const templates = findTemplates(source, program);
        createEmitter(source, out, templates, typecheck, typecheck ? errors : undefined).emit();
    }

    const code = out.toString();
    if (code === source && errors.length === 0) return null;

    return {
        code,
        errors,
        chunks: out.chunks,
        createMap: () => createSourceMap(out.chunks, source, filename),
    };
};

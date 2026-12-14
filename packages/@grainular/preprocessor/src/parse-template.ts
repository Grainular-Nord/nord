import { readComponentName } from './component-name.ts';
import { TransformError } from './transform-error.ts';

/** A `${...}` interpolation: `start` is the `$`, `end` is past the `}`. */
export type Hole = {
    start: number;
    end: number;
    expressionStart: number;
    expressionEnd: number;
    /** A comma expression, which needs parentheses wherever it is moved out of its braces */
    sequence: boolean;
};
type Range = { start: number; end: number };

export type Value =
    | { type: 'true' }
    | { type: 'hole'; hole: Hole }
    /** A quoted value, split into literal text and interpolations */
    | { type: 'quoted'; range: Range; holes: Hole[] };

export type Attribute = { type: 'named'; name: Range; value: Value } | { type: 'spread'; start: number; hole: Hole };

export type ComponentElement = {
    start: number;
    end: number;
    name: Range;
    attributes: Attribute[];
    /** The name written in the closing tag, if it has one */
    closing: Range | null;
    children: (Range & { elements: ComponentElement[] }) | null;
};

/**
 * Finds the component elements in the content of a template literal. Everything
 * that is not a component element is left untouched by the transform.
 *
 * Invalid markup throws, unless a list to collect errors in is passed. Editors need that,
 * as a tag which is being typed must not hide everything else in the file.
 */
export const parseTemplate = (
    source: string,
    start: number,
    end: number,
    holes: Map<number, Hole>,
    errors?: TransformError[],
) => {
    let index = start;
    /** Names of the components whose content is being parsed */
    const open: string[] = [];

    const report = (message: string, offset: number) => {
        const error = new TransformError(message, offset);
        if (!errors) throw error;
        errors.push(error);
    };

    const startsWith = (text: string) => source.startsWith(text, index);

    /** The component tag name at an offset. A hole ends it, as in `<Card${...}>` */
    const nameAt = (offset: number) => {
        let limit = offset;
        while (limit < end && !holes.has(limit) && !/[\s/<>"'`=\\]/.test(source[limit])) limit++;
        return readComponentName(source, offset, limit);
    };

    const skipWhitespace = () => {
        while (index < end && /\s/.test(source[index])) index++;
    };

    const skipPast = (text: string) => {
        while (index < end && !startsWith(text)) index = holes.get(index)?.end ?? index + 1;
        index = Math.min(end, index + text.length);
    };

    /** Skips the remainder of a plain HTML tag, respecting quoted values */
    const skipTag = () => {
        let quote = '';
        while (index < end) {
            const hole = holes.get(index);
            if (hole) {
                index = hole.end;
                continue;
            }
            const char = source[index];
            if (char === '\\') index++;
            else if (quote) quote = char === quote ? '' : quote;
            else if (char === '"' || char === "'") quote = char;
            else if (char === '>') {
                index++;
                return;
            }
            index++;
        }
    };

    /** Returns `null` if the value leaves no way to tell where the tag ends */
    const parseValue = (): Value | null => {
        const hole = holes.get(index);
        if (hole) {
            index = hole.end;
            return { type: 'hole', hole };
        }

        const quote = source[index];
        if (quote !== '"' && quote !== "'") {
            report('Component attribute values must be quoted or interpolated with ${...}', index);
            index += /^[^\s/>"'`<$]*/.exec(source.slice(index, end))![0].length;
            return { type: 'true' };
        }

        const opening = index++;
        const inner: Hole[] = [];
        while (index < end && source[index] !== quote) {
            const nested = holes.get(index);
            if (nested) inner.push(nested);
            index = nested?.end ?? index + (source[index] === '\\' ? 2 : 1);
        }
        if (index >= end) {
            report('Unterminated attribute value', opening);
            index = opening + 1;
            return null;
        }
        index++;

        return { type: 'quoted', range: { start: opening + 1, end: index - 1 }, holes: inner };
    };

    /**
     * Parses one component. A tag which is not finished counts as self closing, whatever
     * was found inside of it follows it instead.
     */
    const parseComponent = (): ComponentElement[] => {
        const elementStart = index++;
        const { name: label, reference } = nameAt(index)!;
        if (reference !== label) report(`Invalid component name ${label}`, index);
        // Editors still get a reference to the valid part, so that its import counts as used
        const name = { start: index, end: index + reference.length };
        index += label.length;

        const attributes: Attribute[] = [];
        const selfClosing = (at: number): ComponentElement => {
            return { start: elementStart, end: at, name, attributes, closing: null, children: null };
        };
        let consumed = index;

        while (true) {
            consumed = index;
            skipWhitespace();
            // Another tag cannot start inside of this one, so this one is not finished
            if (index >= end || source[index] === '<') {
                report(`Unterminated tag for ${label}`, elementStart);
                index = consumed;
                return [selfClosing(consumed)];
            }
            if (startsWith('/>')) {
                index += 2;
                return [selfClosing(index)];
            }
            if (source[index] === '>') break;

            if (startsWith('...')) {
                const spreadStart = index;
                index += 3;
                const hole = holes.get(index);
                if (!hole) {
                    report('Expected ${...} after spread', spreadStart);
                    continue;
                }
                index = hole.end;
                attributes.push({ type: 'spread', start: spreadStart, hole });
                continue;
            }

            const directive = holes.get(index);
            if (directive) {
                report('Directives cannot be applied to components', index);
                index = directive.end;
                continue;
            }

            const attributeName = /^[^\s=/>"'`$\\<]+/.exec(source.slice(index, end))?.[0];
            if (!attributeName) {
                report(`Unexpected character in tag for ${label}`, index);
                index++;
                continue;
            }

            const range = { start: index, end: index + attributeName.length };
            index = range.end;
            const afterName = index;
            skipWhitespace();

            if (source[index] === '=') {
                index++;
                skipWhitespace();
                const value = parseValue();
                attributes.push({ type: 'named', name: range, value: value ?? { type: 'true' } });
                if (!value) return [selfClosing(index)];
            } else {
                index = afterName;
                attributes.push({ type: 'named', name: range, value: { type: 'true' } });
            }
        }

        const childrenStart = ++index;
        open.push(label);
        const elements = parseContent();
        open.pop();
        const childrenEnd = index;

        const unclosed = () => {
            report(`Missing closing tag for ${label}`, elementStart);
            index = childrenEnd;
            return [selfClosing(childrenStart), ...elements];
        };

        if (index >= end) return unclosed();
        index += 2;

        let closingName: Range | null = null;
        const closing = nameAt(index)!.name;
        if (closing === label) {
            closingName = { start: index, end: index + reference.length };
        } else {
            // The tag belongs to a component further out, this one was never closed
            if (open.includes(closing)) return unclosed();
            report(`Expected a closing tag for ${label}`, childrenEnd);
        }
        index += closing.length;

        const afterName = index;
        skipWhitespace();
        if (source[index] === '>') index++;
        else {
            report(`Unterminated closing tag for ${label}`, childrenEnd);
            index = afterName;
        }

        return [
            {
                start: elementStart,
                end: index,
                name,
                attributes,
                closing: closingName,
                children: { start: childrenStart, end: childrenEnd, elements },
            },
        ];
    };

    /** Scans until the end of the template or a component closing tag */
    function parseContent(): ComponentElement[] {
        const elements: ComponentElement[] = [];

        while (index < end) {
            const hole = holes.get(index);
            if (hole) {
                index = hole.end;
                continue;
            }

            if (source[index] === '\\') {
                index += 2;
                continue;
            }

            if (source[index] !== '<') {
                index++;
                continue;
            }

            if (startsWith('<!--')) {
                skipPast('-->');
                continue;
            }

            const next = source.slice(index + 1, end);
            if (next.startsWith('/')) {
                if (nameAt(index + 2)) return elements;
                skipTag();
                continue;
            }

            if (holes.has(index + 1)) {
                report('`<${...}>` is not supported, assign the component to a variable such as `Tag`', index);
                skipTag();
                continue;
            }

            if (nameAt(index + 1)) {
                elements.push(...parseComponent());
                continue;
            }

            const rawText = /^(script|style|textarea|title)(?=[\s/>])/i.exec(next)?.[1];
            index++;
            if (/^[a-z!]/i.test(next)) skipTag();
            if (rawText) skipPast(`</${rawText}`);
        }

        return elements;
    }

    const elements = parseContent();
    // Only a component closing tag stops the scan early, here without a matching opening tag
    while (index < end) {
        report('Unexpected closing tag', index);
        skipTag();
        elements.push(...parseContent());
    }

    return elements;
};

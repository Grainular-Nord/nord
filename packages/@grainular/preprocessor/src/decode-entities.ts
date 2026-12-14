import { decodeHTMLStrict } from 'entities';

/**
 * Component props are plain strings, so HTML entities written in a quoted
 * value have to be resolved as the browser would for an attribute.
 */
export const decodeEntities = (value: string) => decodeHTMLStrict(value);

/**
 * Resolves entities inside of the raw text of a template literal. Escapes the author
 * wrote stay as they are, decoded characters are escaped where they would be read as code.
 */
export const decodeTemplateText = (raw: string) => {
    // Every entity starts with a `&` and ends with the first `;` after it
    const [text, ...parts] = raw.split('&');
    return parts.reduce((result, part) => {
        const length = part.indexOf(';') + 1;
        const entity = `&${part.slice(0, length)}`;
        const decoded = length > 0 ? decodeHTMLStrict(entity) : entity;
        if (decoded === entity) return `${result}&${part}`;

        const escaped = decoded === '\r' ? '\\r' : decoded.replace(/[\\`${]/, '\\$&');
        return result + escaped + part.slice(length);
    }, text);
};

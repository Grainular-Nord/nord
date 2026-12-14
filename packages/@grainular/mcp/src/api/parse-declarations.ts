// The start of a doc comment or of a top-level statement in a bundled declaration file.
const BOUNDARY = /^(?=\/\*\*|\/\/|import |export |declare |type |interface |class )/m;
const DECLARATION = /^(?:export )?(?:declare )?(?:const|function|type|interface|class) +([$\w]+)/;

/**
 * Maps each declared name to its source, doc comment included.
 * TypeScript 7 offers no stable parser API, and bundled declarations are regular enough to split by line.
 */
export const parseDeclarations = (source: string) => {
    const chunks = source.split(BOUNDARY);

    return chunks.reduce((declarations, chunk, position) => {
        const name = chunk.match(DECLARATION)?.[1];
        if (!name) return declarations;

        const previous = chunks[position - 1];
        const comment = previous?.startsWith('/**') ? previous : '';

        // Overloads share a name, so they are collected into one entry.
        const code = [declarations.get(name), `${comment}${chunk}`.trim()].filter(Boolean).join('\n');
        return declarations.set(name, code);
    }, new Map<string, string>());
};

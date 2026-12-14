import { encode, type SourceMapSegment } from '@jridgewell/sourcemap-codec';

type Chunk = {
    text: string;
    /** Offset in the original source */
    origin: number;
    /** Length of the original range a generated chunk stands for */
    length: number;
    /** Copied chunks map character by character, generated ones as a whole */
    copied: boolean;
};

export const createOutput = (source: string) => {
    const chunks: Chunk[] = [];

    return {
        copy: (start: number, end: number) => {
            if (end > start)
                chunks.push({ text: source.slice(start, end), origin: start, length: end - start, copied: true });
        },
        add: (text: string, origin: number, length = 0) => {
            chunks.push({ text, origin, length, copied: false });
        },
        toString: () => chunks.map(({ text }) => text).join(''),
        chunks,
    };
};

export type Output = ReturnType<typeof createOutput>;

/** Resolves an offset into a zero based line and column. */
export const createLocator = (source: string) => {
    const lineStarts = [0];
    for (let i = 0; i < source.length; i++) {
        if (source[i] === '\n') lineStarts.push(i + 1);
    }

    return (offset: number) => {
        let low = 0;
        let high = lineStarts.length - 1;
        while (low < high) {
            const mid = Math.ceil((low + high) / 2);
            if (lineStarts[mid] <= offset) low = mid;
            else high = mid - 1;
        }
        return { line: low, column: offset - lineStarts[low] };
    };
};

export const createSourceMap = (chunks: Chunk[], source: string, filename: string) => {
    const locate = createLocator(source);
    const lines: SourceMapSegment[][] = [[]];
    let column = 0;

    for (const chunk of chunks) {
        for (let i = 0; i < chunk.text.length; i++) {
            const char = chunk.text[i];
            // One segment per chunk start, line start and word boundary of copied code
            const boundary =
                i === 0 || column === 0 || (chunk.copied && /\w/.test(char) !== /\w/.test(chunk.text[i - 1]));

            if (boundary) {
                const origin = locate(chunk.copied ? chunk.origin + i : chunk.origin);
                lines[lines.length - 1].push([column, 0, origin.line, origin.column]);
            }

            if (char === '\n') {
                lines.push([]);
                column = 0;
            } else {
                column++;
            }
        }
    }

    return {
        version: 3 as const,
        file: filename,
        sources: [filename],
        sourcesContent: [source],
        names: [],
        mappings: encode(lines),
    };
};

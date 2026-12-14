import { transform } from './transform.ts';
import { TransformError } from './transform-error.ts';

/** `[virtualStart, virtualLength, originalStart, originalLength, kind, features?]` */
type Segment = [number, number, number, number, 0 | 1, number?];
const VERBATIM = 0;
const ATOM = 1;
/**
 * Generated code only carries diagnostics. Were editor features enabled for it, a
 * rename started on a tag would also rewrite whatever its punctuation stands for.
 */
const NO_FEATURES = 0;

const toDiagnostic = ({ message, offset }: TransformError) => {
    return { messageText: message, start: offset, length: 1, code: 1 };
};

/** Produces what TypeScript sees in place of a `.nord` file. */
export const mapContent = (fileName: string, content: string) => {
    const unchanged = {
        text: content,
        extension: '.ts' as const,
        mappings: [[0, content.length, 0, content.length, VERBATIM] satisfies Segment] as Segment[],
        diagnostics: [] as ReturnType<typeof toDiagnostic>[],
    };

    try {
        const result = transform(content, { filename: fileName, typecheck: true });
        if (!result) return unchanged;

        const mappings: Segment[] = [];
        let position = 0;
        for (const [index, { text, origin, length, copied }] of result.chunks.entries()) {
            // Generated code past the end has no counterpart and stays unmapped
            if (origin < content.length) {
                mappings.push(
                    copied
                        ? [position, text.length, origin, length, VERBATIM]
                        : [position, text.length, origin, length, ATOM, NO_FEATURES],
                );
            }
            position += text.length;

            // Spans exclude their end, but that is where the cursor is while typing. Without
            // an empty span there, editors do not suggest imports for what is being typed.
            const next = result.chunks[index + 1];
            const continues = next?.copied && next.origin === origin + length;
            if (copied && !continues) mappings.push([position, 0, origin + length, 0, VERBATIM]);
        }

        const diagnostics = result.errors.map(toDiagnostic);
        return { text: result.code, extension: '.ts' as const, mappings, diagnostics };
    } catch (error) {
        if (!(error instanceof TransformError)) throw error;
        return { ...unchanged, diagnostics: [toDiagnostic(error)] };
    }
};

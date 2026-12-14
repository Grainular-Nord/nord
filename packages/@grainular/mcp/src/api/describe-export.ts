import { parseDeclarations } from './parse-declarations.ts';

type DescribeOptions = {
    source: string;
    /** The name the export is declared as, which differs from its public name when aliased. */
    local: string;
};

const DOC_COMMENT = /\/\*\*[\s\S]*?\*\//g;

/** Returns the declaration of an export, followed by the local types its signature refers to. */
export const describeExport = ({ source, local }: DescribeOptions) => {
    const declarations = parseDeclarations(source);
    const declaration = declarations.get(local);
    if (!declaration) return;

    // One level deep is enough to read a signature; comments are skipped, as their words are not references.
    const words = new Set(declaration.replace(DOC_COMMENT, '').match(/[$\w]+/g));
    const related = [...words]
        .filter((word) => word !== local && /^[A-Z]/.test(word))
        .flatMap((word) => declarations.get(word) ?? []);

    return [declaration, ...related].join('\n\n');
};

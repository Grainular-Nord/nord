const INLINE_EXPORT = /^export (?:declare )?(?:const|function|type|interface|class) +([$\w]+)/gm;
const EXPORT_LIST = /^export (?:type )?\{([^}]*)\}/gm;

/** Maps public export names to the names they are declared as. */
export const parseExports = (source: string) => {
    const inline = [...source.matchAll(INLINE_EXPORT)].map(([, name]) => [name!, name!] as const);

    const listed = [...source.matchAll(EXPORT_LIST)]
        .flatMap(([, list]) => list!.split(','))
        .map((entry) => entry.trim().replace(/^type /, ''))
        .filter(Boolean)
        .map((entry) => {
            const [local, alias = local] = entry.split(/ +as +/);
            return [alias!, local!] as const;
        });

    return new Map([...inline, ...listed]);
};

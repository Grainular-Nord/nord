const IDENTIFIER = String.raw`[$_\p{ID_Start}][$\u200c\u200d\p{ID_Continue}]*`;

/** Starts like a component: with a capital letter, or with a dotted name */
const COMPONENT_LIKE = new RegExp(String.raw`^(?:\p{Lu}|${IDENTIFIER}\.)`, 'u');
/** The part of a name which refers to a value: identifiers separated by dots */
const REFERENCE = new RegExp(String.raw`^${IDENTIFIER}(?:\.${IDENTIFIER})*`, 'u');
/** Everything up to what can follow a tag name */
const TAG_NAME = /^[^\s/<>"'`=\\]*/;

/**
 * Reads the tag name at the start of the text, up to `end`. Returns `null` for plain elements.
 * `reference` is shorter than `name` if the name of a component is not a valid one.
 */
export const readComponentName = (source: string, start: number, end: number) => {
    const name = TAG_NAME.exec(source.slice(start, end))![0];
    if (!COMPONENT_LIKE.test(name)) return null;

    return { name, reference: REFERENCE.exec(name)![0] };
};

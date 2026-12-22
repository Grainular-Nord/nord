export type NodeRange = { start: Comment; nodes: () => Node[] };

/**
 * Tracks a group of sibling nodes by its boundaries. Structs inside the group
 * add and remove siblings at any time, so a stored array would go stale.
 *
 * Only the start needs a marker. The last node is either static or the anchor
 * of a struct, and structs only ever render in front of their anchor.
 *
 * @param initial
 */
export const createNodeRange = (initial: Node[]): NodeRange => {
    const start = new Comment();
    const end = initial.at(-1) ?? start;

    // Siblings need a shared parent, even before they are placed
    document.createDocumentFragment().append(start, ...initial);

    const nodes = () => {
        const current: Node[] = [start];
        for (let node: Node = start; node !== end && node.nextSibling; node = node.nextSibling) {
            current.push(node.nextSibling);
        }
        return current;
    };

    return { start, nodes };
};

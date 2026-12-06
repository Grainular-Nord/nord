export const disconnectNodes = (nodes: Iterable<Node>) => {
    for (const node of nodes) node.parentNode?.removeChild(node);
};

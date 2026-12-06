type Task = () => UnmountFn;
type UnmountFn = (() => void) | void;

export const createLifecycleObserver = () => {
    const mounts = new Set<{ node: Node; task: Task }>();
    const unmounts = new Map<Node, Set<UnmountFn>>();

    const processMounts = () => {
        for (const entry of mounts) {
            const { node, task } = entry;
            // When connected, we run the callback, remove the
            // entry, and add any eventual cleanup to the
            // unmounts map
            if (node.isConnected) {
                const unmountTasks = unmounts.getOrInsert(node, new Set());
                unmountTasks.add(task());
                unmounts.set(node, unmountTasks);
                // Remove from pending list (Job Done)
                mounts.delete(entry);
            }
        }
    };

    const processUnmounts = () => {
        for (const [node, unmountFns] of unmounts) {
            if (!node.isConnected) {
                for (const fn of unmountFns) fn?.();
                unmounts.delete(node);
            }
        }
    };

    // We crete the Observer, and abuse it's callback as signal
    // to trigger our processing loop. As we most of the time have
    // more Elements then tracked nodes, checking if a task has a connected
    // or disconnected element is usually faster then the other way around
    // even if it seems unintuitive. Especially for larger amount of elements,
    // this is a active performance improvement.
    const observer = new MutationObserver(() => {
        processMounts();
        processUnmounts();
    });

    return {
        trackNodeForMount: (node: Node, task: Task) => {
            mounts.add({ node, task });
        },
        trackNodeForUnmount: (node: Node, unmount: UnmountFn) => {
            const unmountTasks = unmounts.getOrInsert(node, new Set());
            unmountTasks.add(unmount);
            unmounts.set(node, unmountTasks);
        },
        connect: (node: Node) => {
            observer.observe(node, { childList: true, subtree: true });

            return () => {
                processUnmounts();
                observer.disconnect();
            };
        },
    };
};

export type LifecycleObserver = ReturnType<typeof createLifecycleObserver>;

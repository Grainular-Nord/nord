import { createDirective, on } from '@grainular/nord';

// Attaches the listener only when a handler is given, so components can pass optional callbacks.
// Templates cannot take `null` in attribute position (it renders a comment node inside the tag),
// so the absent case is a directive that does nothing.
export const optionalEventHandler = <K extends keyof HTMLElementEventMap>(
    type: K,
    handler?: (event: HTMLElementEventMap[K]) => void,
) => {
    if (handler) return on(type, handler);
    return createDirective(() => {});
};

import { on } from '@grainular/nord';

// Attaches the listener only when a handler is given, so components can spread optional callbacks.
export const optionalEventHandler = <K extends keyof HTMLElementEventMap>(
    type: K,
    handler?: (event: HTMLElementEventMap[K]) => void,
) => {
    if (handler) return on(type, handler);
    return null;
};

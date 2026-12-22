type Position = { current: number; count: number; rtl?: boolean };

const wrap = (index: number, count: number) => (index + count) % count;

const targets = new Map<string, (position: Position) => number>([
    ['ArrowRight', ({ current, count, rtl }) => wrap(current + (rtl ? -1 : 1), count)],
    ['ArrowLeft', ({ current, count, rtl }) => wrap(current + (rtl ? 1 : -1), count)],
    ['Home', () => 0],
    ['End', ({ count }) => count - 1],
]);

// The index a key leads to in a horizontal row that wraps around, or undefined for unrelated keys.
export const arrowTarget = (key: string, position: Position) => targets.get(key)?.(position);

// Keydown listener for a container. Moves focus between the matching elements inside it.
export const arrowNavigation = (selector: string) => (event: KeyboardEvent) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const container = event.currentTarget as HTMLElement;
    const items = [...container.querySelectorAll<HTMLElement>(selector)];
    const current = items.indexOf(event.target as HTMLElement);
    if (current === -1) return;

    const rtl = getComputedStyle(container).direction === 'rtl';
    const target = arrowTarget(event.key, { current, count: items.length, rtl });
    if (target === undefined) return;
    event.preventDefault();
    items[target]?.focus();
};

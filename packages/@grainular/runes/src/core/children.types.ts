import type { PropsWithChildren } from '@grainular/nord';

export type Slot = PropsWithChildren['children'];

// Named slots build the default layout. Explicit children own the entire layout.
export type ChildrenOrSlots<T> = (T & { children?: never }) | ({ children: Slot } & { [K in keyof T]?: never });

import type { ComponentFragment, ComponentProps, PropsWithChildren } from '@grainular/nord';

// Content for one slot: text, a fragment, or a list of fragments.
export type Slot = PropsWithChildren['children'] | ComponentFragment[];

// For components that assemble parts: pass the parts as a list instead of wrapping them in a template.
export type PropsWithParts<T extends ComponentProps = Record<PropertyKey, unknown>> = Omit<
    PropsWithChildren<T>,
    'children'
> & { children: Slot };

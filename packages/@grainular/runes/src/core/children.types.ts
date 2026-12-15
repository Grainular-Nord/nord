import type { ComponentFragment, ComponentProps, PropsWithChildren } from '@grainular/nord';

// For components that assemble parts: pass the parts as a list instead of wrapping them in a template.
export type PropsWithParts<T extends ComponentProps = Record<PropertyKey, unknown>> = Omit<
    PropsWithChildren<T>,
    'children'
> & { children: PropsWithChildren['children'] | ComponentFragment[] };

import type { PropsWithParts, Slot } from '../../core/children.types';

export type EmptyProps = PropsWithParts<{
    icon?: Slot;
    title?: Slot;
    actions?: Slot;
}>;

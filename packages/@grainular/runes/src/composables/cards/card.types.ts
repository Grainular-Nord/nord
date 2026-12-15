import type { Slot } from '../../core/children.types';

export type CardOptions = {
    media?: Slot;
    header?: Slot;
    footer?: Slot;
};
export type CardProps = CardOptions & { children: Slot };

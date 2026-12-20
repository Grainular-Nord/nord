import type { ChildrenOrSlots, Slot } from '../../core/children.types';

export type CardOptions = {
    media?: Slot;
    header?: Slot;
    content?: Slot;
    footer?: Slot;
};
export type CardProps = ChildrenOrSlots<CardOptions>;

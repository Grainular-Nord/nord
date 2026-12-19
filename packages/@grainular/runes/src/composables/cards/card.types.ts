import type { PropsWithParts, Slot } from '../../core/children.types';

export type CardOptions = {
    media?: Slot;
    header?: Slot;
    footer?: Slot;
};
export type CardProps = Partial<PropsWithParts<CardOptions>>;

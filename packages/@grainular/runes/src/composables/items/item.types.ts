import type { Slot } from '../../core/children.types';

export type ItemProps = {
    media?: Slot;
    title: Slot;
    children?: Slot;
    actions?: Slot;
};

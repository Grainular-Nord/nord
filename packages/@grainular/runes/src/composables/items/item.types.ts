import type { ChildrenOrSlots, Slot } from '../../core/children.types';

export type ItemProps = ChildrenOrSlots<{ media?: Slot; title: Slot; content?: Slot; actions?: Slot }>;

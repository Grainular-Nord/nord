import type { ChildrenOrSlots, Slot } from '../../core/children.types';

export type EmptyProps = ChildrenOrSlots<{ icon?: Slot; title?: Slot; content: Slot; actions?: Slot }>;

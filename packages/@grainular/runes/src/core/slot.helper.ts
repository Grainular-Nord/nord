import type { Slot } from './children.types';

export function hasSlot(slot: Slot | undefined) {
    return Array.isArray(slot) ? slot.length > 0 : Boolean(slot);
}

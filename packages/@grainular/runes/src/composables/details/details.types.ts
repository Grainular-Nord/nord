import type { ChildrenOrSlots, Slot } from '../../core/children.types';
import type { VariantProps } from '../../core/variants.helper';
import type { Binding } from '../../core/binding.types';

export type DetailsVariants = { style: 'outline' | 'ghost' };
export type DetailsOptions = VariantProps<DetailsVariants> & { open?: Binding<boolean>; name?: string };
export type DetailsProps = DetailsOptions & { onToggle?: (open: boolean) => void } & ChildrenOrSlots<{
        summary: Slot;
        content: Slot;
    }>;

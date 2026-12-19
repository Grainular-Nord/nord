import type { Slot } from '../../core/children.types';
import type { Size } from '../../core/tokens.types';
import type { VariantProps } from '../../core/variants.helper';

export type AvatarVariants = { size: Size };
export type AvatarOptions = VariantProps<AvatarVariants>;
export type AvatarProps = AvatarOptions & {
    label: string;
    src?: string;
    fallback: Slot;
};

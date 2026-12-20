import type { ChildrenOrSlots, Slot } from '../../core/children.types';
import type { Size } from '../../core/tokens.types';
import type { VariantProps } from '../../core/variants.helper';

export type AvatarVariants = { size: Size };
export type AvatarOptions = VariantProps<AvatarVariants>;
export type AvatarImageProps = { src: string };
export type AvatarProps = AvatarOptions & { label: string } & ChildrenOrSlots<{ src?: string; fallback: Slot }>;

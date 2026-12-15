import type { DisplayStyle, Size, Variant } from '../../core/tokens.types';
import type { VariantProps } from '../../core/variants.helper';

export type BadgeVariants = { variant: Variant; style: DisplayStyle; size: Size; shape: 'default' | 'pill' };

export type BadgeOptions = VariantProps<BadgeVariants>;

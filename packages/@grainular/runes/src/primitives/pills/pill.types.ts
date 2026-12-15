import type { Size, Variant } from '../../core/tokens.types';
import type { VariantProps } from '../../core/variants.helper';

export type PillVariants = { variant: Variant; style: 'soft' | 'solid' | 'outline'; size: Size };
export type PillOptions = VariantProps<PillVariants>;

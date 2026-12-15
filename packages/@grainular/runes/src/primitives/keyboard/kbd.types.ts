import type { PropsWithChildren } from '@grainular/nord';
import type { Size } from '../../core/tokens.types';
import type { VariantProps } from '../../core/variants.helper';

export type KbdVariants = { size: Size };
export type KbdOptions = VariantProps<KbdVariants>;
export type KbdProps = PropsWithChildren<KbdOptions>;

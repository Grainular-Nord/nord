import type { PropsWithChildren } from '@grainular/nord';
import type { VariantProps } from '../../core/variants.helper';

export type ScrollAreaVariants = { axis: 'x' | 'y' | 'both' };
export type ScrollAreaOptions = VariantProps<ScrollAreaVariants> & { label?: string };
export type ScrollAreaProps = PropsWithChildren<ScrollAreaOptions>;

import type { PropsWithChildren } from '@grainular/nord';
import type { VariantProps } from '../../core/variants.helper';

export type ButtonGroupVariants = { orientation: 'horizontal' | 'vertical' };
export type ButtonGroupOptions = VariantProps<ButtonGroupVariants> & { label?: string };
export type ButtonGroupProps = PropsWithChildren<ButtonGroupOptions>;

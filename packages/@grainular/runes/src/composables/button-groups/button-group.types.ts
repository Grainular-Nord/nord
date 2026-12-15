import type { PropsWithParts } from '../../core/children.types';
import type { VariantProps } from '../../core/variants.helper';

export type ButtonGroupVariants = { orientation: 'horizontal' | 'vertical' };
export type ButtonGroupOptions = VariantProps<ButtonGroupVariants> & { label?: string };
export type ButtonGroupProps = PropsWithParts<ButtonGroupOptions>;

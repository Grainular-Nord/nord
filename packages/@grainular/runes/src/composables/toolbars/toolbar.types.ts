import type { PropsWithChildren } from '@grainular/nord';
import type { VariantProps } from '../../core/variants.helper';

export type ToolbarVariants = { orientation: 'horizontal' | 'vertical'; style: 'outline' | 'ghost' };
export type ToolbarOptions = VariantProps<ToolbarVariants> & { label: string };
export type ToolbarProps = PropsWithChildren<ToolbarOptions>;
export type ToolbarGroupProps = PropsWithChildren<{ label: string }>;

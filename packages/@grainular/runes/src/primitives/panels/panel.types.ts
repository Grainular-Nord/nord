import type { ComponentProps, PropsWithChildren } from '@grainular/nord';
import type { VariantProps } from '../../core/variants.helper';

export type PanelVariants = { padding: 'default' | 'none' };
export type PanelOptions = VariantProps<PanelVariants>;
export type PanelProps = ComponentProps & PropsWithChildren<PanelOptions>;

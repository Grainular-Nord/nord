import type { ComponentProps, PropsWithChildren } from '@grainular/nord';
import type { VariantProps } from '../../core/variants.helper';
import type { Binding } from '../../core/binding.types';

export type DetailsVariants = { style: 'outline' | 'ghost' };
export type DetailsOptions = VariantProps<DetailsVariants> & { open?: Binding<boolean>; name?: string };
export type DetailsProps = ComponentProps & PropsWithChildren<DetailsOptions & { onToggle?: (open: boolean) => void }>;

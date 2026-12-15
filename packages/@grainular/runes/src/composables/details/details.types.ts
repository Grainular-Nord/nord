import type { PropsWithChildren } from '@grainular/nord';
import type { Binding } from '../../core/binding.types';
import type { VariantProps } from '../../core/variants.helper';

export type DetailsVariants = { style: 'outline' | 'ghost' };
export type DetailsOptions = VariantProps<DetailsVariants> & {
    open?: Binding<boolean>;
    name?: string;
};
export type DetailsProps = PropsWithChildren<
    DetailsOptions & { summary: Binding<string>; onToggle?: (open: boolean) => void }
>;

import type { ComponentProps } from '@grainular/nord';
import type { Binding } from '../../core/binding.types';
import type { Size, Variant } from '../../core/tokens.types';
import type { VariantProps } from '../../core/variants.helper';

export type ProgressVariants = { variant: Variant; size: Size };
export type ProgressOptions = VariantProps<ProgressVariants>;
export type ProgressProps = ComponentProps &
    ProgressOptions & {
        label: Binding<string>;
        /** Omit the value while the amount of work is unknown. */
        value?: Binding<number | undefined>;
        /** The native maximum defaults to 1. */
        max?: Binding<number>;
    };

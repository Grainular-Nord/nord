import type { Binding } from '../../core/binding.types';
import type { Size, Variant } from '../../core/tokens.types';
import type { VariantProps } from '../../core/variants.helper';

export type SpinnerVariants = { variant: Variant; size: Size };

export type SpinnerProps = VariantProps<SpinnerVariants> & { label?: Binding<string> };

import type { ComponentProps } from '@grainular/nord';
import type { Binding } from '../../core/binding.types';

export type SeparatorOptions = { orientation?: Binding<'horizontal' | 'vertical'> };
export type SeparatorProps = ComponentProps & SeparatorOptions;

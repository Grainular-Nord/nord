import type { ComponentProps, PropsWithChildren } from '@grainular/nord';
import type { Binding } from '../../core/binding.types';

export type Ratio = number | `${number}/${number}` | `${number} / ${number}`;
export type AspectRatioOptions = { ratio?: Binding<Ratio> };
export type AspectRatioProps = ComponentProps & PropsWithChildren<AspectRatioOptions>;

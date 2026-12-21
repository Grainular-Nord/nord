import type { ComponentProps } from '@grainular/nord';
import type { Slot } from '../../core/children.types';

export type ItemProps = ComponentProps & { children: Slot };

import type { Subscribable } from '@grainular/nord';

export type Binding<T> = T | Subscribable<T>;

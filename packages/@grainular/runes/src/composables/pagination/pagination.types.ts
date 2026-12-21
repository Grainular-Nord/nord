import type { ComponentProps, PropsWithChildren } from '@grainular/nord';
import type { Slot } from '../../core/children.types';

type Destination = { href: string; current?: boolean } | { href?: never; current: true };

export type PaginationItemProps = ComponentProps & PropsWithChildren<Destination>;
export type PaginationDirectionProps = ComponentProps & { href: string; children?: Slot };
export type PaginationProps = ComponentProps & PropsWithChildren<{ label?: string }>;

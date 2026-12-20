import type { PropsWithChildren } from '@grainular/nord';
import type { Slot } from '../../core/children.types';

type Destination = { href: string; current?: boolean } | { href?: never; current: true };

export type PaginationItemProps = PropsWithChildren<Destination>;
export type PaginationDirectionProps = { href: string; children?: Slot };
export type PaginationProps = PropsWithChildren<{ label?: string }>;

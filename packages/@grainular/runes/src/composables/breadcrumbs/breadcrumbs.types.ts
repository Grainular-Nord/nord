import type { PropsWithChildren } from '@grainular/nord';

export type BreadcrumbsProps = PropsWithChildren<{ label?: string }>;
export type BreadcrumbItemProps = PropsWithChildren<{ href?: string; current?: boolean }>;

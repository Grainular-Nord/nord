import type { ComponentProps, PropsWithChildren } from '@grainular/nord';

export type BreadcrumbsProps = ComponentProps & PropsWithChildren<{ label?: string }>;
export type BreadcrumbItemProps = ComponentProps & PropsWithChildren<{ href?: string; current?: boolean }>;

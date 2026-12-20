import type { PropsWithChildren } from '@grainular/nord';
import type { ChildrenOrSlots } from '../../core/children.types';

export type Breadcrumb = { label: string; href?: string };
export type BreadcrumbsProps = { label?: string } & ChildrenOrSlots<{
    items: readonly Breadcrumb[];
    separator?: string;
}>;
export type BreadcrumbItemProps = PropsWithChildren<{ href?: string; current?: boolean }>;

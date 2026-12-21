import type { ComponentProps } from '@grainular/nord';
import type { Slot } from '../../core/children.types';

export type TableProps = ComponentProps & { children: Slot };
export type TableCellProps = TableProps & { colSpan?: number; rowSpan?: number };
export type TableHeaderCellProps = TableCellProps & { scope?: 'col' | 'row' | 'colgroup' | 'rowgroup' };

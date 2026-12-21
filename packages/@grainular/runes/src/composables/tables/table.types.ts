import type { Slot } from '../../core/children.types';

export type TableProps = { children: Slot };
export type TableCellProps = TableProps & { colSpan?: number; rowSpan?: number };
export type TableHeaderCellProps = TableCellProps & { scope?: 'col' | 'row' | 'colgroup' | 'rowgroup' };

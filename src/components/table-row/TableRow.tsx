import { forwardRef, type HTMLAttributes } from 'react';
import { cx } from '../../lib/cx';

export interface TableRowProps extends HTMLAttributes<HTMLTableRowElement> {
  /** Figma: State=selected. Pair it with a checked Checkbox in a check cell. */
  selected?: boolean;
}

/** Figma: Table row. A row of Table cells with hover and selected colours. */
export const TableRow = forwardRef<HTMLTableRowElement, TableRowProps>(function TableRow({ selected = false, className, ...rest }, ref) {
  return (
    <tr
      ref={ref}
      data-state={selected ? 'selected' : 'default'}
      data-selected={selected || undefined}
      className={cx('bg-surface-sheet hover:bg-surface-hover data-selected:bg-surface-selected', className)}
      {...rest}
    />
  );
});

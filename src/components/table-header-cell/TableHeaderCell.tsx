import { forwardRef, type ThHTMLAttributes, type ReactNode } from 'react';
import { Icon } from '../../icons';
import { cx } from '../../lib/cx';

export type TableSort = 'none' | 'asc' | 'desc';
export type TableAlign = 'left' | 'right';

export interface TableHeaderCellProps extends Omit<ThHTMLAttributes<HTMLTableCellElement>, 'align'> {
  /** Figma: Label. */
  label: ReactNode;
  /** Figma: Align. right for numbers. */
  align?: TableAlign;
  /** Figma: Sortable. Turns the label into a button. */
  sortable?: boolean;
  /** Figma: Sort. Sets aria-sort. */
  sort?: TableSort;
  /** Called with the next sort: none → asc → desc → asc. */
  onSort?: (next: Exclude<TableSort, 'none'>) => void;
}

const ariaSort = { none: undefined, asc: 'ascending', desc: 'descending' } as const;
const sortIcon = { none: 'chevron-updown', asc: 'chevron-up', desc: 'chevron-down' } as const;

/** Figma: Table header cell. A column heading, optionally sortable. */
export const TableHeaderCell = forwardRef<HTMLTableCellElement, TableHeaderCellProps>(function TableHeaderCell(
  { label, align = 'left', sortable = false, sort = 'none', onSort, className, ...rest },
  ref,
) {
  const on = sort !== 'none';
  const inner = cx('inline-flex items-center gap-4', align === 'right' && 'flex-row-reverse');
  return (
    <th
      ref={ref}
      scope="col"
      aria-sort={sortable ? ariaSort[sort] : undefined}
      className={cx(
        'h-32 border-b border-border-subtle bg-table-header-bg px-12 type-caption-12-medium',
        align === 'right' ? 'text-right' : 'text-left',
        on ? 'text-text-primary' : 'text-text-tertiary',
        className,
      )}
      {...rest}
    >
      {sortable ? (
        <button
          type="button"
          onClick={() => onSort?.(sort === 'asc' ? 'desc' : 'asc')}
          className={cx(inner, 'rounded-4 outline-none cursor-pointer hover:text-text-primary focus-visible:shadow-focus-default')}
        >
          <span>{label}</span>
          <Icon name={sortIcon[sort]} size={12} className={on ? 'text-icon-primary' : 'text-icon-tertiary'} />
        </button>
      ) : (
        label
      )}
    </th>
  );
});

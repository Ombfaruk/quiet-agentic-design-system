import { forwardRef, type TableHTMLAttributes } from 'react';
import { cx } from '../../lib/cx';

export interface TableProps extends TableHTMLAttributes<HTMLTableElement> {
  /** Accessible name of the table, read before its rows. */
  label: string;
}

/** A plain HTML table set up for Table header cell, Table row and Table cell. Wrap it in a scrolling box for wide data. */
export const Table = forwardRef<HTMLTableElement, TableProps>(function Table({ label, className, ...rest }, ref) {
  return <table ref={ref} aria-label={label} className={cx('w-full border-collapse bg-surface-sheet text-left', className)} {...rest} />;
});

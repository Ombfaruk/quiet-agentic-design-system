import { forwardRef, type HTMLAttributes } from 'react';
import { IconButton } from '../icon-button/IconButton';
import { cx } from '../../lib/cx';

export type PaginationKind = 'range' | 'dots';

export interface PaginationProps extends Omit<HTMLAttributes<HTMLElement>, 'onChange'> {
  /** Figma: Kind. range for tables and lists, dots for carousels and onboarding steps. */
  kind?: PaginationKind;
  /** Current page, starting at 1. */
  page: number;
  /** range: rows per page. */
  pageSize?: number;
  /** range: total rows. dots: number of pages. */
  total: number;
  onPageChange?: (page: number) => void;
  /** Accessible name of the nav landmark. */
  label?: string;
}

const fmt = (n: number) => n.toLocaleString('en-US');

/** Figma: Pagination. Moves through pages of rows (range) or slides (dots). */
export const Pagination = forwardRef<HTMLElement, PaginationProps>(function Pagination(
  { kind = 'range', page, pageSize = 50, total, onPageChange, label = 'Pagination', className, ...rest },
  ref,
) {
  if (kind === 'dots') {
    return (
      <nav ref={ref} aria-label={label} data-kind="dots" className={cx('flex items-center gap-6', className)} {...rest}>
        {Array.from({ length: total }, (_, i) => {
          const n = i + 1;
          const on = n === page;
          return (
            <button
              key={n}
              type="button"
              aria-label={`Page ${n}`}
              aria-current={on ? 'step' : undefined}
              onClick={() => onPageChange?.(n)}
              className={cx(
                'h-6 rounded-full outline-none cursor-pointer focus-visible:shadow-focus-default',
                on ? 'w-16 bg-interactive-primary' : 'w-6 bg-border-strong hover:bg-icon-tertiary',
              )}
            />
          );
        })}
      </nav>
    );
  }
  const pages = Math.max(1, Math.ceil(total / pageSize));
  const start = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, total);
  return (
    <nav ref={ref} aria-label={label} data-kind="range" className={cx('flex items-center gap-8', className)} {...rest}>
      <span aria-live="polite" className="type-caption-12-regular text-text-tertiary">
        {fmt(start)}–{fmt(end)} of {fmt(total)}
      </span>
      <span className="flex gap-4">
        <IconButton icon="chevron-left" label="Previous page" variant="secondary" size="xs" disabled={page <= 1} onClick={() => onPageChange?.(page - 1)} />
        <IconButton icon="chevron-right" label="Next page" variant="secondary" size="xs" disabled={page >= pages} onClick={() => onPageChange?.(page + 1)} />
      </span>
    </nav>
  );
});

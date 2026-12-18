import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { Icon } from '../../icons';
import { cx } from '../../lib/cx';

export type FilterChipSize = 'sm' | 'md';

export interface FilterChipProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'value'> {
  /** Figma: Field, e.g. "Status". */
  field: ReactNode;
  /** Figma: Value slot. Empty means no filter is set. */
  value?: ReactNode;
  /** Figma: Size. */
  size?: FilterChipSize;
  /** Shows the clear button when a value is set. */
  onClear?: () => void;
}

const sizes: Record<FilterChipSize, string> = { sm: 'h-24 px-6', md: 'h-28 px-8' };

/** Figma: Filter chip. Empty it adds a filter; set it shows the value and can be cleared. */
export const FilterChip = forwardRef<HTMLButtonElement, FilterChipProps>(function FilterChip(
  { field, value, size = 'md', onClear, className, ...rest },
  ref,
) {
  const set = value !== undefined && value !== null && value !== '';
  return (
    <span
      data-state={set ? 'set' : 'empty'}
      className={cx(
        'inline-flex items-center rounded-button-radius-sm border type-caption-12-medium text-text-secondary',
        set ? 'bg-surface-sheet border-border-default' : 'border-dashed border-border-strong hover:bg-interactive-ghost-hover',
        sizes[size],
        className,
      )}
    >
      <button ref={ref} type="button" className="inline-flex items-center gap-6 h-full outline-none cursor-pointer focus-visible:shadow-focus-default rounded-button-radius-sm" {...rest}>
        <Icon name={set ? 'filter' : 'plus'} size={14} />
        <span>{field}</span>
        {set && (
          <>
            <span aria-hidden="true" className="h-12 w-px bg-border-default" />
            <span className="inline-flex items-center gap-4 text-text-primary">{value}</span>
          </>
        )}
      </button>
      {set && onClear && (
        <button type="button" aria-label="Clear filter" onClick={onClear} className="ml-4 inline-flex size-18 items-center justify-center rounded-4 text-icon-tertiary hover:bg-interactive-ghost-hover outline-none focus-visible:shadow-focus-default cursor-pointer">
          <Icon name="close" size={12} />
        </button>
      )}
    </span>
  );
});

import { forwardRef, type ReactNode, type SelectHTMLAttributes } from 'react';
import { Icon } from '../../icons';
import { cx } from '../../lib/cx';

export type SelectSize = 'sm' | 'md' | 'lg';

export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  /** Figma: Size. */
  size?: SelectSize;
  /** Figma: Show leading + Leading slot (a dot, an avatar, an icon). */
  leading?: ReactNode;
  /** Figma: State=error. */
  invalid?: boolean;
  /** Class for the outer box. */
  fieldClassName?: string;
}

const sizes: Record<SelectSize, string> = {
  sm: 'h-control-sm type-body-13-regular',
  md: 'h-input-height type-body-13-regular',
  lg: 'h-control-lg type-body-14-regular',
};

/** Figma: Select. A native select styled like Input, so the open list is the platform's own (accessible on every device). */
export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { size = 'md', leading, invalid, disabled, className, fieldClassName, children, ...rest },
  ref,
) {
  return (
    <div
      data-invalid={invalid || undefined}
      data-disabled={disabled || undefined}
      className={cx(
        'relative flex w-full items-center gap-8 px-input-pad-x rounded-input-radius bg-input-bg border border-input-border shadow-elevation-xs text-text-primary',
        'hover:border-border-strong focus-within:border-input-border-focus focus-within:shadow-focus-default',
        'data-invalid:border-status-critical-border data-invalid:shadow-focus-critical',
        'data-disabled:bg-surface-muted data-disabled:border-border-subtle data-disabled:shadow-none data-disabled:text-text-disabled',
        sizes[size],
        fieldClassName,
      )}
    >
      {leading && <span className="inline-flex shrink-0 items-center">{leading}</span>}
      <select
        ref={ref}
        disabled={disabled}
        aria-invalid={invalid || undefined}
        className={cx('h-full min-w-0 flex-1 appearance-none bg-transparent pr-20 outline-none cursor-pointer disabled:cursor-not-allowed', className)}
        {...rest}
      >
        {children}
      </select>
      <Icon name="chevron-updown" size={16} className="pointer-events-none absolute right-8 text-icon-tertiary" />
    </div>
  );
});

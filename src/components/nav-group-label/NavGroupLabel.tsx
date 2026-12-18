import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { Icon } from '../../icons';
import { cx } from '../../lib/cx';

export interface NavGroupLabelProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma: Label. Keep it to one or two words. */
  label: ReactNode;
  /** Figma: Show action. The name of the plus button, e.g. "New project". Shows the button when set. */
  actionLabel?: string;
  onAction?: () => void;
  /** Figma: Inverse. */
  inverse?: boolean;
}

/** Figma: Nav group label. A small heading over a group of nav items, with an optional add button. Give the group list aria-labelledby this id. */
export const NavGroupLabel = forwardRef<HTMLDivElement, NavGroupLabelProps>(function NavGroupLabel(
  { label, actionLabel, onAction, inverse = false, className, ...rest },
  ref,
) {
  return (
    <div
      ref={ref}
      className={cx('flex h-28 items-center gap-6 px-8', inverse ? 'bg-surface-inverse text-text-inverse' : 'text-text-tertiary', className)}
      {...rest}
    >
      <span className="min-w-0 flex-1 truncate type-label-11-medium">{label}</span>
      {actionLabel && (
        <button
          type="button"
          aria-label={actionLabel}
          onClick={onAction}
          className={cx(
            'inline-flex size-20 items-center justify-center rounded-4 outline-none cursor-pointer focus-visible:shadow-focus-default',
            inverse ? 'text-icon-inverse hover:bg-text-inverse/10' : 'text-icon-tertiary hover:bg-surface-hover hover:text-icon-secondary',
          )}
        >
          <Icon name="plus" size={14} />
        </button>
      )}
    </div>
  );
});

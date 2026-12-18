import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { Icon } from '../../icons';
import { cx } from '../../lib/cx';

export type WorkspaceSwitcherSize = 'md' | 'compact';

export interface WorkspaceSwitcherProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Figma: Name. */
  name: string;
  /** Figma: Plan. Only shown at size md. */
  plan?: string;
  /** Figma: Initial. Defaults to the first letter of name. */
  initial?: string;
  /** Figma: Size. */
  size?: WorkspaceSwitcherSize;
  /** Figma: Inverse. */
  inverse?: boolean;
}

const sizes: Record<WorkspaceSwitcherSize, { box: string; mark: string }> = {
  md: { box: 'h-48', mark: 'size-32 rounded-8 type-body-14-semibold' },
  compact: { box: 'h-36', mark: 'size-24 rounded-6 type-caption-12-semibold' },
};

/** Figma: Workspace switcher. The button at the top of the sidebar that opens the workspace menu. Use it as a Menu trigger. */
export const WorkspaceSwitcher = forwardRef<HTMLButtonElement, WorkspaceSwitcherProps>(function WorkspaceSwitcher(
  { name, plan, initial, size = 'md', inverse = false, className, type = 'button', ...rest },
  ref,
) {
  const s = sizes[size];
  return (
    <button
      ref={ref}
      type={type}
      aria-haspopup="menu"
      data-size={size}
      className={cx(
        'flex w-full items-center gap-10 rounded-10 p-6 text-left outline-none cursor-pointer focus-visible:shadow-focus-default',
        inverse ? 'bg-surface-inverse hover:bg-text-inverse/10' : 'hover:bg-surface-hover',
        s.box,
        className,
      )}
      {...rest}
    >
      <span
        aria-hidden="true"
        className={cx(
          'inline-flex shrink-0 items-center justify-center',
          inverse ? 'bg-surface-sheet text-text-primary' : 'bg-interactive-primary text-interactive-on-primary',
          s.mark,
        )}
      >
        {(initial ?? name.charAt(0)).toUpperCase()}
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className={cx('truncate type-body-13-semibold', inverse ? 'text-text-inverse' : 'text-text-primary')}>{name}</span>
        {size === 'md' && plan && <span className={cx('truncate type-caption-12-regular', inverse ? 'text-text-inverse' : 'text-text-tertiary')}>{plan}</span>}
      </span>
      <Icon name="chevron-updown" size={14} className={inverse ? 'text-icon-inverse' : 'text-icon-tertiary'} />
    </button>
  );
});

import { forwardRef, type AnchorHTMLAttributes } from 'react';
import { Icon, type IconName } from '../../icons';
import { Tooltip } from '../tooltip/Tooltip';
import { cx } from '../../lib/cx';

export interface IconRailItemProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children'> {
  /** Figma: Icon. */
  icon: IconName;
  /** Accessible name, also shown as a tooltip. */
  label: string;
  /** Figma: State=selected. Sets aria-current="page". */
  selected?: boolean;
  /** Figma: Show badge. A red dot for something new. Add the reason to label, e.g. "Inbox, 3 unread". */
  badge?: boolean;
  /** Figma: Inverse. */
  inverse?: boolean;
  /** Show label in a tooltip on hover and focus. */
  tooltip?: boolean;
}

/** Figma: Icon rail item. One icon-only link in a narrow app rail. */
export const IconRailItem = forwardRef<HTMLAnchorElement, IconRailItemProps>(function IconRailItem(
  { icon, label, selected = false, badge = false, inverse = false, tooltip = true, className, ...rest },
  ref,
) {
  const link = (
    <a
      ref={ref}
      aria-label={label}
      aria-current={selected ? 'page' : undefined}
      data-state={selected ? 'selected' : 'default'}
      className={cx(
        'relative inline-flex size-32 items-center justify-center rounded-8 border border-transparent outline-none cursor-pointer focus-visible:shadow-focus-default',
        inverse
          ? cx('bg-surface-inverse text-icon-inverse hover:bg-text-inverse/10', selected && 'bg-text-inverse/15 hover:bg-text-inverse/15')
          : cx('text-icon-secondary hover:bg-surface-hover', selected && 'border-border-default bg-surface-sheet text-icon-primary hover:bg-surface-sheet'),
        className,
      )}
      {...rest}
    >
      <Icon name={icon} size={18} />
      {badge && (
        <span
          aria-hidden="true"
          data-badge=""
          className={cx('absolute top-4 left-20 size-8 rounded-full bg-status-critical-solid ring-2', inverse ? 'ring-surface-inverse' : 'ring-surface-canvas')}
        />
      )}
    </a>
  );
  return tooltip ? <Tooltip content={label}>{link}</Tooltip> : link;
});

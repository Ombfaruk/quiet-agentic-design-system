import { forwardRef, type AnchorHTMLAttributes, type ReactNode } from 'react';
import { Icon, type IconName } from '../../icons';
import { cx } from '../../lib/cx';

export type NavItemLevel = 0 | 1;

export interface NavItemProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Figma: Label. */
  label: ReactNode;
  /** Figma: Show icon + Icon. Level 1 items have no icon. */
  icon?: IconName;
  /** Figma: Show count + Count. */
  count?: ReactNode;
  /** Figma: Trailing slot, after the count (a badge or a shortcut). */
  trailing?: ReactNode;
  /** Figma: Level. 1 indents the item under its parent and drops the icon. */
  level?: NavItemLevel;
  /** Figma: State=selected. Sets aria-current="page". */
  selected?: boolean;
  /** Figma: Inverse. For dark sidebars. */
  inverse?: boolean;
}

/** Figma: Nav item. One row in a sidebar that opens a page. Renders a link; pass href. */
export const NavItem = forwardRef<HTMLAnchorElement, NavItemProps>(function NavItem(
  { label, icon, count, trailing, level = 0, selected = false, inverse = false, className, ...rest },
  ref,
) {
  return (
    <a
      ref={ref}
      aria-current={selected ? 'page' : undefined}
      data-state={selected ? 'selected' : 'default'}
      data-level={level}
      className={cx(
        'group flex h-nav-item-height w-full items-center gap-8 rounded-nav-item-radius border border-transparent pr-8 outline-none cursor-pointer focus-visible:shadow-focus-default',
        level === 1 ? 'pl-32' : 'pl-8',
        inverse
          ? cx('bg-surface-inverse text-text-inverse hover:bg-text-inverse/10', selected && 'bg-text-inverse/15 hover:bg-text-inverse/15')
          : cx('text-text-secondary hover:bg-surface-hover', selected && 'border-border-default bg-nav-item-selected-bg text-text-primary hover:bg-nav-item-selected-bg'),
        className,
      )}
      {...rest}
    >
      {icon && level === 0 && (
        <Icon name={icon} size={16} className={inverse ? 'text-icon-inverse' : selected ? 'text-icon-primary' : 'text-icon-secondary'} />
      )}
      <span className="min-w-0 flex-1 truncate type-body-13-medium">{label}</span>
      {(count !== undefined || trailing) && (
        <span className="flex items-center gap-4">
          {count !== undefined && <span className={cx('type-caption-12-medium', inverse ? 'text-text-inverse' : 'text-text-tertiary')}>{count}</span>}
          {trailing}
        </span>
      )}
    </a>
  );
});

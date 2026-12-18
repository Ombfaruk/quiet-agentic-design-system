import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { Icon, type IconName } from '../../icons';
import { useMenuContext } from '../menu/MenuContext';
import { cx } from '../../lib/cx';

export type MenuItemKind = 'default' | 'shortcut' | 'check' | 'submenu' | 'danger';

export interface MenuItemProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onSelect'> {
  /** Figma: Kind. */
  kind?: MenuItemKind;
  /** Figma: Label. */
  children: ReactNode;
  /** Figma: Show icon + Icon. */
  icon?: IconName;
  /** Figma: Shortcut (shortcut kind). */
  shortcut?: string;
  /** check kind: whether the item is chosen. */
  checked?: boolean;
  /** Figma: State=disabled. The item stays in the tab order of the menu but does nothing. */
  disabled?: boolean;
  /** Runs when the item is chosen. The menu closes after it unless keepOpen is set. */
  onSelect?: () => void;
  keepOpen?: boolean;
}

/** Figma: Menu item. One row in a Menu or Command palette. Use inside a Menu (role menu). */
export const MenuItem = forwardRef<HTMLButtonElement, MenuItemProps>(function MenuItem(
  { kind = 'default', children, icon, shortcut, checked = false, disabled = false, onSelect, keepOpen, className, ...rest },
  ref,
) {
  const { close } = useMenuContext();
  const danger = kind === 'danger';
  const iconColor = disabled ? 'text-text-disabled' : danger ? 'text-interactive-danger-text' : 'text-icon-secondary';
  return (
    <button
      ref={ref}
      type="button"
      role={kind === 'check' ? 'menuitemcheckbox' : 'menuitem'}
      aria-checked={kind === 'check' ? checked : undefined}
      aria-haspopup={kind === 'submenu' ? 'menu' : undefined}
      aria-disabled={disabled || undefined}
      tabIndex={-1}
      data-kind={kind}
      onClick={() => {
        if (disabled) return;
        onSelect?.();
        if (!keepOpen && kind !== 'submenu') close?.();
      }}
      className={cx(
        'flex h-32 w-full items-center gap-8 px-8 rounded-6 text-left type-body-13-regular outline-none',
        disabled
          ? 'cursor-not-allowed text-text-disabled'
          : danger
            ? 'text-interactive-danger-text hover:bg-status-critical-subtle focus-visible:bg-status-critical-subtle'
            : 'text-text-primary hover:bg-surface-hover focus-visible:bg-surface-hover',
        className,
      )}
      {...rest}
    >
      {kind === 'check' && (
        <span className="flex size-16 shrink-0 items-center justify-center">
          {checked && <Icon name="check" size={16} className={iconColor} />}
        </span>
      )}
      {icon && <Icon name={icon} size={16} className={cx('shrink-0', iconColor)} />}
      <span className="min-w-0 flex-1 truncate">{children}</span>
      {kind === 'shortcut' && shortcut && <span className="shrink-0 type-mono-12 text-text-tertiary">{shortcut}</span>}
      {kind === 'submenu' && <Icon name="chevron-right" size={14} className="shrink-0 text-icon-tertiary" />}
    </button>
  );
});

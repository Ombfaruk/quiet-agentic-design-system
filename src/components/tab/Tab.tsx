import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { Icon, type IconName } from '../../icons';
import { cx } from '../../lib/cx';

export type TabLook = 'underline' | 'pill';

export interface TabProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Figma: Label. */
  label: ReactNode;
  /** Figma: Show count + Count. */
  count?: ReactNode;
  /** Figma: Show icon + Icon. */
  icon?: IconName;
  /** Figma: Look. underline for page sections, pill for filters inside a panel. */
  look?: TabLook;
  /** Figma: State=selected. */
  selected?: boolean;
}

const looks: Record<TabLook, { box: string; label: string; count: string }> = {
  underline: {
    box: 'h-40 px-2 -mb-px border-b-2 border-transparent data-selected:border-text-primary',
    label: 'type-body-14-medium data-selected:type-body-14-semibold',
    count: 'type-body-14-regular',
  },
  pill: {
    box: 'h-28 px-10 rounded-8 hover:bg-surface-hover data-selected:bg-surface-selected',
    label: 'type-body-13-medium',
    count: 'type-caption-12-regular',
  },
};

/** Figma: Tab. One tab inside a Tab bar (role tablist). Use Tab bar unless you manage roving focus yourself. */
export const Tab = forwardRef<HTMLButtonElement, TabProps>(function Tab(
  { label, count, icon, look = 'underline', selected = false, className, type = 'button', ...rest },
  ref,
) {
  const l = looks[look];
  return (
    <button
      ref={ref}
      type={type}
      role="tab"
      aria-selected={selected}
      tabIndex={selected ? 0 : -1}
      data-state={selected ? 'selected' : 'default'}
      data-selected={selected || undefined}
      className={cx(
        'group inline-flex shrink-0 items-center gap-6 text-text-secondary outline-none cursor-pointer hover:text-text-primary focus-visible:shadow-focus-default data-selected:text-text-primary',
        l.box,
        className,
      )}
      {...rest}
    >
      {icon && <Icon name={icon} size={14} className="text-icon-secondary group-data-selected:text-icon-primary" />}
      <span data-selected={selected || undefined} className={l.label}>{label}</span>
      {count !== undefined && <span className={cx('text-text-tertiary', l.count)}>{count}</span>}
    </button>
  );
});

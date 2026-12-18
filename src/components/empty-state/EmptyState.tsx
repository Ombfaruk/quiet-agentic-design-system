import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { Icon, type IconName } from '../../icons';
import { cx } from '../../lib/cx';

export type EmptyStateSize = 'inline' | 'page';
export type EmptyStateKind = 'first-use' | 'no-results' | 'error';

export interface EmptyStateProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Figma: Size. Inline sits inside a card or table; page fills an empty screen. */
  size?: EmptyStateSize;
  /** Figma: Kind. Picks the icon and its tone. */
  kind?: EmptyStateKind;
  /** Overrides the kind's icon. */
  icon?: IconName;
  /** Figma: Title. */
  title: ReactNode;
  /** Figma: Description. */
  description?: ReactNode;
  /** Figma: actions slot. One primary Button for first use, secondary otherwise. */
  actions?: ReactNode;
}

export const emptyStateIcons: Record<EmptyStateKind, IconName> = {
  'first-use': 'inbox',
  'no-results': 'search',
  error: 'alert',
};

/** Figma: Empty state. Says why a space is empty and what to do next. */
export const EmptyState = forwardRef<HTMLDivElement, EmptyStateProps>(function EmptyState(
  { size = 'inline', kind = 'first-use', icon, title, description, actions, className, ...rest },
  ref,
) {
  const page = size === 'page';
  return (
    <div
      ref={ref}
      role={kind === 'error' ? 'alert' : undefined}
      data-kind={kind}
      data-size={size}
      className={cx(
        'flex flex-col items-center text-center',
        page ? 'gap-16 px-24 py-48' : 'gap-12 rounded-12 border border-dashed border-border-default p-24',
        className,
      )}
      {...rest}
    >
      <span
        aria-hidden="true"
        className={cx(
          'inline-flex items-center justify-center',
          page ? 'size-40 rounded-10' : 'size-32 rounded-8',
          kind === 'error' ? 'bg-status-critical-subtle text-status-critical-icon' : 'bg-status-neutral-subtle text-status-neutral-icon',
        )}
      >
        <Icon name={icon ?? emptyStateIcons[kind]} size={page ? 20 : 16} />
      </span>
      <div className="flex flex-col gap-4">
        <p className={cx('m-0 text-text-primary', page ? 'type-title-16' : 'type-body-14-semibold')}>{title}</p>
        {description && <p className="m-0 type-body-13-regular text-text-secondary">{description}</p>}
      </div>
      {actions && <div className="flex items-center gap-8">{actions}</div>}
    </div>
  );
});

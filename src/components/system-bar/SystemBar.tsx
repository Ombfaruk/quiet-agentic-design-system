import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { Icon, type IconName } from '../../icons';
import { cx } from '../../lib/cx';

export type SystemBarTone = 'neutral' | 'inverse' | 'warning' | 'critical';

export interface SystemBarProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma: Tone. */
  tone?: SystemBarTone;
  /** Figma: Message. */
  children: ReactNode;
  /** Figma: Show action + Action text. */
  actionLabel?: string;
  onAction?: () => void;
  /** Overrides the tone's icon. */
  icon?: IconName;
  /** Name of the region for screen readers. */
  label?: string;
}

export const systemBarTones: Record<SystemBarTone, { bar: string; icon: string; name: IconName }> = {
  neutral: { bar: 'bg-surface-muted text-text-primary', icon: 'text-icon-secondary', name: 'clock' },
  inverse: { bar: 'bg-surface-inverse text-text-inverse', icon: 'text-icon-inverse', name: 'eye' },
  warning: { bar: 'bg-status-warning-subtle text-status-warning-text', icon: 'text-status-warning-icon', name: 'alert' },
  critical: { bar: 'bg-status-critical-subtle text-status-critical-text', icon: 'text-status-critical-icon', name: 'error' },
};

/** Figma: System bar. A full-width strip above the app for state that covers the whole session. */
export const SystemBar = forwardRef<HTMLDivElement, SystemBarProps>(function SystemBar(
  { tone = 'neutral', children, actionLabel, onAction, icon, label = 'System message', className, ...rest },
  ref,
) {
  const t = systemBarTones[tone];
  return (
    <div
      ref={ref}
      role="region"
      aria-label={label}
      data-tone={tone}
      className={cx('flex h-36 w-full items-center justify-center gap-8 px-16 type-body-13-medium', t.bar, className)}
      {...rest}
    >
      <Icon name={icon ?? t.name} size={14} className={cx('shrink-0', t.icon)} />
      <span className="truncate">{children}</span>
      {actionLabel && (
        <button
          type="button"
          onClick={onAction}
          className="shrink-0 rounded-4 underline underline-offset-2 outline-none focus-visible:shadow-focus-default"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
});

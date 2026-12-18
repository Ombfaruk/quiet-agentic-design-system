import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { Icon, type IconName } from '../../icons';
import { IconButton } from '../icon-button/IconButton';
import { cx } from '../../lib/cx';

export type CalloutTone = 'neutral' | 'info' | 'success' | 'warning' | 'critical' | 'violet';
export type CalloutLayout = 'inline' | 'stacked';

export interface CalloutProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Figma: Tone. */
  tone?: CalloutTone;
  /** Figma: Layout. inline puts the actions on the right; stacked puts them under the text. */
  layout?: CalloutLayout;
  /** Figma: Title. */
  title?: ReactNode;
  /** Figma: Description. */
  description?: ReactNode;
  /** Figma: Show actions + Actions slot (usually secondary xs Buttons). */
  actions?: ReactNode;
  /** Figma: Dismiss. Shows a close button when set. */
  onDismiss?: () => void;
  /** Accessible name of the close button. */
  dismissLabel?: string;
}

export const calloutTones: Record<CalloutTone, { box: string; icon: string; name: IconName }> = {
  neutral: { box: 'bg-status-neutral-subtle border-status-neutral-border', icon: 'text-status-neutral-icon', name: 'info' },
  info: { box: 'bg-status-info-subtle border-status-info-border', icon: 'text-status-info-icon', name: 'info' },
  success: { box: 'bg-status-success-subtle border-status-success-border', icon: 'text-status-success-icon', name: 'success' },
  warning: { box: 'bg-status-warning-subtle border-status-warning-border', icon: 'text-status-warning-icon', name: 'alert' },
  critical: { box: 'bg-status-critical-subtle border-status-critical-border', icon: 'text-status-critical-icon', name: 'error' },
  violet: { box: 'bg-status-violet-subtle border-status-violet-border', icon: 'text-status-violet-icon', name: 'sparkles' },
};

/** Figma: Callout. A tinted message inside a page or card that stays until dismissed. */
export const Callout = forwardRef<HTMLDivElement, CalloutProps>(function Callout(
  { tone = 'info', layout = 'inline', title, description, actions, onDismiss, dismissLabel = 'Dismiss', className, ...rest },
  ref,
) {
  const t = calloutTones[tone];
  const inline = layout === 'inline';
  return (
    <div
      ref={ref}
      data-tone={tone}
      data-layout={layout}
      className={cx('flex gap-12 p-12 rounded-10 border', inline && 'items-center', t.box, className)}
      {...rest}
    >
      <Icon name={t.name} size={16} className={cx('shrink-0', t.icon, !inline && 'mt-2')} />
      <div className={cx('flex min-w-0 flex-1', inline ? 'items-center justify-between gap-12' : 'flex-col gap-10')}>
        <div className="flex min-w-0 flex-col gap-2">
          {title && <p className="type-body-13-semibold text-text-primary">{title}</p>}
          {description && <p className="type-body-13-regular text-text-secondary">{description}</p>}
        </div>
        {actions && <div className="flex shrink-0 gap-8">{actions}</div>}
      </div>
      {onDismiss && <IconButton icon="close" label={dismissLabel} variant="ghost" size="xs" className="shrink-0" onClick={onDismiss} />}
    </div>
  );
});

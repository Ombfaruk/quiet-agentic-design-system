import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { Icon, type IconName } from '../../icons';
import { cx } from '../../lib/cx';

export type TriggerKind = 'event' | 'schedule' | 'manual';

export interface TriggerPillProps extends HTMLAttributes<HTMLSpanElement> {
  /** Figma: Kind. */
  kind?: TriggerKind;
  /** Figma: Event. What starts the workflow, e.g. "Deal stage changes" or "Monday at 9 AM". */
  children: ReactNode;
  /** Figma: Lead. Defaults to "When" (event, manual) or "Every" (schedule). */
  lead?: ReactNode;
  /** Figma: Icon. Defaults to flash (event, manual) or clock (schedule). */
  icon?: IconName;
}

const defaults: Record<TriggerKind, { lead: string; icon: IconName }> = {
  event: { lead: 'When', icon: 'flash' },
  schedule: { lead: 'Every', icon: 'clock' },
  manual: { lead: 'When', icon: 'flash' },
};

/** Figma: Trigger pill. The dark pill at the top of a workflow that says what starts it. */
export const TriggerPill = forwardRef<HTMLSpanElement, TriggerPillProps>(function TriggerPill(
  { kind = 'event', children, lead, icon, className, ...rest },
  ref,
) {
  const d = defaults[kind];
  return (
    <span
      ref={ref}
      data-kind={kind}
      className={cx('inline-flex h-28 items-center gap-6 rounded-full bg-surface-inverse px-10 text-text-inverse', className)}
      {...rest}
    >
      <Icon name={icon ?? d.icon} size={14} className="text-icon-inverse" />
      <span className="type-caption-12-regular">{lead ?? d.lead}</span>
      <span className="type-caption-12-medium">{children}</span>
    </span>
  );
});

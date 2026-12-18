import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { Icon, type IconName } from '../../icons';
import { cx } from '../../lib/cx';
import { Avatar } from '../avatar/Avatar';

export type TimelineMarker = 'dot' | 'icon' | 'avatar';

export interface TimelineItemProps extends HTMLAttributes<HTMLLIElement> {
  /** Figma: Marker. */
  marker?: TimelineMarker;
  /** Icon for the icon marker. */
  icon?: IconName;
  /** Initials for the avatar marker. */
  initials?: string;
  /** Figma: Event. */
  event: ReactNode;
  /** Figma: Time. */
  time?: ReactNode;
  /** Figma: Last. Hides the rail line under the marker. */
  last?: boolean;
  /** Figma: content slot, e.g. a quoted note. Strings get the note style. */
  children?: ReactNode;
}

/** Figma: Timeline item. One event in an activity feed. Put items in an ol or ul. */
export const TimelineItem = forwardRef<HTMLLIElement, TimelineItemProps>(function TimelineItem(
  { marker = 'dot', icon = 'edit', initials = '?', event, time, last, children, className, ...rest },
  ref,
) {
  return (
    <li ref={ref} data-marker={marker} data-last={last || undefined} className={cx('flex gap-12', className)} {...rest}>
      <div aria-hidden="true" className="flex w-20 shrink-0 flex-col items-center gap-4 pt-2">
        {marker === 'dot' && (
          <span className="flex size-16 items-center justify-center">
            <span className="size-8 rounded-full bg-status-info-solid" />
          </span>
        )}
        {marker === 'icon' && (
          <span className="flex size-20 items-center justify-center rounded-full bg-surface-muted text-icon-secondary">
            <Icon name={icon} size={12} />
          </span>
        )}
        {marker === 'avatar' && <Avatar initials={initials} size={20} />}
        {!last && <span className="w-px flex-1 bg-border-default" />}
      </div>
      <div className={cx('flex min-w-0 flex-1 flex-col gap-6', !last && 'pb-16')}>
        <div className="flex items-baseline justify-between gap-12">
          <span className="type-body-13-regular text-text-secondary">{event}</span>
          {time && <span className="shrink-0 type-caption-12-regular text-text-tertiary">{time}</span>}
        </div>
        {typeof children === 'string' ? (
          <p className="m-0 rounded-8 bg-surface-muted px-12 py-10 type-body-13-regular text-text-secondary">{children}</p>
        ) : (
          children
        )}
      </div>
    </li>
  );
});

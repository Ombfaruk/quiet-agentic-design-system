import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { Icon, type IconName } from '../../icons';
import { cx } from '../../lib/cx';

export type StatTileLook = 'tinted' | 'outline' | 'bento';

export interface StatTileProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Figma: Look. */
  look?: StatTileLook;
  /** Figma: Label. */
  label: ReactNode;
  /** Leading icon in the header. */
  icon?: IconName;
  /** Figma: Value. */
  value: ReactNode;
  /** Figma: Meta. */
  meta?: ReactNode;
  /** Header action on the right, e.g. an Icon button with a menu. Shown in any look. */
  action?: ReactNode;
  /** Figma: bento body slot, e.g. a small chart. */
  children?: ReactNode;
}

const looks: Record<StatTileLook, string> = {
  tinted: 'bg-tile-bg gap-8',
  outline: 'bg-card-bg border border-card-border gap-8',
  bento: 'bg-card-bg border border-card-border gap-16',
};

/** Figma: Stat tile. A metric in its own tile, with an optional chart in bento look. */
export const StatTile = forwardRef<HTMLDivElement, StatTileProps>(function StatTile(
  { look = 'tinted', label, icon, value, meta, action, children, className, ...rest },
  ref,
) {
  return (
    <div ref={ref} data-look={look} className={cx('flex flex-col rounded-card-radius p-pad-card', looks[look], className)} {...rest}>
      <div className="flex items-center justify-between gap-8">
        <span className="flex min-w-0 items-center gap-6 type-body-13-medium text-text-secondary">
          {icon && <Icon name={icon} size={16} className="shrink-0 text-icon-secondary" />}
          <span className="truncate">{label}</span>
        </span>
        {action}
      </div>
      <div className="flex flex-col gap-4">
        <span className={cx('text-text-primary tabular-nums', look === 'bento' ? 'type-metric-28' : 'type-metric-20')}>{value}</span>
        {meta && <span className="type-caption-12-regular text-text-tertiary">{meta}</span>}
      </div>
      {children}
    </div>
  );
});

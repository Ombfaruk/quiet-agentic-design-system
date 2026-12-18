import { forwardRef, type HTMLAttributes } from 'react';
import { Icon, type IconName, type IconSize } from '../../icons';
import { cx } from '../../lib/cx';

export type IconTileTone = 'neutral' | 'info' | 'success' | 'warning' | 'caution' | 'critical' | 'violet' | 'magenta' | 'cyan' | 'teal' | 'indigo' | 'lime';
export type IconTileSize = 24 | 32 | 40;

export interface IconTileProps extends HTMLAttributes<HTMLSpanElement> {
  /** Figma: Icon. */
  icon?: IconName;
  /** Figma: Tone. */
  tone?: IconTileTone;
  /** Figma: Size. */
  size?: IconTileSize;
  /** Accessible name. Leave out when the tile is decoration next to text. */
  label?: string;
}

// Every class is written out so Tailwind can find it.
export const iconTileTones: Record<IconTileTone, string> = {
  neutral: 'bg-status-neutral-subtle text-status-neutral-icon',
  info: 'bg-status-info-subtle text-status-info-icon',
  success: 'bg-status-success-subtle text-status-success-icon',
  warning: 'bg-status-warning-subtle text-status-warning-icon',
  caution: 'bg-status-caution-subtle text-status-caution-icon',
  critical: 'bg-status-critical-subtle text-status-critical-icon',
  violet: 'bg-status-violet-subtle text-status-violet-icon',
  magenta: 'bg-status-magenta-subtle text-status-magenta-icon',
  cyan: 'bg-status-cyan-subtle text-status-cyan-icon',
  teal: 'bg-status-teal-subtle text-status-teal-icon',
  indigo: 'bg-status-indigo-subtle text-status-indigo-icon',
  lime: 'bg-status-lime-subtle text-status-lime-icon',
};

export const iconTileSizes: Record<IconTileSize, { box: string; icon: IconSize }> = {
  24: { box: 'size-24 rounded-6', icon: 14 },
  32: { box: 'size-32 rounded-8', icon: 16 },
  40: { box: 'size-40 rounded-10', icon: 20 },
};

/** Figma: Icon tile. An icon on a tinted rounded square. */
export const IconTile = forwardRef<HTMLSpanElement, IconTileProps>(function IconTile(
  { icon = 'folder', tone = 'neutral', size = 32, label, className, ...rest },
  ref,
) {
  const s = iconTileSizes[size];
  return (
    <span
      ref={ref}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      data-tone={tone}
      data-size={size}
      className={cx('inline-flex shrink-0 items-center justify-center', iconTileTones[tone], s.box, className)}
      {...rest}
    >
      <Icon name={icon} size={s.icon} />
    </span>
  );
});

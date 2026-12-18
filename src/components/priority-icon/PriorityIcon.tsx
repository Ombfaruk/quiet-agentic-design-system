import { forwardRef, type SVGAttributes } from 'react';
import { cx } from '../../lib/cx';

export type PriorityLevel = 'none' | 'low' | 'medium' | 'high' | 'urgent';
export const priorityLevels: PriorityLevel[] = ['none', 'low', 'medium', 'high', 'urgent'];

export interface PriorityIconProps extends SVGAttributes<SVGSVGElement> {
  /** Figma: Level. */
  level?: PriorityLevel;
  /** Accessible name. Defaults to "{Level} priority". Pass an empty string when a visible label sits next to it. */
  label?: string;
}

const bars = [
  { x: 2, h: 4 },
  { x: 6.5, h: 7 },
  { x: 11, h: 10 },
];
const filled: Record<Exclude<PriorityLevel, 'none' | 'urgent'>, number> = { low: 1, medium: 2, high: 3 };

/** Figma: Priority icon. Signal bars for low to high, a warning square for urgent. 16 by 16. */
export const PriorityIcon = forwardRef<SVGSVGElement, PriorityIconProps>(function PriorityIcon(
  { level = 'none', label, className, ...rest },
  ref,
) {
  const name = label ?? `${level === 'none' ? 'No' : level[0].toUpperCase() + level.slice(1)} priority`;
  return (
    <svg
      ref={ref}
      viewBox="0 0 16 16"
      width={16}
      height={16}
      role={name ? 'img' : undefined}
      aria-label={name || undefined}
      aria-hidden={name ? undefined : true}
      data-level={level}
      className={cx('shrink-0', className)}
      {...rest}
    >
      {level === 'none' && bars.map((b) => <rect key={b.x} x={b.x} y={7} width={3} height={2} rx={1} className="fill-icon-tertiary" />)}
      {level === 'urgent' && (
        <>
          <rect x={1} y={1} width={14} height={14} rx={3} className="fill-status-warning-solid" />
          <rect x={7.25} y={4} width={1.5} height={5.5} rx={0.75} className="fill-status-warning-on-solid" />
          <circle cx={8} cy={11.6} r={0.9} className="fill-status-warning-on-solid" />
        </>
      )}
      {level !== 'none' && level !== 'urgent' &&
        bars.map((b, i) => (
          <rect key={b.x} x={b.x} y={13 - b.h} width={3} height={b.h} rx={1} className={i < filled[level] ? 'fill-icon-secondary' : 'fill-surface-muted-strong'} />
        ))}
    </svg>
  );
});

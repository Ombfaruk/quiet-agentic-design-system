import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { Icon } from '../../icons';
import { cx } from '../../lib/cx';

export type MetricSize = 'sm' | 'md' | 'lg';
export type MetricDelta = 'up' | 'down' | 'none';

export interface MetricProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma: Label. */
  label: ReactNode;
  /** Figma: Value. */
  value: ReactNode;
  /** Figma: Size. */
  size?: MetricSize;
  /** Figma: Delta. Direction of the change; up is good, down is bad. */
  delta?: MetricDelta;
  /** The change itself, e.g. "+12%". */
  deltaValue?: ReactNode;
  /** Figma: Meta. A short line under the value, e.g. "vs last month". */
  meta?: ReactNode;
  /** Figma: trailing slot, e.g. a sparkline. */
  trailing?: ReactNode;
}

const sizes: Record<MetricSize, { box: string; label: string; value: string }> = {
  sm: { box: 'gap-4', label: 'type-caption-12-medium', value: 'type-metric-20' },
  md: { box: 'gap-4', label: 'type-body-13-medium', value: 'type-metric-28' },
  lg: { box: 'gap-8', label: 'type-body-13-medium', value: 'type-metric-32' },
};

/** Figma: Metric. A labelled number with an optional change and note. */
export const Metric = forwardRef<HTMLDivElement, MetricProps>(function Metric(
  { label, value, size = 'md', delta = 'none', deltaValue, meta, trailing, className, ...rest },
  ref,
) {
  const s = sizes[size];
  return (
    <div ref={ref} data-size={size} className={cx('flex flex-col', s.box, className)} {...rest}>
      <span className={cx('text-text-secondary', s.label)}>{label}</span>
      <div className="flex items-baseline gap-8">
        <span className={cx('text-text-primary tabular-nums', s.value)}>{value}</span>
        {delta !== 'none' && deltaValue != null && (
          <span
            data-delta={delta}
            className={cx('inline-flex items-center gap-2 type-caption-12-medium', delta === 'up' ? 'text-status-success-text' : 'text-status-critical-text')}
          >
            <Icon
              name="arrow-up-right"
              size={12}
              className={delta === 'up' ? 'text-status-success-icon' : 'rotate-90 text-status-critical-icon'}
            />
            <span className="sr-only">{delta === 'up' ? 'Up' : 'Down'}</span>
            {deltaValue}
          </span>
        )}
        {trailing && <span className="ml-auto self-center">{trailing}</span>}
      </div>
      {meta && <span className="type-caption-12-regular text-text-tertiary">{meta}</span>}
    </div>
  );
});

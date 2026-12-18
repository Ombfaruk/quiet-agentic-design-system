import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../lib/cx';

export type LegendShape = 'square' | 'line' | 'dot';
export type LegendSeries = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export interface LegendItemProps extends HTMLAttributes<HTMLSpanElement> {
  /** Figma: Shape. Match the mark in the chart: square for bars, line for lines, dot for points. */
  shape?: LegendShape;
  /** Figma: Series. Data color 1 to 8. */
  series?: LegendSeries;
  /** Figma: Label. */
  label: ReactNode;
  /** Figma: Value. Shown when set (Figma: Show value). */
  value?: ReactNode;
}

// Every class is written out so Tailwind can find it.
export const legendColors: Record<LegendSeries, string> = {
  1: 'bg-data-1',
  2: 'bg-data-2',
  3: 'bg-data-3',
  4: 'bg-data-4',
  5: 'bg-data-5',
  6: 'bg-data-6',
  7: 'bg-data-7',
  8: 'bg-data-8',
};

const shapes: Record<LegendShape, string> = {
  square: 'size-10 rounded-2',
  line: 'h-2 w-12 rounded-full',
  dot: 'size-8 rounded-full',
};

/** Figma: Legend item. Names one series of a chart. */
export const LegendItem = forwardRef<HTMLSpanElement, LegendItemProps>(function LegendItem(
  { shape = 'square', series = 1, label, value, className, ...rest },
  ref,
) {
  return (
    <span ref={ref} data-series={series} className={cx('inline-flex items-center gap-8', className)} {...rest}>
      <span aria-hidden="true" className={cx('shrink-0', shapes[shape], legendColors[series])} />
      <span className="type-caption-12-medium text-text-secondary">{label}</span>
      {value != null && <span className="type-caption-12-regular text-text-tertiary tabular-nums">{value}</span>}
    </span>
  );
});

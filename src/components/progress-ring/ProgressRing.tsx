import { forwardRef, type HTMLAttributes } from 'react';
import { cx } from '../../lib/cx';
import { clampPercent } from '../progress-bar/ProgressBar';

export type ProgressRingSize = 16 | 24 | 40;

export interface ProgressRingProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma: Value. 0 to 100. */
  value: number;
  /** Figma: Size. Size 40 shows the value in the middle. */
  size?: ProgressRingSize;
  /** Accessible name. */
  label?: string;
}

const strokes: Record<ProgressRingSize, number> = { 16: 2, 24: 2.5, 40: 3.5 };
const boxes: Record<ProgressRingSize, string> = { 16: 'size-16', 24: 'size-24', 40: 'size-40' };

/** Figma: Progress ring. A circle that fills clockwise and turns green at 100. */
export const ProgressRing = forwardRef<HTMLDivElement, ProgressRingProps>(function ProgressRing(
  { value, size = 24, label, className, ...rest },
  ref,
) {
  const v = clampPercent(value);
  const stroke = strokes[size];
  const r = (size - stroke) / 2;
  const length = 2 * Math.PI * r;
  return (
    <div
      ref={ref}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(v)}
      data-complete={v >= 100 || undefined}
      className={cx('relative inline-flex shrink-0 items-center justify-center', boxes[size], className)}
      {...rest}
    >
      <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} aria-hidden="true" className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={stroke} className="stroke-data-track" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={length}
          strokeDashoffset={length * (1 - v / 100)}
          className={v >= 100 ? 'stroke-status-success-solid' : 'stroke-interactive-primary'}
        />
      </svg>
      {size === 40 && <span aria-hidden="true" className="absolute type-caption-12-medium text-text-primary tabular-nums">{Math.round(v)}</span>}
    </div>
  );
});

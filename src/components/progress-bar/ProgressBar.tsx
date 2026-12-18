import { forwardRef, type HTMLAttributes } from 'react';
import { cx } from '../../lib/cx';

export type ProgressTone = 'brand' | 'success' | 'warning' | 'critical';
export type ProgressBarSize = 'sm' | 'md';

export interface ProgressBarProps extends HTMLAttributes<HTMLDivElement> {
  /** 0 to 100. */
  value: number;
  /** Figma: Tone. */
  tone?: ProgressTone;
  /** Figma: Size. */
  size?: ProgressBarSize;
  /** Accessible name. */
  label?: string;
  /** Stretch to the width of the parent instead of the fixed 240. */
  fill?: boolean;
}

// Every class is written out so Tailwind can find it.
export const progressTones: Record<ProgressTone, string> = {
  brand: 'bg-interactive-primary',
  success: 'bg-status-success-solid',
  warning: 'bg-status-warning-solid',
  critical: 'bg-status-critical-solid',
};

const sizes: Record<ProgressBarSize, string> = { sm: 'h-4', md: 'h-8' };

export const clampPercent = (v: number) => Math.min(100, Math.max(0, Number.isFinite(v) ? v : 0));

/** Figma: Progress bar. Fills the parent's width, 240 by default. */
export const ProgressBar = forwardRef<HTMLDivElement, ProgressBarProps>(function ProgressBar(
  { value, tone = 'brand', size = 'sm', label, fill = false, className, ...rest },
  ref,
) {
  const v = clampPercent(value);
  return (
    <div
      ref={ref}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(v)}
      data-tone={tone}
      className={cx(fill ? 'w-full' : 'w-progress-width', 'max-w-full overflow-hidden rounded-full bg-data-track', sizes[size], className)}
      {...rest}
    >
      <div className={cx('h-full rounded-full transition-all', progressTones[tone])} style={{ width: `${v}%` }} />
    </div>
  );
});

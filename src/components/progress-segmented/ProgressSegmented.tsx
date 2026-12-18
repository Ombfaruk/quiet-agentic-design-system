import { forwardRef, type HTMLAttributes } from 'react';
import { cx } from '../../lib/cx';

export type ProgressSegmentedTone = 'brand' | 'success';

export interface ProgressSegmentedProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma: Steps. */
  steps?: number;
  /** Figma: Done. How many segments are filled. */
  done: number;
  /** Figma: Tone. */
  tone?: ProgressSegmentedTone;
  /** Accessible name. */
  label?: string;
}

const tones: Record<ProgressSegmentedTone, string> = {
  brand: 'bg-interactive-primary',
  success: 'bg-status-success-solid',
};

/** Figma: Progress segmented. Progress through a few equal steps. */
export const ProgressSegmented = forwardRef<HTMLDivElement, ProgressSegmentedProps>(function ProgressSegmented(
  { steps = 4, done, tone = 'brand', label, className, ...rest },
  ref,
) {
  const count = Math.max(1, Math.round(steps));
  const filled = Math.min(count, Math.max(0, Math.round(done)));
  return (
    <div
      ref={ref}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={count}
      aria-valuenow={filled}
      aria-valuetext={`${filled} of ${count}`}
      data-tone={tone}
      className={cx('flex w-progress-width max-w-full gap-4', className)}
      {...rest}
    >
      {Array.from({ length: count }, (_, i) => (
        <span key={i} data-done={i < filled || undefined} className={cx('h-6 flex-1 rounded-full', i < filled ? tones[tone] : 'bg-data-track')} />
      ))}
    </div>
  );
});

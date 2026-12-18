import { forwardRef, type HTMLAttributes } from 'react';
import { cx } from '../../lib/cx';

export type CountChipTone = 'neutral' | 'brand' | 'critical' | 'inverse';
export type CountChipSize = 'sm' | 'md';

export interface CountChipProps extends HTMLAttributes<HTMLSpanElement> {
  /** Figma: Count. */
  count: number;
  /** Above this, the chip shows "{max}+". */
  max?: number;
  /** Figma: Tone. */
  tone?: CountChipTone;
  /** Figma: Size. */
  size?: CountChipSize;
}

// Every class is written out so Tailwind can find it.
export const countChipTones: Record<CountChipTone, string> = {
  neutral: 'bg-surface-muted-strong text-text-secondary',
  brand: 'bg-interactive-primary text-interactive-on-primary',
  critical: 'bg-status-critical-solid text-status-critical-on-solid',
  inverse: 'bg-surface-inverse text-text-inverse',
};

export const countChipSizes: Record<CountChipSize, string> = {
  sm: 'h-16 min-w-16 px-4 rounded-8 type-micro-10-medium',
  md: 'h-20 min-w-20 px-6 rounded-10 type-label-11-medium',
};

/** Figma: Count chip. A small number, such as unread items next to a nav label. */
export const CountChip = forwardRef<HTMLSpanElement, CountChipProps>(function CountChip(
  { count, max = 99, tone = 'neutral', size = 'md', className, ...rest },
  ref,
) {
  return (
    <span
      ref={ref}
      data-tone={tone}
      className={cx('inline-flex shrink-0 items-center justify-center tabular-nums', countChipTones[tone], countChipSizes[size], className)}
      {...rest}
    >
      {count > max ? `${max}+` : count}
    </span>
  );
});

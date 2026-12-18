import { forwardRef, type SVGProps } from 'react';
import { cx } from '../../lib/cx';

export type SpinnerSize = 12 | 16 | 20 | 24;
export type SpinnerTone = 'default' | 'inverse' | 'brand';

export interface SpinnerProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  /** Figma: Size. */
  size?: SpinnerSize;
  /** Figma: Tone. */
  tone?: SpinnerTone;
  /** Accessible name. */
  label?: string;
}

export const spinnerTones: Record<SpinnerTone, { track: string; arc: string }> = {
  default: { track: 'stroke-border-default', arc: 'stroke-icon-primary' },
  inverse: { track: 'stroke-border-inverse', arc: 'stroke-icon-inverse' },
  brand: { track: 'stroke-border-default', arc: 'stroke-interactive-primary' },
};

/** Figma: Spinner. A track with a 3/4 arc that turns. Stops turning when the user asks for reduced motion. */
export const Spinner = forwardRef<SVGSVGElement, SpinnerProps>(function Spinner(
  { size = 16, tone = 'default', label = 'Loading', className, ...rest },
  ref,
) {
  // Stroke weight follows Figma: 1.5 up to 16, 2 above.
  const sw = size <= 16 ? 1.5 : 2;
  const r = (size - sw) / 2;
  const c = size / 2;
  const len = 2 * Math.PI * r;
  const t = spinnerTones[tone];
  return (
    <svg
      ref={ref}
      role="status"
      aria-label={label}
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      fill="none"
      data-tone={tone}
      className={cx('shrink-0 animate-spin motion-reduce:animate-none', className)}
      {...rest}
    >
      <circle cx={c} cy={c} r={r} strokeWidth={sw} className={t.track} />
      <circle
        cx={c}
        cy={c}
        r={r}
        strokeWidth={sw}
        strokeLinecap="round"
        strokeDasharray={`${len * 0.75} ${len}`}
        transform={`rotate(-90 ${c} ${c})`}
        className={t.arc}
      />
    </svg>
  );
});

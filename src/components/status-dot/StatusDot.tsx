import { forwardRef, type HTMLAttributes } from 'react';
import { cx } from '../../lib/cx';

export type StatusDotTone = 'neutral' | 'info' | 'success' | 'warning' | 'caution' | 'critical' | 'violet' | 'magenta' | 'cyan' | 'teal' | 'indigo' | 'lime';
export type StatusDotSize = 6 | 8;

export interface StatusDotProps extends HTMLAttributes<HTMLSpanElement> {
  /** Figma: Tone. */
  tone?: StatusDotTone;
  /** Figma: Size. */
  size?: StatusDotSize;
  /** Accessible name. Leave out when a text label sits next to the dot. */
  label?: string;
}

// Every class is written out so Tailwind can find it.
export const statusDotTones: Record<StatusDotTone, string> = {
  neutral: 'bg-status-neutral-solid',
  info: 'bg-status-info-solid',
  success: 'bg-status-success-solid',
  warning: 'bg-status-warning-solid',
  caution: 'bg-status-caution-solid',
  critical: 'bg-status-critical-solid',
  violet: 'bg-status-violet-solid',
  magenta: 'bg-status-magenta-solid',
  cyan: 'bg-status-cyan-solid',
  teal: 'bg-status-teal-solid',
  indigo: 'bg-status-indigo-solid',
  lime: 'bg-status-lime-solid',
};

/** Figma: Status dot. A small solid circle for state. */
export const StatusDot = forwardRef<HTMLSpanElement, StatusDotProps>(function StatusDot(
  { tone = 'neutral', size = 8, label, className, ...rest },
  ref,
) {
  return (
    <span
      ref={ref}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      data-tone={tone}
      className={cx('inline-block shrink-0 rounded-full', size === 6 ? 'size-6' : 'size-8', statusDotTones[tone], className)}
      {...rest}
    />
  );
});

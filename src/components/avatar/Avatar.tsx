import { forwardRef, type HTMLAttributes } from 'react';
import { cx } from '../../lib/cx';

export type AvatarTone = 'neutral' | 'info' | 'violet' | 'magenta' | 'teal' | 'lime';
export type AvatarSize = 20 | 24 | 32 | 40;

export interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
  /** Figma: Initials. One or two letters. */
  initials: string;
  /** Full name, read by screen readers. Defaults to the initials. */
  name?: string;
  /** Figma: Tone. */
  tone?: AvatarTone;
  /** Figma: Size. */
  size?: AvatarSize;
}

// Every class is written out so Tailwind can find it.
export const avatarTones: Record<AvatarTone, string> = {
  neutral: 'bg-status-neutral-subtle text-status-neutral-text',
  info: 'bg-status-info-subtle text-status-info-text',
  violet: 'bg-status-violet-subtle text-status-violet-text',
  magenta: 'bg-status-magenta-subtle text-status-magenta-text',
  teal: 'bg-status-teal-subtle text-status-teal-text',
  lime: 'bg-status-lime-subtle text-status-lime-text',
};

export const avatarSizes: Record<AvatarSize, string> = {
  20: 'size-20 type-micro-10-medium',
  24: 'size-24 type-label-11-medium',
  32: 'size-32 type-body-13-medium',
  40: 'size-40 type-body-14-medium',
};

/** Figma: Avatar. A person's initials in a tinted circle. */
export const Avatar = forwardRef<HTMLSpanElement, AvatarProps>(function Avatar(
  { initials, name, tone = 'neutral', size = 24, className, ...rest },
  ref,
) {
  return (
    <span
      ref={ref}
      role="img"
      aria-label={name ?? initials}
      data-tone={tone}
      data-size={size}
      className={cx(
        'inline-flex shrink-0 items-center justify-center rounded-full border border-border-subtle select-none data-grouped:border-surface-sheet',
        avatarTones[tone],
        avatarSizes[size],
        className,
      )}
      {...rest}
    >
      <span aria-hidden="true">{initials.slice(0, 2).toUpperCase()}</span>
    </span>
  );
});

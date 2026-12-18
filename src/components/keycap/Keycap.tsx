import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../lib/cx';

export type KeycapSize = 'sm' | 'md';
export type KeycapTone = 'default' | 'inverse';

export interface KeycapProps extends HTMLAttributes<HTMLElement> {
  /** Figma: Key. */
  children: ReactNode;
  /** Figma: Size. */
  size?: KeycapSize;
  /** Figma: Tone. Use inverse on dark surfaces like tooltips. */
  tone?: KeycapTone;
}

export const keycapSizes: Record<KeycapSize, string> = {
  sm: 'h-18 min-w-18 px-4 type-label-11-medium',
  md: 'h-20 min-w-20 px-6 type-caption-12-medium',
};

export const keycapTones: Record<KeycapTone, string> = {
  default: 'bg-surface-sheet border border-border-default text-text-secondary',
  inverse: 'bg-surface-inverse-muted text-text-inverse',
};

/** Figma: Keycap. One keyboard key, for shortcuts. */
export const Keycap = forwardRef<HTMLElement, KeycapProps>(function Keycap(
  { children, size = 'sm', tone = 'default', className, ...rest },
  ref,
) {
  return (
    <kbd
      ref={ref}
      data-tone={tone}
      className={cx('inline-flex shrink-0 items-center justify-center rounded-4 font-body', keycapSizes[size], keycapTones[tone], className)}
      {...rest}
    >
      {children}
    </kbd>
  );
});

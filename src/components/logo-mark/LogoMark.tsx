import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../lib/cx';

export type LogoMarkSize = 20 | 24 | 32;
export type LogoMarkStyle = 'solid' | 'outline';

export interface LogoMarkProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'style'> {
  /** Figma: Mark (slot). A letter or a small SVG. */
  children?: ReactNode;
  /** Figma: Size. */
  size?: LogoMarkSize;
  /** Figma: Style. */
  look?: LogoMarkStyle;
  /** Accessible name, e.g. the product name. */
  label?: string;
}

export const logoMarkSizes: Record<LogoMarkSize, string> = {
  20: 'size-20 rounded-6 type-label-11-medium',
  24: 'size-24 rounded-6 type-caption-12-semibold',
  32: 'size-32 rounded-8 type-title-16',
};

export const logoMarkLooks: Record<LogoMarkStyle, string> = {
  solid: 'bg-interactive-primary text-interactive-on-primary',
  outline: 'bg-surface-sheet border border-border-default text-text-primary',
};

/** Figma: Logo mark. A product's mark on a rounded square. */
export const LogoMark = forwardRef<HTMLSpanElement, LogoMarkProps>(function LogoMark(
  { children = 'A', size = 24, look = 'solid', label, className, ...rest },
  ref,
) {
  return (
    <span
      ref={ref}
      role={label ? 'img' : undefined}
      aria-label={label}
      data-look={look}
      className={cx('inline-flex shrink-0 items-center justify-center overflow-hidden select-none', logoMarkSizes[size], logoMarkLooks[look], className)}
      {...rest}
    >
      {label ? <span aria-hidden="true">{children}</span> : children}
    </span>
  );
});

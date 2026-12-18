import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../lib/cx';

export type DividerOrientation = 'horizontal' | 'vertical';
export type DividerStyle = 'default' | 'subtle';

export interface DividerProps extends Omit<HTMLAttributes<HTMLDivElement>, 'style'> {
  /** Figma: Orientation. */
  orientation?: DividerOrientation;
  /** Figma: Style. */
  look?: DividerStyle;
  /** Figma: Label + Label text. Horizontal only. */
  label?: ReactNode;
}

export const dividerLooks: Record<DividerStyle, string> = {
  default: 'bg-border-default',
  subtle: 'bg-border-subtle',
};

/** Figma: Divider. A hairline rule, optionally with a centered label. */
export const Divider = forwardRef<HTMLDivElement, DividerProps>(function Divider(
  { orientation = 'horizontal', look = 'default', label, className, ...rest },
  ref,
) {
  const line = dividerLooks[look];
  if (orientation === 'vertical') {
    return <div ref={ref} role="separator" aria-orientation="vertical" className={cx('w-px self-stretch shrink-0', line, className)} {...rest} />;
  }
  if (label) {
    return (
      <div ref={ref} role="separator" className={cx('flex items-center gap-12', className)} {...rest}>
        <span className={cx('h-px flex-1', line)} />
        <span className="type-caption-12-regular text-text-tertiary">{label}</span>
        <span className={cx('h-px flex-1', line)} />
      </div>
    );
  }
  return <div ref={ref} role="separator" className={cx('h-px w-full shrink-0', line, className)} {...rest} />;
});

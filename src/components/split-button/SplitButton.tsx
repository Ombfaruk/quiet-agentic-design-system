import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { Icon } from '../../icons';
import { cx } from '../../lib/cx';
import { controlBase } from '../button/Button';

export type SplitButtonVariant = 'primary' | 'secondary';
export type SplitButtonSize = 'sm' | 'md';

export interface SplitButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** Figma: Label. */
  children: ReactNode;
  /** Figma: Variant. */
  variant?: SplitButtonVariant;
  /** Figma: Size. */
  size?: SplitButtonSize;
  /** Called by the chevron part. Open your Menu from here. */
  onMenuClick?: ButtonHTMLAttributes<HTMLButtonElement>['onClick'];
  /** Accessible name of the chevron part. */
  menuLabel?: string;
}

export const splitButtonVariants: Record<SplitButtonVariant, { box: string; part: string; sep: string }> = {
  primary: { box: 'bg-button-primary-bg text-button-primary-fg shadow-elevation-xs', part: 'enabled:hover:bg-button-primary-bg-hover', sep: 'bg-border-inverse' },
  secondary: { box: 'bg-button-secondary-bg border border-button-secondary-border text-text-primary shadow-elevation-xs', part: 'enabled:hover:bg-interactive-secondary-hover', sep: 'bg-border-default' },
};

const sizes: Record<SplitButtonSize, { box: string; main: string; menu: string }> = {
  sm: { box: 'h-control-sm rounded-button-radius-sm type-body-13-medium', main: 'px-control-pad-sm', menu: 'w-control-sm' },
  md: { box: 'h-control-md rounded-button-radius type-body-13-medium', main: 'px-control-pad-md', menu: 'w-control-md' },
};

/** Figma: Split button. A main action with a chevron for related actions. */
export const SplitButton = forwardRef<HTMLButtonElement, SplitButtonProps>(function SplitButton(
  { children, variant = 'primary', size = 'md', onMenuClick, menuLabel = 'More options', disabled, className, ...rest },
  ref,
) {
  const v = splitButtonVariants[variant];
  const s = sizes[size];
  const part = cx(controlBase, 'h-full rounded-none bg-transparent', v.part);
  return (
    <div role="group" data-variant={variant} className={cx('inline-flex items-stretch overflow-hidden', v.box, s.box, disabled && 'bg-interactive-disabled text-text-disabled shadow-none border-transparent', className)}>
      <button ref={ref} type="button" disabled={disabled} className={cx(part, s.main)} {...rest}>{children}</button>
      <span aria-hidden="true" className={cx('w-px self-stretch', v.sep)} />
      <button type="button" disabled={disabled} aria-label={menuLabel} aria-haspopup="menu" onClick={onMenuClick} className={cx(part, s.menu)}>
        <Icon name="chevron-down" size={14} />
      </button>
    </div>
  );
});

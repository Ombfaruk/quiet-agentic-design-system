import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { Slot } from '@radix-ui/react-slot';
import { Icon, type IconName, type IconSize } from '../../icons';
import { cx } from '../../lib/cx';

export type ButtonVariant = 'primary' | 'secondary' | 'soft' | 'ghost' | 'danger' | 'danger-outline' | 'inverse';
export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Figma: Variant. */
  variant?: ButtonVariant;
  /** Figma: Size. Height and padding follow the density mode. */
  size?: ButtonSize;
  /** Figma: Icon left + Left icon. */
  leftIcon?: IconName;
  /** Figma: Icon right + Right icon. */
  rightIcon?: IconName;
  /** Render the child element (for example a link) with button styles. */
  asChild?: boolean;
  /** Figma: Label. */
  children?: ReactNode;
}

export const buttonSizes: Record<ButtonSize, { className: string; icon: IconSize }> = {
  xs: { className: 'h-control-xs px-control-pad-xs gap-4 rounded-button-radius-sm type-caption-12-medium', icon: 14 },
  sm: { className: 'h-control-sm px-control-pad-sm gap-6 rounded-button-radius-sm type-body-13-medium', icon: 14 },
  md: { className: 'h-control-md px-control-pad-md gap-6 rounded-button-radius type-body-13-medium', icon: 16 },
  lg: { className: 'h-control-lg px-control-pad-lg gap-8 rounded-button-radius type-body-14-medium', icon: 16 },
  xl: { className: 'h-control-xl px-control-pad-lg gap-8 rounded-button-radius type-body-14-medium', icon: 18 },
};

export const buttonVariants: Record<ButtonVariant, string> = {
  primary: 'bg-button-primary-bg text-button-primary-fg shadow-elevation-xs enabled:hover:bg-button-primary-bg-hover',
  secondary:
    'bg-button-secondary-bg border border-button-secondary-border text-text-primary shadow-elevation-xs enabled:hover:bg-interactive-secondary-hover',
  soft: 'bg-interactive-soft text-text-primary enabled:hover:bg-interactive-soft-hover',
  ghost: 'bg-transparent text-text-secondary enabled:hover:bg-interactive-ghost-hover disabled:bg-transparent',
  danger: 'bg-interactive-danger text-interactive-on-danger shadow-elevation-xs enabled:hover:bg-interactive-danger-hover',
  'danger-outline':
    'bg-surface-sheet border border-interactive-danger-border text-interactive-danger-text enabled:hover:bg-status-critical-subtle',
  inverse: 'bg-surface-inverse text-text-inverse enabled:hover:bg-text-secondary',
};

/** Shared by Button and IconButton: layout, focus ring and disabled look. */
export const controlBase =
  'inline-flex shrink-0 items-center justify-center whitespace-nowrap select-none cursor-pointer outline-none ' +
  'focus-visible:shadow-focus-default disabled:cursor-not-allowed disabled:bg-interactive-disabled disabled:text-text-disabled ' +
  'disabled:shadow-none disabled:border-transparent';

/** Button. Hover and focus come from CSS, so there is no state prop. */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'primary', size = 'md', leftIcon, rightIcon, asChild, className, children, type, ...rest },
  ref,
) {
  const s = buttonSizes[size];
  const Comp = asChild ? Slot : 'button';
  return (
    <Comp
      ref={ref}
      type={asChild ? undefined : (type ?? 'button')}
      data-variant={variant}
      data-size={size}
      className={cx(controlBase, s.className, buttonVariants[variant], className)}
      {...rest}
    >
      {asChild ? (
        children
      ) : (
        <>
          {leftIcon && <Icon name={leftIcon} size={s.icon} />}
          {children}
          {rightIcon && <Icon name={rightIcon} size={s.icon} />}
        </>
      )}
    </Comp>
  );
});

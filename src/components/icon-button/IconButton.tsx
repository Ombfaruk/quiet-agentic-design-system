import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { Icon, type IconName, type IconSize } from '../../icons';
import { controlBase, buttonVariants, type ButtonSize } from '../button/Button';
import { cx } from '../../lib/cx';

export type IconButtonVariant = 'primary' | 'secondary' | 'soft' | 'ghost' | 'danger-outline' | 'inverse';

export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** Figma: Icon. */
  icon: IconName;
  /** Accessible name, read by screen readers (there is no visible label). */
  label: string;
  /** Figma: Variant. */
  variant?: IconButtonVariant;
  /** Figma: Size. Width equals height. */
  size?: ButtonSize;
}

const sizes: Record<ButtonSize, { className: string; icon: IconSize }> = {
  xs: { className: 'size-control-xs rounded-button-radius-sm', icon: 14 },
  sm: { className: 'size-control-sm rounded-button-radius-sm', icon: 14 },
  md: { className: 'size-control-md rounded-button-radius', icon: 16 },
  lg: { className: 'size-control-lg rounded-button-radius', icon: 16 },
  xl: { className: 'size-control-xl rounded-button-radius', icon: 18 },
};

const iconColor: Record<IconButtonVariant, string> = {
  primary: 'text-button-primary-fg',
  secondary: 'text-icon-secondary',
  soft: 'text-icon-secondary',
  ghost: 'text-icon-secondary',
  'danger-outline': 'text-interactive-danger-text',
  inverse: 'text-text-inverse',
};

/** Square button with one icon. */
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { icon, label, variant = 'ghost', size = 'md', className, type, title, ...rest },
  ref,
) {
  const s = sizes[size];
  return (
    <button
      ref={ref}
      type={type ?? 'button'}
      aria-label={label}
      title={title ?? label}
      data-variant={variant}
      data-size={size}
      className={cx(controlBase, s.className, buttonVariants[variant], iconColor[variant], className)}
      {...rest}
    >
      <Icon name={icon} size={s.icon} />
    </button>
  );
});

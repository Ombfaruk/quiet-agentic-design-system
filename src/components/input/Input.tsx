import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react';
import { Icon, type IconName } from '../../icons';
import { cx } from '../../lib/cx';

export type InputSize = 'sm' | 'md' | 'lg';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Figma: Size. */
  size?: InputSize;
  /** Figma: Leading icon + Icon. Leave empty for no icon. */
  leadingIcon?: IconName;
  /** Figma: Show trailing + Trailing slot (hint text, a button, a badge…). */
  trailing?: ReactNode;
  /** Figma: State=error. Also sets aria-invalid. */
  invalid?: boolean;
  /** Class for the outer field box (the input element gets `className`). */
  fieldClassName?: string;
}

const sizes: Record<InputSize, string> = {
  sm: 'h-control-sm type-body-13-regular',
  md: 'h-input-height type-body-13-regular',
  lg: 'h-control-lg type-body-14-regular',
};

/** Text field. Hover and focus are CSS; error and disabled come from props. */
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { size = 'md', leadingIcon, trailing, invalid, disabled, className, fieldClassName, ...rest },
  ref,
) {
  return (
    <div
      data-size={size}
      data-invalid={invalid || undefined}
      data-disabled={disabled || undefined}
      className={cx(
        'group flex w-full items-center gap-8 px-input-pad-x rounded-input-radius bg-input-bg border border-input-border shadow-elevation-xs text-text-primary',
        'hover:border-border-strong focus-within:border-input-border-focus focus-within:shadow-focus-default',
        'data-invalid:border-status-critical-border data-invalid:shadow-focus-critical data-invalid:hover:border-status-critical-border',
        'data-disabled:bg-surface-muted data-disabled:border-border-subtle data-disabled:shadow-none data-disabled:text-text-disabled',
        sizes[size],
        fieldClassName,
      )}
    >
      {leadingIcon && (
        <Icon name={leadingIcon} size={16} className="shrink-0 text-icon-tertiary group-data-disabled:text-text-disabled" />
      )}
      <input
        ref={ref}
        disabled={disabled}
        aria-invalid={invalid || undefined}
        className={cx(
          'min-w-0 flex-1 bg-transparent outline-none placeholder:text-text-tertiary disabled:cursor-not-allowed disabled:placeholder:text-text-disabled',
          className,
        )}
        {...rest}
      />
      {trailing !== undefined && trailing !== null && (
        <span className="shrink-0 type-caption-12-regular text-text-tertiary">{trailing}</span>
      )}
    </div>
  );
});

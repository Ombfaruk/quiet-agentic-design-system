import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { Icon } from '../../icons';
import { cx } from '../../lib/cx';

export type CheckboxValue = 'off' | 'on' | 'mixed';

export interface CheckboxProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'value' | 'onChange'> {
  /** Figma: Value. */
  value: CheckboxValue;
  /** Called with the next value: mixed and off go to on, on goes to off. */
  onChange?: (next: 'on' | 'off') => void;
}

/** Figma: Checkbox. Off, on or mixed. Name it with a label or aria-label. */
export const Checkbox = forwardRef<HTMLButtonElement, CheckboxProps>(function Checkbox(
  { value, onChange, disabled, className, ...rest },
  ref,
) {
  const checked = value === 'mixed' ? 'mixed' : value === 'on';
  return (
    <button
      ref={ref}
      type="button"
      role="checkbox"
      aria-checked={checked}
      disabled={disabled}
      data-value={value}
      onClick={() => onChange?.(value === 'on' ? 'off' : 'on')}
      className={cx(
        'inline-flex size-16 shrink-0 items-center justify-center rounded-4 border outline-none cursor-pointer focus-visible:shadow-focus-default',
        value === 'off' ? 'bg-surface-sheet border-border-strong hover:border-text-tertiary' : 'bg-interactive-primary border-transparent text-interactive-on-primary',
        'disabled:cursor-not-allowed disabled:bg-interactive-disabled disabled:border-border-subtle disabled:text-text-disabled',
        className,
      )}
      {...rest}
    >
      {value !== 'off' && <Icon name={value === 'on' ? 'check' : 'minus'} size={12} strokeWidth={2} />}
    </button>
  );
});

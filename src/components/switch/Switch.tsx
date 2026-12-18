import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { cx } from '../../lib/cx';

export type SwitchSize = 'sm' | 'md';

export interface SwitchProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> {
  /** Figma: Value. */
  checked: boolean;
  onChange?: (checked: boolean) => void;
  /** Figma: Size. */
  size?: SwitchSize;
}

const sizes: Record<SwitchSize, { track: string; knob: string; on: string }> = {
  sm: { track: 'h-14 w-24', knob: 'size-10', on: 'translate-x-10' },
  md: { track: 'h-18 w-32', knob: 'size-14', on: 'translate-x-14' },
};

/** Figma: Switch. An instant on/off setting. */
export const Switch = forwardRef<HTMLButtonElement, SwitchProps>(function Switch(
  { checked, onChange, size = 'md', disabled, className, ...rest },
  ref,
) {
  const s = sizes[size];
  return (
    <button
      ref={ref}
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onChange?.(!checked)}
      className={cx(
        'inline-flex shrink-0 items-center rounded-full p-2 outline-none cursor-pointer transition-colors focus-visible:shadow-focus-default',
        checked ? 'bg-interactive-primary' : 'bg-surface-muted-strong',
        'disabled:cursor-not-allowed disabled:opacity-50',
        s.track,
        className,
      )}
      {...rest}
    >
      <span aria-hidden="true" className={cx('rounded-full bg-surface-sheet shadow-elevation-xs transition-transform motion-reduce:transition-none', s.knob, checked && s.on)} />
    </button>
  );
});

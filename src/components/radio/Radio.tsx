import { forwardRef, type InputHTMLAttributes } from 'react';
import { cx } from '../../lib/cx';

export type RadioProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'>;

/** Figma: Radio. A native radio input, styled. Group radios by name inside a fieldset or role="radiogroup". */
export const Radio = forwardRef<HTMLInputElement, RadioProps>(function Radio({ className, ...rest }, ref) {
  return (
    <input
      ref={ref}
      type="radio"
      className={cx(
        'peer relative size-16 shrink-0 appearance-none rounded-full border border-border-strong bg-surface-sheet outline-none cursor-pointer',
        'hover:border-text-tertiary focus-visible:shadow-focus-default',
        'checked:border-transparent checked:bg-interactive-primary',
        "after:absolute after:inset-0 after:m-auto after:size-6 after:rounded-full after:bg-interactive-on-primary after:opacity-0 after:content-[''] checked:after:opacity-100", // raw-value-ok: empty content string
        'disabled:cursor-not-allowed disabled:bg-interactive-disabled disabled:border-border-subtle',
        className,
      )}
      {...rest}
    />
  );
});

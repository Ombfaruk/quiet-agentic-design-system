import { forwardRef, useId, type HTMLAttributes, type ReactElement, type ReactNode } from 'react';
import { cloneElement } from 'react';
import { cx } from '../../lib/cx';

export interface ChoiceRowProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma: Control slot. A Checkbox, Radio or Switch. */
  control: ReactElement<{ id?: string; 'aria-labelledby'?: string; 'aria-describedby'?: string }>;
  /** Figma: Label. */
  label: ReactNode;
  /** Figma: Description. */
  description?: ReactNode;
  /** Figma: Control=left|right. */
  controlSide?: 'left' | 'right';
}

/** Figma: Choice row. A control with its label and an optional description. Clicking the text works the control. */
export const ChoiceRow = forwardRef<HTMLDivElement, ChoiceRowProps>(function ChoiceRow(
  { control, label, description, controlSide = 'left', className, ...rest },
  ref,
) {
  const id = useId();
  const ctrl = cloneElement(control, { id: id + 'c', 'aria-labelledby': id + 'l', 'aria-describedby': description ? id + 'd' : undefined });
  return (
    <div ref={ref} className={cx('flex items-start gap-10', controlSide === 'right' && 'flex-row-reverse justify-between', className)} {...rest}>
      <span className="flex h-20 items-center">{ctrl}</span>
      <label htmlFor={id + 'c'} className="flex min-w-0 flex-col cursor-pointer">
        <span id={id + 'l'} className="type-body-13-medium text-text-primary">{label}</span>
        {description && <span id={id + 'd'} className="type-caption-12-regular text-text-secondary">{description}</span>}
      </label>
    </div>
  );
});

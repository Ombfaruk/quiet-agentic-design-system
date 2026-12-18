import { cloneElement, forwardRef, useId, type HTMLAttributes, type ReactElement, type ReactNode } from 'react';
import { Icon } from '../../icons';
import { cx } from '../../lib/cx';

export interface FieldProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma: Label. */
  label: ReactNode;
  /** Figma: Meta, e.g. "Required" or "Optional". */
  meta?: ReactNode;
  /** Figma: Show hint + Hint. Shown in red with an icon when \`error\` is set. */
  hint?: ReactNode;
  /** Figma: State=error. Passes \`invalid\` to the control. */
  error?: boolean;
  /** Figma: Layout. */
  layout?: 'stacked' | 'inline';
  /** Figma: Control slot. Input, Select, Textarea… */
  children: ReactElement<{ id?: string; invalid?: boolean; 'aria-describedby'?: string }>;
}

/** Figma: Field. Label, control and hint wired together for screen readers. */
export const Field = forwardRef<HTMLDivElement, FieldProps>(function Field(
  { label, meta, hint, error, layout = 'stacked', children, className, ...rest },
  ref,
) {
  const id = useId();
  const control = cloneElement(children, { id: id + 'c', invalid: error || undefined, 'aria-describedby': hint ? id + 'h' : undefined });
  return (
    <div ref={ref} data-layout={layout} className={cx(layout === 'stacked' ? 'flex flex-col gap-6' : 'grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)] items-start gap-x-16 gap-y-6', className)} {...rest}> {/* raw-value-ok: grid template */}
      <div className={cx('flex items-baseline justify-between gap-8', layout === 'inline' && 'pt-6')}>
        <label htmlFor={id + 'c'} className="type-body-13-medium text-text-primary">{label}</label>
        {meta && <span className="type-caption-12-regular text-text-tertiary">{meta}</span>}
      </div>
      <div className="flex flex-col gap-6">
        {control}
        {hint && (
          <p id={id + 'h'} className={cx('flex items-center gap-6 type-caption-12-regular', error ? 'text-status-critical-text' : 'text-text-secondary')}>
            {error && <Icon name="alert" size={14} />}
            {hint}
          </p>
        )}
      </div>
    </div>
  );
});

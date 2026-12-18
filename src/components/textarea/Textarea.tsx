import { forwardRef, useState, type ReactNode, type TextareaHTMLAttributes } from 'react';
import { cx } from '../../lib/cx';

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** Figma: Show footer + Footer slot (tools on the left). */
  footer?: ReactNode;
  /** Shows "n / max" on the right of the footer when maxLength is set. */
  showCount?: boolean;
  /** Figma: State=error. */
  invalid?: boolean;
  /** Class for the outer box. */
  fieldClassName?: string;
}

/** Figma: Textarea. Multi-line text with an optional footer for tools and a count. */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { footer, showCount, invalid, disabled, maxLength, className, fieldClassName, onChange, value, defaultValue, ...rest },
  ref,
) {
  const [len, setLen] = useState(String(value ?? defaultValue ?? '').length);
  const count = showCount && maxLength !== undefined;
  return (
    <div
      data-invalid={invalid || undefined}
      data-disabled={disabled || undefined}
      className={cx(
        'flex w-full flex-col gap-8 px-input-pad-x py-8 rounded-input-radius bg-input-bg border border-input-border text-text-primary',
        'hover:border-border-strong focus-within:border-input-border-focus focus-within:shadow-focus-default',
        'data-invalid:border-status-critical-border data-invalid:shadow-focus-critical',
        'data-disabled:bg-surface-muted data-disabled:border-border-subtle data-disabled:text-text-disabled',
        fieldClassName,
      )}
    >
      <textarea
        ref={ref}
        rows={3}
        disabled={disabled}
        maxLength={maxLength}
        aria-invalid={invalid || undefined}
        value={value}
        defaultValue={defaultValue}
        onChange={(e) => { setLen(e.target.value.length); onChange?.(e); }}
        className={cx('min-h-48 w-full resize-y bg-transparent type-body-13-regular outline-none placeholder:text-text-tertiary disabled:cursor-not-allowed', className)}
        {...rest}
      />
      {(footer || count) && (
        <div className="flex items-center justify-between gap-8 text-icon-tertiary">
          <div className="flex items-center gap-8">{footer}</div>
          {count && <span className="type-caption-12-regular text-text-tertiary" aria-live="polite">{len} / {maxLength}</span>}
        </div>
      )}
    </div>
  );
});

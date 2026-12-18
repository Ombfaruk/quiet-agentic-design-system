import { forwardRef, type InputHTMLAttributes } from 'react';
import { cx } from '../../lib/cx';

export interface SliderProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'value' | 'onChange'> {
  value: number;
  onChange?: (value: number) => void;
  min?: number;
  max?: number;
  /** Figma: Label=true. Shows the value on the right. */
  showValue?: boolean;
  /** Formats the shown value. Default: "60%". */
  format?: (value: number) => string;
}

/** Figma: Slider. A native range input under a drawn rail, fill and knob. */
export const Slider = forwardRef<HTMLInputElement, SliderProps>(function Slider(
  { value, onChange, min = 0, max = 100, showValue = true, format = (v) => `${v}%`, disabled, className, ...rest },
  ref,
) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div data-disabled={disabled || undefined} className={cx('flex w-full items-center gap-12 data-disabled:opacity-50', className)}>
      <div className="relative flex h-16 flex-1 items-center">
        <span className="absolute inset-x-0 h-4 rounded-full bg-surface-muted-strong" />
        <span className="absolute left-0 h-4 rounded-full bg-interactive-primary" style={{ width: `${pct}%` }} />
        <span className="pointer-events-none absolute size-16 -translate-x-1/2 rounded-full border border-border-default bg-surface-sheet shadow-elevation-xs peer-focus-visible:shadow-focus-default" style={{ left: `${pct}%` }} />
        <input
          ref={ref}
          type="range"
          min={min}
          max={max}
          value={value}
          disabled={disabled}
          aria-valuetext={format(value)}
          onChange={(e) => onChange?.(Number(e.target.value))}
          className="peer absolute inset-0 w-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
          {...rest}
        />
      </div>
      {showValue && <span className="min-w-32 text-right type-body-13-medium text-text-primary tabular-nums">{format(value)}</span>}
    </div>
  );
});

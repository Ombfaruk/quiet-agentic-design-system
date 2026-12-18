import { forwardRef, useRef, type HTMLAttributes, type KeyboardEvent, type ReactNode } from 'react';
import { Icon, type IconName } from '../../icons';
import { cx } from '../../lib/cx';

export type SegmentedControlSize = 'sm' | 'md';

export interface SegmentOption {
  value: string;
  /** Figma Segment: Label. */
  label: ReactNode;
  /** Figma Segment: Show icon + Icon. */
  icon?: IconName;
  /** Figma Segment: Show count + Count. */
  count?: ReactNode;
}

export interface SegmentedControlProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  options: SegmentOption[];
  value: string;
  onChange: (value: string) => void;
  /** Figma: Size. */
  size?: SegmentedControlSize;
  /** Accessible name for the group. */
  label: string;
}

const sizes: Record<SegmentedControlSize, { track: string; seg: string }> = {
  sm: { track: 'h-control-sm', seg: 'px-8 type-caption-12-medium' },
  md: { track: 'h-control-md', seg: 'px-10 type-body-13-medium' },
};

/** Figma: Segmented control + Segment. One choice from two to four views. Arrow keys move the choice. */
export const SegmentedControl = forwardRef<HTMLDivElement, SegmentedControlProps>(function SegmentedControl(
  { options, value, onChange, size = 'md', label, className, ...rest },
  ref,
) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const s = sizes[size];
  const onKey = (e: KeyboardEvent, i: number) => {
    const d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (i + d + options.length) % options.length;
    onChange(options[n].value);
    refs.current[n]?.focus();
  };
  return (
    <div ref={ref} role="radiogroup" aria-label={label} className={cx('inline-flex items-stretch gap-2 rounded-button-radius bg-segmented-track p-2', s.track, className)} {...rest}>
      {options.map((o, i) => {
        const on = o.value === value;
        return (
          <button
            key={o.value}
            ref={(el) => { refs.current[i] = el; }}
            type="button"
            role="radio"
            aria-checked={on}
            tabIndex={on ? 0 : -1}
            data-state={on ? 'selected' : 'default'}
            data-selected={on || undefined}
            onClick={() => onChange(o.value)}
            onKeyDown={(e) => onKey(e, i)}
            className={cx(
              'inline-flex items-center gap-6 rounded-button-radius-sm border border-transparent text-text-secondary outline-none cursor-pointer focus-visible:shadow-focus-default',
              'hover:text-text-primary data-selected:bg-segmented-selected data-selected:border-border-default data-selected:text-text-primary data-selected:shadow-elevation-xs',
              s.seg,
            )}
          >
            {o.icon && <Icon name={o.icon} size={14} />}
            {o.label}
            {o.count !== undefined && <span className="type-caption-12-medium text-text-tertiary">{o.count}</span>}
          </button>
        );
      })}
    </div>
  );
});

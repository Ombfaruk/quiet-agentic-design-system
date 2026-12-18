import { forwardRef, useId, type HTMLAttributes, type ReactNode } from 'react';
import { Icon } from '../../icons';
import { ProgressBar } from '../progress-bar/ProgressBar';
import { cx } from '../../lib/cx';

export interface PlanProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Figma: Title. What the agent is doing, e.g. "Finding at-risk renewals". */
  title: ReactNode;
  /** Steps finished. */
  done: number;
  /** All steps. */
  total: number;
  /** Figma: State. true is open. */
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Figma: Steps slot. Reasoning steps. */
  children?: ReactNode;
}

/** Figma: Plan. The steps an agent is working through, with progress. Opens and closes. */
export const Plan = forwardRef<HTMLDivElement, PlanProps>(function Plan(
  { title, done, total, open, onOpenChange, children, className, ...rest },
  ref,
) {
  const id = useId();
  const value = total ? Math.round((done / total) * 100) : 0;
  return (
    <div ref={ref} data-state={open ? 'open' : 'collapsed'} className={cx('flex flex-col gap-4 rounded-14 bg-tile-bg p-4', className)} {...rest}>
      <div className="flex items-center gap-10 rounded-10 border border-card-border bg-card-bg p-12 shadow-elevation-xs">
        <Icon name="workflow" size={16} className="shrink-0 text-icon-secondary" />
        <div className="flex min-w-0 flex-1 flex-col gap-6">
          <div className="flex justify-between gap-8">
            <span className="truncate type-body-14-semibold text-text-primary">{title}</span>
            <span className="shrink-0 type-caption-12-medium text-text-tertiary">{done} of {total}</span>
          </div>
          <ProgressBar value={value} size="sm" label={`${done} of ${total} steps done`} fill />
        </div>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          aria-label={open ? 'Hide steps' : 'Show steps'}
          onClick={() => onOpenChange(!open)}
          className="inline-flex size-24 shrink-0 items-center justify-center rounded-6 text-icon-tertiary outline-none cursor-pointer hover:bg-surface-hover focus-visible:shadow-focus-default"
        >
          <Icon name={open ? 'chevron-up' : 'chevron-down'} size={16} />
        </button>
      </div>
      <ol id={id} hidden={!open} className="flex flex-col gap-10 px-12 pt-8 pb-12">
        {children}
      </ol>
    </div>
  );
});

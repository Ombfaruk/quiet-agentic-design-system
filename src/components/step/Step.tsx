import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { Icon } from '../../icons';
import { cx } from '../../lib/cx';

export type StepState = 'done' | 'current' | 'upcoming' | 'error';
export const stepStates: StepState[] = ['done', 'current', 'upcoming', 'error'];

export interface StepProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma: State. */
  state?: StepState;
  /** Figma: Label. */
  label: ReactNode;
  /** The step number shown in the node for current and upcoming steps. */
  index?: number;
  /** Figma: Show meta. Pass false to hide the meta line. */
  meta?: ReactNode | false;
}

export const stepMeta: Record<StepState, string> = {
  done: 'Done',
  current: 'In progress',
  upcoming: 'Next up',
  error: 'Needs attention',
};

const nodes: Record<StepState, string> = {
  done: 'bg-interactive-primary text-interactive-on-primary',
  current: 'bg-surface-sheet border-2 border-interactive-primary type-caption-12-semibold text-text-primary',
  upcoming: 'bg-surface-sheet border border-border-default type-caption-12-medium text-text-tertiary',
  error: 'bg-status-critical-subtle border border-status-critical-border text-status-critical-icon',
};

/** Figma: Step. One step of a process: a numbered node with a label and a short status line. */
export const Step = forwardRef<HTMLDivElement, StepProps>(function Step(
  { state = 'upcoming', label, index = 1, meta, className, ...rest },
  ref,
) {
  const line = meta === undefined ? stepMeta[state] : meta;
  return (
    <div ref={ref} data-state={state} aria-current={state === 'current' ? 'step' : undefined} className={cx('flex items-center gap-10', className)} {...rest}>
      <span aria-hidden="true" className={cx('inline-flex size-24 shrink-0 items-center justify-center rounded-full', nodes[state])}>
        {state === 'done' ? <Icon name="check" size={14} /> : state === 'error' ? <Icon name="alert" size={14} /> : index}
      </span>
      <span className="flex min-w-0 flex-col">
        <span className={cx('type-body-13-medium', state === 'upcoming' ? 'text-text-secondary' : 'text-text-primary')}>{label}</span>
        {line !== false && line !== null && (
          <span className={cx('type-caption-12-regular', state === 'error' ? 'text-status-critical-text' : 'text-text-tertiary')}>{line}</span>
        )}
      </span>
    </div>
  );
});

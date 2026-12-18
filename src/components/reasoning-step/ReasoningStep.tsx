import { forwardRef, type LiHTMLAttributes, type ReactNode } from 'react';
import { Icon, type IconName } from '../../icons';
import { cx } from '../../lib/cx';

export type ReasoningStepState = 'done' | 'running' | 'pending' | 'failed';

export interface ReasoningStepProps extends LiHTMLAttributes<HTMLLIElement> {
  /** Figma: Label. What the agent does in this step, as a verb phrase. */
  label: ReactNode;
  /** Figma: Time. How long the step took, e.g. "2.1s". */
  time?: ReactNode;
  /** Figma: State. */
  state?: ReasoningStepState;
  /** Figma: Show detail + Detail slot. Shown under the label, e.g. the query or what was found. */
  detail?: ReactNode;
}

const states: Record<ReasoningStepState, { icon: IconName; icon_: string; label: string; sr: string }> = {
  done: { icon: 'success', icon_: 'text-status-success-icon', label: 'text-text-primary', sr: 'Done' },
  running: { icon: 'loader', icon_: 'text-icon-primary animate-spin motion-reduce:animate-none', label: 'text-text-primary', sr: 'Running' },
  pending: { icon: 'circle-dashed', icon_: 'text-icon-tertiary', label: 'text-text-tertiary', sr: 'Not started' },
  failed: { icon: 'error', icon_: 'text-status-critical-icon', label: 'text-status-critical-text', sr: 'Failed' },
};

/** Figma: Reasoning step. One step an agent takes, with its state and time. Put steps in an ol, usually inside Plan. */
export const ReasoningStep = forwardRef<HTMLLIElement, ReasoningStepProps>(function ReasoningStep(
  { label, time, state = 'done', detail, className, ...rest },
  ref,
) {
  const s = states[state];
  return (
    <li ref={ref} data-state={state} aria-current={state === 'running' ? 'step' : undefined} className={cx('flex gap-10', className)} {...rest}>
      <span className="inline-flex size-20 shrink-0 items-center justify-center">
        <Icon name={s.icon} size={16} className={s.icon_} />
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-6 pt-px">
        <div className="flex justify-between gap-8">
          <span className={cx('type-body-13-medium', s.label)}>
            <span className="sr-only">{s.sr}: </span>
            {label}
          </span>
          {time && <span className="shrink-0 type-caption-12-regular text-text-tertiary">{time}</span>}
        </div>
        {detail && <div className="type-body-13-regular text-text-secondary">{detail}</div>}
      </div>
    </li>
  );
});

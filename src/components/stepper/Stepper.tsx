import { forwardRef, Fragment, type HTMLAttributes, type ReactNode } from 'react';
import { Icon } from '../../icons';
import { cx } from '../../lib/cx';
import { Step, type StepState } from '../step/Step';

export type StepperLayout = 'nodes' | 'bar' | 'chevron';

export interface StepperStep {
  label: ReactNode;
  /** Overrides the state worked out from \`current\`, e.g. 'error'. */
  state?: StepState;
  meta?: ReactNode | false;
}

export interface StepperProps extends HTMLAttributes<HTMLOListElement> {
  steps: StepperStep[];
  /** Index of the current step, from 0. Steps before it are done. */
  current: number;
  /** Figma: Layout. */
  layout?: StepperLayout;
}

export const stepState = (i: number, current: number, override?: StepState): StepState =>
  override ?? (i < current ? 'done' : i === current ? 'current' : 'upcoming');

/** Figma: Stepper. A whole process: numbered nodes, labelled bars or a compact chevron trail. */
export const Stepper = forwardRef<HTMLOListElement, StepperProps>(function Stepper(
  { steps, current, layout = 'nodes', className, ...rest },
  ref,
) {
  const states = steps.map((s, i) => stepState(i, current, s.state));
  if (layout === 'bar') {
    return (
      <ol ref={ref} data-layout={layout} className={cx('flex gap-8', className)} {...rest}>
        {steps.map((s, i) => {
          const on = states[i] === 'done' || states[i] === 'current';
          return (
            <li key={i} data-state={states[i]} aria-current={states[i] === 'current' ? 'step' : undefined} className="flex min-w-0 flex-1 flex-col gap-8">
              <span aria-hidden="true" className={cx('h-4 rounded-full', on ? 'bg-interactive-primary' : 'bg-data-track')} />
              <span className={cx('truncate type-caption-12-medium', on ? 'text-text-primary' : 'text-text-tertiary')}>
                {i + 1}. {s.label}
              </span>
            </li>
          );
        })}
      </ol>
    );
  }
  if (layout === 'chevron') {
    return (
      <ol ref={ref} data-layout={layout} className={cx('flex flex-wrap items-center gap-6 type-body-13-medium', className)} {...rest}>
        {steps.map((s, i) => (
          <Fragment key={i}>
            {i > 0 && (
              <li aria-hidden="true" className="inline-flex text-icon-tertiary">
                <Icon name="chevron-right" size={14} />
              </li>
            )}
            <li
              data-state={states[i]}
              aria-current={states[i] === 'current' ? 'step' : undefined}
              className={cx(
                'inline-flex items-center gap-6',
                states[i] === 'done' ? 'text-text-secondary' : states[i] === 'current' ? 'text-text-primary' : states[i] === 'error' ? 'text-status-critical-text' : 'text-text-tertiary',
              )}
            >
              {states[i] === 'done' && <Icon name="success" size={14} className="text-status-success-icon" label="Done" />}
              {states[i] === 'error' && <Icon name="alert" size={14} label="Needs attention" />}
              {s.label}
            </li>
          </Fragment>
        ))}
      </ol>
    );
  }
  return (
    <ol ref={ref} data-layout={layout} className={cx('flex items-center gap-12', className)} {...rest}>
      {steps.map((s, i) => (
        <Fragment key={i}>
          {i > 0 && <li aria-hidden="true" className={cx('h-px min-w-24 flex-1', states[i - 1] === 'done' ? 'bg-interactive-primary' : 'bg-border-default')} />}
          <li className="shrink-0">
            <Step state={states[i]} index={i + 1} label={s.label} meta={s.meta} />
          </li>
        </Fragment>
      ))}
    </ol>
  );
});

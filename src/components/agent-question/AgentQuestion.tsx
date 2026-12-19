import { forwardRef, useId, useRef, useState, type FormEvent, type HTMLAttributes, type KeyboardEvent, type ReactNode } from 'react';
import { Icon } from '../../icons';
import { Button } from '../button/Button';
import { Keycap } from '../keycap/Keycap';
import { cx } from '../../lib/cx';

export interface AgentQuestionOption {
  value: string;
  /** Figma: Label. */
  label: string;
  /** Figma: Description. One short line. */
  description?: string;
}

export interface AgentQuestionAnswer {
  /** The picked option's value, if one was picked. */
  value?: string;
  /** What the person typed in "Something else", if they typed. */
  other?: string;
}

export type AgentQuestionState = 'open' | 'answered';

export interface AgentQuestionProps extends Omit<HTMLAttributes<HTMLElement>, 'onSubmit' | 'onChange'> {
  /** Figma: Question. */
  question: ReactNode;
  /** Figma: Context. One line on why the agent asks. */
  context?: ReactNode;
  /** Figma: Options. Up to 8, so number keys can pick them. */
  options: AgentQuestionOption[];
  /** Figma: State. answered shows one line with the answer. */
  state?: AgentQuestionState;
  /** Figma: Step, e.g. 1 of 2. */
  step?: number;
  total?: number;
  /** Figma: Label next to the sparkles icon. */
  askerLabel?: ReactNode;
  /** Figma: Other row. Lets the person type their own answer. */
  allowOther?: boolean;
  otherPlaceholder?: string;
  /** Picked option. Use with onValueChange to control it. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string | undefined) => void;
  /** Continue. Gets the picked option or the typed answer. */
  onSubmit?: (answer: AgentQuestionAnswer) => void;
  /** Skip. Leave it out when the agent can't go on without an answer. */
  onSkip?: () => void;
  /** answered: the answer to show. */
  answer?: ReactNode;
  /** answered: shows a Change button. */
  onEdit?: () => void;
  continueLabel?: string;
  skipLabel?: string;
}

/** Figma: Agent question. The agent stops and asks the person to choose before it goes on. */
export const AgentQuestion = forwardRef<HTMLElement, AgentQuestionProps>(function AgentQuestion(
  {
    question,
    context,
    options,
    state = 'open',
    step,
    total,
    askerLabel = 'Needs your answer',
    allowOther = true,
    otherPlaceholder = 'Something else…',
    value: valueProp,
    defaultValue,
    onValueChange,
    onSubmit,
    onSkip,
    answer,
    onEdit,
    continueLabel = 'Continue',
    skipLabel = 'Skip',
    className,
    ...rest
  },
  ref,
) {
  const [inner, setInner] = useState<string | undefined>(defaultValue);
  const [other, setOther] = useState('');
  const value = valueProp ?? inner;
  const name = useId();
  const qId = useId();
  const otherRef = useRef<HTMLInputElement>(null);
  const list = options.slice(0, 8);
  const pick = (v: string | undefined) => {
    if (valueProp === undefined) setInner(v);
    onValueChange?.(v);
  };
  const canContinue = Boolean(value) || other.trim().length > 0;
  const submit = (e?: FormEvent) => {
    e?.preventDefault();
    if (!canContinue) return;
    onSubmit?.(other.trim() && !value ? { other: other.trim() } : { value });
  };
  const onKeyDown = (e: KeyboardEvent<HTMLFormElement>) => {
    const typing = e.target instanceof HTMLInputElement && e.target.type === 'text';
    if (typing || e.metaKey || e.ctrlKey || e.altKey) return;
    const n = Number(e.key);
    if (Number.isInteger(n) && n >= 1 && n <= list.length) {
      e.preventDefault();
      pick(list[n - 1].value);
      setOther('');
      document.getElementById(`${name}-${n - 1}`)?.focus();
    } else if (allowOther && n === list.length + 1) {
      e.preventDefault();
      otherRef.current?.focus();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      submit();
    }
  };

  if (state === 'answered') {
    return (
      <section ref={ref} data-state="answered" aria-label="Your answer" className={cx('flex w-agent-question-width max-w-full items-center gap-10 rounded-10 bg-surface-muted py-10 pr-8 pl-12', className)} {...rest}>
        <Icon name="success" size={16} className="shrink-0 text-status-success-icon" />
        <div className="flex min-w-0 flex-1 flex-col gap-4">
          <span className="truncate type-caption-12-regular text-text-tertiary">{question}</span>
          <span className="type-body-13-medium text-text-primary">{answer}</span>
        </div>
        {onEdit && (
          <Button variant="ghost" size="xs" onClick={onEdit}>
            Change
          </Button>
        )}
      </section>
    );
  }

  const keyHint = allowOther ? list.length + 1 : list.length;
  return (
    <section
      ref={ref}
      data-state="open"
      aria-labelledby={qId}
      className={cx('flex w-agent-question-width max-w-full flex-col gap-16 rounded-card-radius border border-card-border bg-card-bg p-16 shadow-elevation-sm', className)}
      {...rest}
    >
      <div className="flex items-center justify-between gap-8">
        <span className="flex items-center gap-8">
          <Icon name="sparkles" size={16} className="text-icon-secondary" />
          <span className="type-caption-12-medium text-text-secondary">{askerLabel}</span>
        </span>
        {step !== undefined && total !== undefined && (
          <span className="type-caption-12-regular text-text-tertiary">
            {step} of {total}
          </span>
        )}
      </div>
      <form onSubmit={submit} onKeyDown={onKeyDown} className="flex flex-col gap-16">
        <div className="flex flex-col gap-16">
          <div className="flex flex-col gap-4">
            <h3 id={qId} className="type-body-14-medium text-text-primary">
              {question}
            </h3>
            {context && <p className="type-body-13-regular text-text-secondary">{context}</p>}
          </div>
          <div className="flex flex-col gap-8">
          <div role="radiogroup" aria-labelledby={qId} className="flex flex-col gap-8">
            {list.map((o, i) => (
              <label
                key={o.value}
                className="flex cursor-pointer items-center gap-12 rounded-8 border border-border-default px-12 py-10 hover:border-border-strong has-checked:border-border-selected has-checked:bg-surface-selected has-focus-visible:shadow-focus-default"
              >
                <input
                  id={`${name}-${i}`}
                  type="radio"
                  name={name}
                  value={o.value}
                  checked={value === o.value}
                  onChange={() => {
                    pick(o.value);
                    setOther('');
                  }}
                  className="sr-only"
                />
                <Keycap aria-hidden="true">{i + 1}</Keycap>
                <span className="flex min-w-0 flex-1 flex-col gap-4">
                  <span className="type-body-13-medium text-text-primary">{o.label}</span>
                  {o.description && <span className="type-caption-12-regular text-text-tertiary">{o.description}</span>}
                </span>
                {value === o.value && <Icon name="check" size={16} className="shrink-0 text-icon-primary" />}
              </label>
            ))}
          </div>
            {allowOther && (
              <label className="flex items-center gap-12 rounded-8 border border-border-default px-12 py-10 has-focus-visible:shadow-focus-default focus-within:border-border-selected">
                <Keycap aria-hidden="true">{list.length + 1}</Keycap>
                <input
                  ref={otherRef}
                  type="text"
                  value={other}
                  placeholder={otherPlaceholder}
                  aria-label="Your own answer"
                  onChange={(e) => {
                    setOther(e.target.value);
                    if (e.target.value && value) pick(undefined);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      submit();
                    }
                  }}
                  className="min-w-0 flex-1 bg-transparent type-body-13-regular text-text-primary outline-none placeholder:text-text-tertiary"
                />
              </label>
            )}
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-8">
          <span className="type-caption-12-regular text-text-tertiary">
            Press 1–{keyHint} to choose, Enter to continue
          </span>
          <span className="flex gap-8">
            {onSkip && (
              <Button type="button" variant="ghost" size="sm" onClick={onSkip}>
                {skipLabel}
              </Button>
            )}
            <Button type="submit" variant="primary" size="sm" disabled={!canContinue}>
              {continueLabel}
            </Button>
          </span>
        </div>
      </form>
    </section>
  );
});

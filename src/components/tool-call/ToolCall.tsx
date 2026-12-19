import { Children, forwardRef, isValidElement, useId, useState, type HTMLAttributes, type ReactNode } from 'react';
import { Icon, type IconName } from '../../icons';
import { Button } from '../button/Button';
import { cx } from '../../lib/cx';

export type ToolCallState = 'running' | 'done' | 'failed' | 'approval';

export interface ToolCallProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Figma: Tool. The tool's name as the agent calls it, e.g. crm.search. */
  name: string;
  /** Figma: State. approval stops before the call with Deny and Approve. */
  state?: ToolCallState;
  /** Figma: Time, e.g. "1.2s". */
  time?: ReactNode;
  /** Figma: Input. What the agent sent, usually short JSON. */
  input?: ReactNode;
  /** Figma: Result. What came back, or the error when failed. */
  result?: ReactNode;
  /** Show input and result at first. */
  defaultExpanded?: boolean;
  /** approval: runs when the person approves. */
  onApprove?: () => void;
  /** approval: runs when the person denies. */
  onDeny?: () => void;
  /** approval: the line next to the buttons. */
  hint?: ReactNode;
  approveLabel?: string;
  denyLabel?: string;
}

const markers: Record<Exclude<ToolCallState, 'approval'>, { icon: IconName; cls: string; sr: string }> = {
  done: { icon: 'success', cls: 'text-status-success-icon', sr: 'Done' },
  running: { icon: 'loader', cls: 'text-icon-secondary animate-spin motion-reduce:animate-none', sr: 'Running' },
  failed: { icon: 'error', cls: 'text-status-critical-icon', sr: 'Failed' },
};

function Detail({ input, result, failed, id }: { input?: ReactNode; result?: ReactNode; failed?: boolean; id?: string }) {
  return (
    <div id={id} className="flex flex-col gap-4 rounded-6 bg-surface-muted px-10 py-8">
      {input !== undefined && (
        <>
          <span className="type-label-11-medium text-text-tertiary">Input</span>
          <code className="whitespace-pre-wrap break-words font-mono type-mono-12 text-text-secondary">{input}</code>
        </>
      )}
      {result !== undefined && (
        <>
          <span className="type-label-11-medium text-text-tertiary">{failed ? 'Error' : 'Result'}</span>
          <code className={cx('whitespace-pre-wrap break-words font-mono type-mono-12', failed ? 'text-status-critical-text' : 'text-text-secondary')}>{result}</code>
        </>
      )}
    </div>
  );
}

/** Figma: Tool call. One call the agent made, with its state and time; approval asks before it runs. */
export const ToolCall = forwardRef<HTMLDivElement, ToolCallProps>(function ToolCall(
  { name, state = 'done', time, input, result, defaultExpanded = false, onApprove, onDeny, hint = 'Nothing runs until you approve.', approveLabel = 'Approve', denyLabel = 'Deny', className, ...rest },
  ref,
) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const detailId = useId();
  if (state === 'approval') {
    return (
      <div ref={ref} data-state={state} role="group" aria-label={`Approve ${name}`} className={cx('flex w-tool-call-width max-w-full flex-col gap-10 rounded-10 border border-border-strong bg-surface-sheet p-12', className)} {...rest}>
        <div className="flex items-center gap-8">
          <Icon name="shield" size={16} className="text-status-warning-icon" />
          <span className="type-body-13-medium text-text-primary">Wants to run</span>
          <code className="font-mono type-mono-12 text-text-primary">{name}</code>
        </div>
        {(input !== undefined || result !== undefined) && <Detail input={input} result={result} />}
        <div className="flex flex-wrap items-center justify-between gap-8">
          <span className="type-caption-12-regular text-text-tertiary">{hint}</span>
          <div className="flex gap-8">
            <Button variant="secondary" size="sm" onClick={onDeny}>
              {denyLabel}
            </Button>
            <Button variant="primary" size="sm" onClick={onApprove}>
              {approveLabel}
            </Button>
          </div>
        </div>
      </div>
    );
  }
  const m = markers[state];
  const hasDetail = input !== undefined || result !== undefined;
  const nameEl = <code className={cx('font-mono type-mono-12', state === 'running' ? 'text-text-primary' : 'text-text-secondary')}>{name}</code>;
  return (
    <div ref={ref} data-state={state} className={cx('flex flex-col gap-6', className)} {...rest}>
      <div className="flex items-center justify-between gap-8">
        <span className="flex min-w-0 items-center gap-8">
          <Icon name={m.icon} size={16} className={m.cls} />
          <span className="sr-only">{m.sr}: </span>
          {hasDetail ? (
            <button
              type="button"
              aria-expanded={expanded}
              aria-controls={detailId}
              onClick={() => setExpanded((x) => !x)}
              className="inline-flex items-center gap-4 rounded-4 outline-none hover:underline focus-visible:shadow-focus-default"
            >
              {nameEl}
              <Icon name={expanded ? 'chevron-up' : 'chevron-down'} size={14} className="text-icon-tertiary" />
            </button>
          ) : (
            nameEl
          )}
        </span>
        <span className="shrink-0 type-caption-12-regular text-text-tertiary">{state === 'running' ? 'Running' : time}</span>
      </div>
      {hasDetail && expanded && <Detail id={detailId} input={input} result={result} failed={state === 'failed'} />}
    </div>
  );
});

export interface ToolCallGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** ToolCall children, one per call. */
  children: ReactNode;
  /** Figma: Time. Total time for all calls, e.g. "2.0s". */
  time?: ReactNode;
  /** Figma: Label. Defaults to "Used N tools". */
  label?: ReactNode;
  /** Figma: State open. */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

/** Figma: Tool call (collapsed and open). The calls an agent made in one turn, folded to one line. */
export const ToolCallGroup = forwardRef<HTMLDivElement, ToolCallGroupProps>(function ToolCallGroup(
  { children, time, label, open: openProp, defaultOpen = false, onOpenChange, className, ...rest },
  ref,
) {
  const [inner, setInner] = useState(defaultOpen);
  const open = openProp ?? inner;
  const listId = useId();
  const items = Children.toArray(children).filter(isValidElement);
  const toggle = () => {
    if (openProp === undefined) setInner(!open);
    onOpenChange?.(!open);
  };
  const summary = (
    <button
      type="button"
      aria-expanded={open}
      aria-controls={open ? listId : undefined}
      onClick={toggle}
      className={cx('inline-flex items-center gap-8 px-10 py-6 outline-none focus-visible:shadow-focus-default', open ? 'w-full rounded-t-10' : 'rounded-8')}
    >
      <Icon name="code" size={16} className="text-icon-secondary" />
      <span className="type-caption-12-medium text-text-secondary">{label ?? `Used ${items.length} ${items.length === 1 ? 'tool' : 'tools'}`}</span>
      {time && <span className="type-caption-12-regular text-text-tertiary">· {time}</span>}
      <Icon name={open ? 'chevron-up' : 'chevron-down'} size={16} className="text-icon-tertiary" />
    </button>
  );
  return (
    <div
      ref={ref}
      data-state={open ? 'open' : 'collapsed'}
      className={cx(open ? 'flex w-tool-call-width max-w-full flex-col rounded-10 border border-border-default bg-surface-sheet pb-12' : 'inline-flex self-start rounded-8 bg-surface-muted hover:bg-surface-muted-strong', className)}
      {...rest}
    >
      {summary}
      {open && (
        <ul id={listId} className="flex flex-col gap-10 px-12 pt-4">
          {items.map((c, i) => (
            <li key={c.key ?? i}>{c}</li>
          ))}
        </ul>
      )}
    </div>
  );
});

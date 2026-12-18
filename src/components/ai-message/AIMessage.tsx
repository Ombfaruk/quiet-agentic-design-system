import { forwardRef, useId, type HTMLAttributes, type ReactNode } from 'react';
import { Icon } from '../../icons';
import { Button } from '../button/Button';
import { cx } from '../../lib/cx';

export type AIMessageState = 'done' | 'streaming' | 'error';

export interface AIMessageProps extends HTMLAttributes<HTMLElement> {
  /** Figma: Name. */
  name?: string;
  /** Figma: Status. What the agent did, e.g. "planned 6 steps". */
  status?: ReactNode;
  /** Figma: State. streaming shows a spinner and a caret; error replaces the content with the error box. */
  state?: AIMessageState;
  /** Figma: Content slot. Headings use type-title-18; text uses the reading size. */
  children?: ReactNode;
  /** Figma: Show sources. Source chips. */
  sources?: ReactNode;
  /** Figma: Show actions. Message actions. */
  actions?: ReactNode;
  /** Error text (state error). Say what failed and what the person can do. */
  error?: ReactNode;
  onRetry?: () => void;
}

/** Figma: AI message. One answer from the assistant, with its status, sources and actions. */
export const AIMessage = forwardRef<HTMLElement, AIMessageProps>(function AIMessage(
  { name = 'Assistant', status, state = 'done', children, sources, actions, error, onRetry, className, ...rest },
  ref,
) {
  const id = useId();
  const streaming = state === 'streaming';
  return (
    <article
      ref={ref}
      aria-labelledby={id}
      aria-busy={streaming || undefined}
      data-state={state}
      className={cx('flex w-full max-w-message-width flex-col gap-12', className)}
      {...rest}
    >
      <header className="flex items-center gap-8">
        <span aria-hidden="true" className="inline-flex size-24 items-center justify-center rounded-6 bg-surface-inverse text-icon-inverse">
          <Icon name="sparkles" size={14} />
        </span>
        <span id={id} className="type-body-13-semibold text-text-primary">{name}</span>
        {status && <span className="type-body-13-regular text-text-tertiary">· {status}</span>}
        {streaming && <Icon name="loader" size={14} className="animate-spin text-icon-tertiary motion-reduce:animate-none" label="Writing" />}
      </header>
      {state === 'error' ? (
        <div role="alert" className="flex items-center gap-10 rounded-10 border border-status-critical-border bg-status-critical-subtle p-12">
          <Icon name="error" size={16} className="shrink-0 text-status-critical-icon" />
          <p className="flex-1 type-body-13-regular text-text-primary">{error}</p>
          {onRetry && <Button variant="secondary" size="xs" onClick={onRetry}>Retry</Button>}
        </div>
      ) : (
        <div className="flex flex-col gap-16 type-body-15-reading text-text-primary">
          {children}
          {streaming && <span aria-hidden="true" className="-mt-12 inline-block h-18 w-2 animate-pulse bg-text-primary" />}
        </div>
      )}
      {sources && state !== 'streaming' && <div className="flex flex-wrap gap-6">{sources}</div>}
      {actions && state === 'done' && actions}
    </article>
  );
});

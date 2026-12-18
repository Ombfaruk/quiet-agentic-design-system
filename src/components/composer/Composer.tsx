import { forwardRef, useId, type FormEvent, type FormHTMLAttributes, type KeyboardEvent, type ReactNode } from 'react';
import { Icon, type IconName } from '../../icons';
import { Button } from '../button/Button';
import { cx } from '../../lib/cx';

export interface ComposerBlocked {
  /** Figma: Title, e.g. "This chat is archived". */
  title: ReactNode;
  /** Figma: Reason. Why and what to do. */
  reason?: ReactNode;
  icon?: IconName;
  actionLabel?: string;
  onAction?: () => void;
}

export interface ComposerProps extends Omit<FormHTMLAttributes<HTMLFormElement>, 'onSubmit'> {
  value: string;
  onValueChange: (value: string) => void;
  /** Sends the message. Enter sends; Shift+Enter adds a line. */
  onSubmit: (value: string) => void;
  placeholder?: string;
  /** Accessible name of the text box. */
  label?: string;
  /** Figma: State=running. The send button becomes Stop. */
  running?: boolean;
  onStop?: () => void;
  /** Figma: State=blocked. Replaces the composer with a message and one action. */
  blocked?: ComposerBlocked;
  /** Figma: Attachments slot. File rows (chip layout). */
  attachments?: ReactNode;
  /** Figma: Tools slot. Ghost icon buttons and buttons on the left of the toolbar. */
  tools?: ReactNode;
  /** The model picker, on the right before Send. */
  model?: ReactNode;
}

/** Figma: Composer. Where the person writes to the agent: text, attachments, tools and Send or Stop. */
export const Composer = forwardRef<HTMLFormElement, ComposerProps>(function Composer(
  { value, onValueChange, onSubmit, placeholder = 'Ask anything', label = 'Message', running = false, onStop, blocked, attachments, tools, model, className, ...rest },
  ref,
) {
  const id = useId();
  if (blocked) {
    return (
      <div role="status" data-state="blocked" className={cx('flex w-full max-w-composer-max-width items-center gap-12 rounded-16 bg-surface-muted py-12 pr-12 pl-16', className)}>
        <Icon name={blocked.icon ?? 'archive'} size={16} className="shrink-0 text-icon-secondary" />
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <span className="type-body-13-semibold text-text-primary">{blocked.title}</span>
          {blocked.reason && <span className="type-caption-12-regular text-text-secondary">{blocked.reason}</span>}
        </div>
        {blocked.actionLabel && <Button size="sm" onClick={blocked.onAction}>{blocked.actionLabel}</Button>}
      </div>
    );
  }
  const canSend = value.trim().length > 0 && !running;
  const send = (e?: FormEvent) => {
    e?.preventDefault();
    if (canSend) onSubmit(value);
  };
  const onKey = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      send();
    }
  };
  return (
    <form
      ref={ref}
      onSubmit={send}
      data-state={running ? 'running' : value ? 'typing' : 'empty'}
      className={cx(
        'flex w-full max-w-composer-max-width flex-col rounded-16 border border-border-default bg-surface-sheet shadow-elevation-sm focus-within:border-border-strong',
        className,
      )}
      {...rest}
    >
      {attachments && <div className="flex flex-wrap gap-6 px-12 pt-12">{attachments}</div>}
      <label htmlFor={id} className="sr-only">{label}</label>
      <textarea
        id={id}
        rows={1}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onValueChange(e.target.value)}
        onKeyDown={onKey}
        className="field-sizing-content max-h-composer-max-height min-h-44 resize-none bg-transparent px-16 pt-14 pb-8 type-body-14-regular text-text-primary outline-none placeholder:text-text-tertiary"
      />
      <div className="flex items-center justify-between gap-4 px-8 pb-8">
        <div className="flex items-center gap-2">{tools}</div>
        <div className="flex items-center gap-6">
          {model}
          {running ? (
            <button
              type="button"
              aria-label="Stop"
              onClick={onStop}
              className="inline-flex size-32 items-center justify-center rounded-10 bg-interactive-primary outline-none cursor-pointer hover:bg-interactive-primary-hover focus-visible:shadow-focus-default"
            >
              <span aria-hidden="true" className="size-10 rounded-2 bg-interactive-on-primary" />
            </button>
          ) : (
            <button
              type="submit"
              aria-label="Send"
              disabled={!canSend}
              className="inline-flex size-32 items-center justify-center rounded-10 bg-interactive-primary text-interactive-on-primary outline-none cursor-pointer hover:bg-interactive-primary-hover focus-visible:shadow-focus-default disabled:cursor-not-allowed disabled:bg-interactive-disabled"
            >
              <Icon name="arrow-up-right" size={16} />
            </button>
          )}
        </div>
      </div>
    </form>
  );
});

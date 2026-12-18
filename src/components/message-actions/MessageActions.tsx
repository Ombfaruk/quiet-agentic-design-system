import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { Icon, type IconName } from '../../icons';
import { cx } from '../../lib/cx';

export type MessageRating = 'up' | 'down' | null;

export interface MessageActionsProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma: State. rated-up and rated-down. */
  rating?: MessageRating;
  /** Called with the new rating, or null when the same button is pressed again. */
  onRate?: (rating: MessageRating) => void;
  onCopy?: () => void;
  onRegenerate?: () => void;
  /** Figma: Show meta + Meta. What the agent did, e.g. "Planned 6 steps · 14s". */
  meta?: ReactNode;
}

const btn =
  'inline-flex size-28 items-center justify-center rounded-6 text-icon-tertiary outline-none cursor-pointer hover:bg-surface-hover hover:text-icon-secondary focus-visible:shadow-focus-default aria-pressed:bg-surface-selected aria-pressed:text-icon-primary';

function Action({ icon, label, onClick, pressed }: { icon: IconName; label: string; onClick?: () => void; pressed?: boolean }) {
  return (
    <button type="button" aria-label={label} aria-pressed={pressed} onClick={onClick} className={btn}>
      <Icon name={icon} size={16} />
    </button>
  );
}

/** Figma: Message actions. Copy, rate and regenerate under an AI message. */
export const MessageActions = forwardRef<HTMLDivElement, MessageActionsProps>(function MessageActions(
  { rating = null, onRate, onCopy, onRegenerate, meta, className, ...rest },
  ref,
) {
  return (
    <div ref={ref} role="group" aria-label="Message actions" className={cx('flex items-center gap-2', className)} {...rest}>
      <Action icon="copy" label="Copy" onClick={onCopy} />
      <Action icon="thumbs-up" label="Good response" pressed={rating === 'up'} onClick={() => onRate?.(rating === 'up' ? null : 'up')} />
      <Action icon="thumbs-down" label="Bad response" pressed={rating === 'down'} onClick={() => onRate?.(rating === 'down' ? null : 'down')} />
      <Action icon="refresh" label="Regenerate" onClick={onRegenerate} />
      {meta && <span className="pl-6 type-caption-12-regular text-text-tertiary">{meta}</span>}
    </div>
  );
});

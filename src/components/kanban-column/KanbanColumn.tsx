import { Children, forwardRef, useId, type HTMLAttributes, type ReactNode } from 'react';
import { Icon } from '../../icons';
import { StatusDot } from '../status-dot/StatusDot';
import { cx } from '../../lib/cx';

export type KanbanColumnTone = 'neutral' | 'info' | 'warning' | 'success';

export interface KanbanColumnProps extends HTMLAttributes<HTMLElement> {
  /** Figma: Name. */
  name: string;
  /** Figma: Count. Defaults to the number of cards. */
  count?: ReactNode;
  /** Figma: Tone. Tints the column and its dot. */
  tone?: KanbanColumnTone;
  /** Shows the plus button. */
  onAdd?: () => void;
  /** Shows the more button. */
  onMore?: () => void;
  /** Figma: Cards slot. Kanban cards. */
  children?: ReactNode;
}

const tones: Record<KanbanColumnTone, string> = {
  neutral: 'bg-surface-muted',
  info: 'bg-status-info-subtle',
  warning: 'bg-status-warning-subtle',
  success: 'bg-status-success-subtle',
};

const iconBtn =
  'inline-flex size-20 items-center justify-center rounded-4 text-icon-tertiary outline-none cursor-pointer hover:bg-surface-hover focus-visible:shadow-focus-default';

/** Figma: Kanban column. One stage of a board with its cards. */
export const KanbanColumn = forwardRef<HTMLElement, KanbanColumnProps>(function KanbanColumn(
  { name, count, tone = 'neutral', onAdd, onMore, children, className, ...rest },
  ref,
) {
  const id = useId();
  const cards = Children.toArray(children);
  return (
    <section
      ref={ref}
      aria-labelledby={id}
      data-tone={tone}
      className={cx('flex w-kanban-column-width shrink-0 flex-col gap-8 rounded-12 p-8', tones[tone], className)}
      {...rest}
    >
      <header className="flex h-28 items-center gap-8 px-6">
        <StatusDot tone={tone} size={8} />
        <h2 id={id} className="type-body-13-semibold text-text-primary">{name}</h2>
        <span className="flex-1 type-caption-12-regular text-text-tertiary">{count ?? cards.length}</span>
        {onAdd && (
          <button type="button" aria-label={`Add card to ${name}`} onClick={onAdd} className={iconBtn}>
            <Icon name="plus" size={14} />
          </button>
        )}
        {onMore && (
          <button type="button" aria-label={`More actions for ${name}`} aria-haspopup="menu" onClick={onMore} className={iconBtn}>
            <Icon name="more" size={14} />
          </button>
        )}
      </header>
      <ul className="flex flex-col gap-8">
        {cards.map((c, i) => <li key={i}>{c}</li>)}
      </ul>
    </section>
  );
});

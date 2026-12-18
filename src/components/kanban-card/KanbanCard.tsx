import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { Icon } from '../../icons';
import { PriorityIcon, type PriorityLevel } from '../priority-icon/PriorityIcon';
import { cx } from '../../lib/cx';

export interface KanbanCardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Figma: Title. */
  title: ReactNode;
  /** Figma: Meta. An id and a project, e.g. "ACME-142 · Renewal". */
  meta?: ReactNode;
  /** Figma: Show properties + Properties slot. Badges or Tags. */
  properties?: ReactNode;
  /** Priority icon in the footer. */
  priority?: PriorityLevel;
  /** Figma: Due. Short date, e.g. "Fri". */
  due?: ReactNode;
  /** An Avatar for the assignee. */
  assignee?: ReactNode;
  /** Figma: State=dragging. Tilts the card and lifts its shadow. */
  dragging?: boolean;
  /** Makes the title a link that covers the card. */
  href?: string;
  /** Heading level of the title inside the column. */
  titleAs?: 'h3' | 'h4';
}

/** Figma: Kanban card. One item on a board column. */
export const KanbanCard = forwardRef<HTMLElement, KanbanCardProps>(function KanbanCard(
  { title, meta, properties, priority, due, assignee, dragging = false, href, titleAs: Title = 'h3', className, ...rest },
  ref,
) {
  const hasFooter = priority || due || assignee;
  return (
    <article
      ref={ref}
      data-state={dragging ? 'dragging' : 'default'}
      className={cx(
        'relative flex flex-col gap-10 rounded-10 border border-card-border bg-card-bg p-12',
        dragging ? '-rotate-2 shadow-elevation-lg' : 'shadow-elevation-xs hover:border-border-strong',
        className,
      )}
      {...rest}
    >
      <div className="flex flex-col gap-2">
        <Title className="type-body-13-medium text-text-primary">
          {href ? (
            <a href={href} className="outline-none after:absolute after:inset-0 after:rounded-10 focus-visible:after:shadow-focus-default">{title}</a>
          ) : (
            title
          )}
        </Title>
        {meta && <p className="type-caption-12-regular text-text-tertiary">{meta}</p>}
      </div>
      {properties && <div className="flex flex-wrap gap-4">{properties}</div>}
      {hasFooter && (
        <div className="flex items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            {priority && <PriorityIcon level={priority} />}
            {due && (
              <span className="flex items-center gap-4 type-caption-12-regular text-text-tertiary">
                <Icon name="calendar" size={12} className="text-icon-tertiary" />
                {due}
              </span>
            )}
          </div>
          {assignee}
        </div>
      )}
    </article>
  );
});

import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { Icon } from '../../icons';
import { StatusDot, type StatusDotTone } from '../status-dot/StatusDot';
import { cx } from '../../lib/cx';

export type GroupHeaderLook = 'plain' | 'tinted';

export interface GroupHeaderProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma: Label. */
  label: ReactNode;
  /** Figma: Count. */
  count?: ReactNode;
  /** Figma: Show dot. The dot's tone, e.g. warning for "Due this week". */
  dotTone?: StatusDotTone;
  /** Figma: Look. plain inside tables and lists, tinted between groups on a page. */
  look?: GroupHeaderLook;
  /** Figma: State. true is open. */
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** id of the group's rows, for aria-controls. */
  controls?: string;
  /** Name of the plus button, e.g. "Add task to Due this week". Shows the button when set. */
  actionLabel?: string;
  onAction?: () => void;
}

/** Figma: Group header. Opens and closes a group of rows in a list, table or board. */
export const GroupHeader = forwardRef<HTMLDivElement, GroupHeaderProps>(function GroupHeader(
  { label, count, dotTone, look = 'plain', open, onOpenChange, controls, actionLabel, onAction, className, ...rest },
  ref,
) {
  return (
    <div
      ref={ref}
      data-look={look}
      data-state={open ? 'open' : 'collapsed'}
      className={cx(
        'flex h-32 items-center gap-8 px-12',
        look === 'plain' ? 'border-b border-border-subtle' : 'rounded-6 bg-surface-muted',
        className,
      )}
      {...rest}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={controls}
        onClick={() => onOpenChange(!open)}
        className="flex min-w-0 flex-1 items-center gap-8 rounded-4 text-left outline-none cursor-pointer focus-visible:shadow-focus-default"
      >
        <Icon name={open ? 'chevron-down' : 'chevron-right'} size={14} className="shrink-0 text-icon-tertiary" />
        {dotTone && <StatusDot tone={dotTone} size={8} />}
        <span className="truncate type-caption-12-semibold text-text-primary">{label}</span>
        {count !== undefined && <span className="type-caption-12-regular text-text-tertiary">{count}</span>}
      </button>
      {actionLabel && (
        <button
          type="button"
          aria-label={actionLabel}
          onClick={onAction}
          className="inline-flex size-20 items-center justify-center rounded-4 text-icon-tertiary outline-none cursor-pointer hover:bg-surface-hover focus-visible:shadow-focus-default"
        >
          <Icon name="plus" size={14} />
        </button>
      )}
    </div>
  );
});

import { forwardRef, useId, type HTMLAttributes, type ReactNode } from 'react';
import { Icon } from '../../icons';
import { IconButton } from '../icon-button/IconButton';
import { cx } from '../../lib/cx';

export type ConditionBlockOp = 'AND' | 'OR';

export interface ConditionBlockProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Figma: Op. AND means all rows must be true, OR means any. */
  op?: ConditionBlockOp;
  /** Figma: Title. Defaults to "All of these are true" or "Any of these is true". */
  title?: ReactNode;
  /** Figma: Conditions slot. Condition rows. */
  children?: ReactNode;
  /** Shows the "Add condition" button. */
  onAdd?: () => void;
  addLabel?: string;
  /** Shows the more button (e.g. switch AND/OR, delete group). */
  onMore?: () => void;
}

/** Figma: Condition block. A group of condition rows joined by AND or OR. */
export const ConditionBlock = forwardRef<HTMLDivElement, ConditionBlockProps>(function ConditionBlock(
  { op = 'AND', title, children, onAdd, addLabel = 'Add condition', onMore, className, ...rest },
  ref,
) {
  const id = useId();
  return (
    <div
      ref={ref}
      role="group"
      aria-labelledby={id}
      data-op={op}
      className={cx('flex flex-col gap-8 rounded-12 bg-surface-muted p-12', className)}
      {...rest}
    >
      <div className="flex h-24 items-center justify-between gap-8">
        <span id={id} className="type-caption-12-semibold text-text-secondary">
          {title ?? (op === 'AND' ? 'All of these are true' : 'Any of these is true')}
        </span>
        {onMore && <IconButton icon="more" label="Condition group actions" variant="ghost" size="xs" onClick={onMore} aria-haspopup="menu" />}
      </div>
      <div className="flex flex-col gap-6">{children}</div>
      {onAdd && (
        <button
          type="button"
          onClick={onAdd}
          className="inline-flex h-28 items-center gap-6 self-start rounded-6 px-8 type-body-13-medium text-text-secondary outline-none cursor-pointer hover:bg-surface-muted-strong hover:text-text-primary focus-visible:shadow-focus-default"
        >
          <Icon name="plus" size={14} className="text-icon-tertiary" />
          {addLabel}
        </button>
      )}
    </div>
  );
});

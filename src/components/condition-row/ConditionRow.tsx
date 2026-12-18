import { forwardRef, useId, type HTMLAttributes, type ReactNode } from 'react';
import { Icon, type IconName } from '../../icons';
import { IconButton } from '../icon-button/IconButton';
import { Combinator, type CombinatorOp } from '../combinator/Combinator';
import { cx } from '../../lib/cx';

export type ConditionPart = 'field' | 'operator' | 'value';

export interface ConditionRowProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma: Lead. IF for the first row, then AND or OR. */
  lead?: Extract<CombinatorOp, 'IF' | 'AND' | 'OR'>;
  /** Figma: Field. */
  field: ReactNode;
  fieldIcon?: IconName;
  /** Figma: Operator, e.g. "is more than". */
  operator: ReactNode;
  /** Figma: Value. */
  value: ReactNode;
  /** Figma: State=error. Shown under the row; the value turns red. */
  error?: ReactNode;
  /** Makes field, operator and value buttons that open their pickers. */
  onEdit?: (part: ConditionPart) => void;
  /** Shows the remove button. */
  onRemove?: () => void;
}

/** Figma: Condition row. One rule written as a sentence: IF Deal amount is more than $50,000. */
export const ConditionRow = forwardRef<HTMLDivElement, ConditionRowProps>(function ConditionRow(
  { lead = 'IF', field, fieldIcon = 'tag', operator, value, error, onEdit, onRemove, className, ...rest },
  ref,
) {
  const errId = useId();
  const part = (p: ConditionPart, content: ReactNode, cls: string) =>
    onEdit ? (
      <button
        type="button"
        onClick={() => onEdit(p)}
        className={cx('inline-flex h-28 items-center gap-4 rounded-6 px-8 outline-none cursor-pointer hover:bg-surface-muted-strong focus-visible:shadow-focus-default', cls)}
      >
        {content}
      </button>
    ) : (
      <span className={cx('inline-flex h-28 items-center gap-4 rounded-6 px-8', cls)}>{content}</span>
    );
  return (
    <div ref={ref} className={cx('flex flex-col gap-4', className)} {...rest}>
      <div
        role="group"
        aria-describedby={error ? errId : undefined}
        aria-invalid={error ? true : undefined}
        data-state={error ? 'error' : 'default'}
        className={cx('flex items-center justify-between gap-6 rounded-10 border bg-surface-sheet p-6', error ? 'border-status-critical-border' : 'border-border-default')}
      >
        <div className="flex min-w-0 items-center gap-6">
          <span className="flex w-40 shrink-0 justify-center"><Combinator op={lead} /></span>
          {part('field', <><Icon name={fieldIcon} size={12} className="text-icon-tertiary" /><span className="type-body-13-medium text-text-primary">{field}</span></>, 'bg-surface-muted')}
          {part('operator', <span className="type-body-13-medium text-text-tertiary">{operator}</span>, '')}
          {part(
            'value',
            <span className={cx('type-body-13-medium', error ? 'text-status-critical-text' : 'text-text-primary')}>{value}</span>,
            cx('bg-surface-muted', !!error && 'border border-status-critical-border'),
          )}
        </div>
        {onRemove && <IconButton icon="close" label="Remove condition" variant="ghost" size="xs" onClick={onRemove} />}
      </div>
      {error && (
        <p id={errId} className="flex items-center gap-6 pl-6 type-caption-12-medium text-status-critical-text">
          <Icon name="error" size={12} className="text-status-critical-icon" />
          {error}
        </p>
      )}
    </div>
  );
});

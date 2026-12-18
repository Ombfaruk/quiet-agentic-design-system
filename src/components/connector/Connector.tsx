import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { Icon } from '../../icons';
import { Badge } from '../badge/Badge';
import { cx } from '../../lib/cx';

export type ConnectorKind = 'plain' | 'add' | 'branch';

export interface ConnectorProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma: Kind. plain joins two steps, add has a plus to insert a step, branch splits into Yes and No. */
  kind?: ConnectorKind;
  /** add: inserts a step here. */
  onAdd?: () => void;
  /** add: name of the plus button. */
  addLabel?: string;
  /** branch: the two labels, left then right. */
  branches?: [ReactNode, ReactNode];
}

const line = 'w-2 bg-border-strong';

/** Figma: Connector. The line between two Node cards on a workflow canvas. */
export const Connector = forwardRef<HTMLDivElement, ConnectorProps>(function Connector(
  { kind = 'plain', onAdd, addLabel = 'Add a step', branches = ['Yes', 'No'], className, ...rest },
  ref,
) {
  if (kind === 'branch') {
    return (
      <div ref={ref} data-kind="branch" className={cx('flex w-node-card-width flex-col items-center', className)} {...rest}>
        <span aria-hidden="true" className={cx(line, 'h-20')} />
        <span aria-hidden="true" className="h-2 w-5/8 bg-border-strong" />
        <div className="flex w-3/4 justify-between">
          {branches.map((b, i) => (
            <div key={i} className="flex flex-col items-center">
              <span aria-hidden="true" className={cx(line, 'h-16')} />
              <Badge size="sm" tone={i === 0 ? 'success' : 'neutral'}>{b}</Badge>
            </div>
          ))}
        </div>
      </div>
    );
  }
  return (
    <div ref={ref} data-kind={kind} className={cx('flex w-40 flex-col items-center', className)} {...rest}>
      {kind === 'plain' ? (
        <span aria-hidden="true" className={cx(line, 'h-40')} />
      ) : (
        <>
          <span aria-hidden="true" className={cx(line, 'h-20')} />
          <button
            type="button"
            aria-label={addLabel}
            onClick={onAdd}
            className="inline-flex size-24 items-center justify-center rounded-full border border-border-strong bg-surface-sheet text-icon-secondary outline-none cursor-pointer hover:bg-surface-hover focus-visible:shadow-focus-default"
          >
            <Icon name="plus" size={12} />
          </button>
          <span aria-hidden="true" className={cx(line, 'h-20')} />
        </>
      )}
    </div>
  );
});

import { forwardRef, type HTMLAttributes } from 'react';
import { cx } from '../../lib/cx';

export type CombinatorOp = 'AND' | 'OR' | 'THEN' | 'IF';

export interface CombinatorProps extends HTMLAttributes<HTMLSpanElement> {
  /** Figma: Op. */
  op: CombinatorOp;
}

const tones: Record<CombinatorOp, string> = {
  AND: 'border-status-neutral-border bg-status-neutral-subtle text-status-neutral-text',
  OR: 'border-status-warning-border bg-status-warning-subtle text-status-warning-text',
  THEN: 'border-status-info-border bg-status-info-subtle text-status-info-text',
  IF: 'border-status-violet-border bg-status-violet-subtle text-status-violet-text',
};

/** Figma: Combinator. A small tag that joins conditions and steps: IF, AND, OR, THEN. */
export const Combinator = forwardRef<HTMLSpanElement, CombinatorProps>(function Combinator({ op, className, ...rest }, ref) {
  return (
    <span
      ref={ref}
      data-op={op}
      className={cx('inline-flex h-20 shrink-0 items-center justify-center rounded-4 border px-6 type-micro-10-medium', tones[op], className)}
      {...rest}
    >
      {op}
    </span>
  );
});

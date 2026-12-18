import { forwardRef, type AnchorHTMLAttributes } from 'react';
import { cx } from '../../lib/cx';

export interface SourceChipProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Figma: Index. The citation number used in the answer. */
  index: number | string;
  /** Figma: Domain. Where the fact came from, e.g. gartner.com. */
  domain: string;
}

/** Figma: Source chip. A numbered link to a source an AI answer used. */
export const SourceChip = forwardRef<HTMLAnchorElement, SourceChipProps>(function SourceChip({ index, domain, className, ...rest }, ref) {
  return (
    <a
      ref={ref}
      aria-label={`Source ${index}: ${domain}`}
      className={cx(
        'inline-flex h-24 items-center gap-6 rounded-6 bg-surface-muted px-6 outline-none cursor-pointer hover:bg-surface-muted-strong focus-visible:shadow-focus-default',
        className,
      )}
      {...rest}
    >
      <span aria-hidden="true" className="inline-flex size-16 items-center justify-center rounded-4 bg-surface-sheet type-micro-10-medium text-text-secondary">{index}</span>
      <span aria-hidden="true" className="type-caption-12-medium text-text-secondary">{domain}</span>
    </a>
  );
});

import { forwardRef, type LiHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../lib/cx';

export type ListRowSize = 'md' | 'sm';

export interface ListRowProps extends Omit<LiHTMLAttributes<HTMLLIElement>, 'title'> {
  /** Figma: Title. */
  title: ReactNode;
  /** Figma: Show meta + Meta. Under the title at md, beside it at sm. */
  meta?: ReactNode;
  /** Figma: Show leading + Leading slot. An Icon tile (md) or an Icon (sm). */
  leading?: ReactNode;
  /** Figma: Show trailing + Trailing slot. A date, Badge or Avatar. */
  trailing?: ReactNode;
  /** Figma: Size. md is 56 high (follows density), sm is 40. */
  size?: ListRowSize;
  /** Figma: State=selected. */
  selected?: boolean;
  /** Makes the whole row a link. */
  href?: string;
}

/** Figma: List row. One item in a list of mail, people, files or records. Put rows inside a ul. */
export const ListRow = forwardRef<HTMLLIElement, ListRowProps>(function ListRow(
  { title, meta, leading, trailing, size = 'md', selected = false, href, className, ...rest },
  ref,
) {
  const md = size === 'md';
  const text = (
    <span className={cx('flex min-w-0 flex-1', md ? 'flex-col gap-2' : 'items-center gap-8')}>
      <span className={cx('truncate text-text-primary', md ? 'type-body-14-medium' : 'shrink-0 type-body-13-medium')}>{title}</span>
      {meta && <span className="truncate type-body-13-regular text-text-tertiary">{meta}</span>}
    </span>
  );
  const box = cx('flex w-full items-center gap-12 px-12', md ? 'h-row-list' : 'h-40');
  return (
    <li
      ref={ref}
      data-state={selected ? 'selected' : 'default'}
      data-selected={selected || undefined}
      data-size={size}
      className={cx('relative border-b border-border-subtle hover:bg-surface-hover data-selected:bg-surface-selected', className)}
      {...rest}
    >
      {href ? (
        <a href={href} aria-current={selected ? 'true' : undefined} className={cx(box, 'outline-none focus-visible:shadow-focus-default')}>
          {leading && <span className="flex shrink-0 items-center">{leading}</span>}
          {text}
          {trailing && <span className="flex shrink-0 items-center gap-8 type-caption-12-regular text-text-tertiary">{trailing}</span>}
        </a>
      ) : (
        <div className={box}>
          {leading && <span className="flex shrink-0 items-center">{leading}</span>}
          {text}
          {trailing && <span className="flex shrink-0 items-center gap-8 type-caption-12-regular text-text-tertiary">{trailing}</span>}
        </div>
      )}
    </li>
  );
});

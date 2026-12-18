import { forwardRef, type ReactNode, type TdHTMLAttributes } from 'react';
import { Icon, type IconName } from '../../icons';
import { Avatar, type AvatarTone } from '../avatar/Avatar';
import { cx } from '../../lib/cx';

export type TableCellKind = 'text' | 'text-meta' | 'person' | 'status' | 'number' | 'check' | 'custom';

export interface TableCellProps extends TdHTMLAttributes<HTMLTableCellElement> {
  /** Figma: Kind. */
  kind?: TableCellKind;
  /** Figma: Text (text, text-meta, person, number). */
  text?: ReactNode;
  /** Figma: Meta (text-meta). */
  meta?: ReactNode;
  /** Leading icon (text-meta). */
  icon?: IconName;
  /** Avatar initials and tone (person). */
  initials?: string;
  avatarTone?: AvatarTone;
  /** Figma: Content slot (status takes a Badge, check a Checkbox, custom anything). */
  children?: ReactNode;
}

/** Figma: Table cell. One cell of a Table row. Hover and selected colours come from the row. */
export const TableCell = forwardRef<HTMLTableCellElement, TableCellProps>(function TableCell(
  { kind = 'text', text, meta, icon, initials, avatarTone = 'neutral', children, className, ...rest },
  ref,
) {
  let body: ReactNode = children;
  if (kind === 'text') body = <span className="block truncate type-body-13-medium text-text-primary">{text}</span>;
  if (kind === 'number') body = <span className="type-body-13-regular tabular-nums text-text-primary">{text}</span>;
  if (kind === 'text-meta')
    body = (
      <span className="flex items-center gap-8">
        {icon && <Icon name={icon} size={16} className="shrink-0 text-icon-tertiary" />}
        <span className="flex min-w-0 flex-col">
          <span className="truncate type-body-13-medium text-text-primary">{text}</span>
          {meta && <span className="truncate type-caption-12-regular text-text-tertiary">{meta}</span>}
        </span>
      </span>
    );
  if (kind === 'person')
    body = (
      <span className="flex items-center gap-8">
        {initials && <Avatar initials={initials} tone={avatarTone} size={20} />}
        <span className="truncate type-body-13-regular text-text-primary">{text}</span>
      </span>
    );
  if (kind === 'custom') body = <span className="flex items-center gap-6">{children}</span>;
  return (
    <td
      ref={ref}
      data-kind={kind}
      className={cx(
        'h-row-table border-b border-border-subtle px-12 align-middle',
        kind === 'number' && 'text-right',
        kind === 'check' && 'w-44',
        className,
      )}
      {...rest}
    >
      {body}
    </td>
  );
});

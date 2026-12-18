import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { Icon } from '../../icons';
import { cx } from '../../lib/cx';
import { badgeTones, type BadgeTone } from '../badge/Badge';

export type TagTone = BadgeTone;

export interface TagProps extends HTMLAttributes<HTMLSpanElement> {
  /** Figma: Label. */
  children: ReactNode;
  /** Figma: Tone. Colors the dot only; the tag itself stays neutral. */
  tone?: TagTone;
  /** Figma: Removable. Shows the remove button when set. */
  onRemove?: () => void;
  /** Accessible name of the remove button. */
  removeLabel?: string;
}

/** Figma: Tag. A neutral label with a colored dot, for categories a person adds or removes. */
export const Tag = forwardRef<HTMLSpanElement, TagProps>(function Tag(
  { children, tone = 'neutral', onRemove, removeLabel, className, ...rest },
  ref,
) {
  return (
    <span
      ref={ref}
      data-tone={tone}
      className={cx(
        'inline-flex h-badge-height-md shrink-0 items-center gap-6 rounded-badge-radius border border-border-default bg-surface-sheet pl-8 type-caption-12-medium text-text-primary',
        onRemove ? 'pr-4' : 'pr-8',
        className,
      )}
      {...rest}
    >
      <span aria-hidden="true" className={cx('size-8 shrink-0 rounded-full', badgeTones[tone].subtle.dot)} />
      <span className="truncate">{children}</span>
      {onRemove && (
        <button
          type="button"
          aria-label={removeLabel ?? (typeof children === 'string' ? `Remove ${children}` : 'Remove')}
          onClick={onRemove}
          className="inline-flex size-16 shrink-0 cursor-pointer items-center justify-center rounded-4 text-icon-secondary outline-none hover:bg-interactive-ghost-hover focus-visible:shadow-focus-default"
        >
          <Icon name="close" size={12} />
        </button>
      )}
    </span>
  );
});

import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { Icon } from '../../icons';
import { cx } from '../../lib/cx';

export interface SuggestionRowProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Figma: Text. A follow-up the person can send in one click. */
  children: ReactNode;
}

/** Figma: Suggestion row. A suggested follow-up under an AI answer. Pressing it sends that text. */
export const SuggestionRow = forwardRef<HTMLButtonElement, SuggestionRowProps>(function SuggestionRow(
  { children, className, type = 'button', ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cx(
        'group flex w-full items-center gap-10 border-b border-border-subtle px-4 py-10 text-left outline-none cursor-pointer hover:bg-surface-hover focus-visible:shadow-focus-default',
        className,
      )}
      {...rest}
    >
      <Icon name="arrow-right" size={16} className="shrink-0 text-icon-tertiary group-hover:text-icon-primary" />
      <span className="flex-1 type-body-14-regular text-text-secondary group-hover:text-text-primary">{children}</span>
    </button>
  );
});

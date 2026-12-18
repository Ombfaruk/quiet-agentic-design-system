import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { Icon, type IconName } from '../../icons';
import { cx } from '../../lib/cx';

export interface PromptChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Figma: Prompt. A starter question, up to two lines. */
  prompt: ReactNode;
  /** Figma: Meta. What it uses, e.g. "Uses Salesforce and Gong". */
  meta?: ReactNode;
  /** Figma: Icon. */
  icon?: IconName;
}

/** Figma: Prompt chip. A starter prompt on an empty chat. Pressing it fills or sends the prompt. */
export const PromptChip = forwardRef<HTMLButtonElement, PromptChipProps>(function PromptChip(
  { prompt, meta, icon = 'sparkles', className, type = 'button', ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cx(
        'flex w-prompt-chip-width gap-10 rounded-12 border border-border-default bg-surface-sheet p-12 text-left outline-none cursor-pointer hover:bg-surface-hover focus-visible:shadow-focus-default',
        meta ? 'items-start' : 'items-center',
        className,
      )}
      {...rest}
    >
      <Icon name={icon} size={16} className="shrink-0 text-icon-secondary" />
      <span className="flex min-w-0 flex-1 flex-col gap-2">
        <span className="line-clamp-2 type-body-13-medium text-text-primary">{prompt}</span>
        {meta && <span className="truncate type-caption-12-regular text-text-tertiary">{meta}</span>}
      </span>
    </button>
  );
});

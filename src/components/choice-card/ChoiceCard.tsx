import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react';
import { type IconName } from '../../icons';
import { cx } from '../../lib/cx';
import { IconTile } from '../icon-tile/IconTile';
import { Radio } from '../radio/Radio';

export interface ChoiceCardProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'title'> {
  /** Figma: Title. */
  title: ReactNode;
  /** Figma: Description. */
  description?: ReactNode;
  /** Icon in the tile. */
  icon?: IconName;
  /** Figma: Show body + Body slot. */
  body?: ReactNode;
  /** Figma: Layout. */
  layout?: 'vertical' | 'horizontal';
}

/** Figma: Choice card. A large radio option with an icon, title and description. Group by name. */
export const ChoiceCard = forwardRef<HTMLInputElement, ChoiceCardProps>(function ChoiceCard(
  { title, description, icon = 'folder', body, layout = 'vertical', className, disabled, ...rest },
  ref,
) {
  return (
    <label
      data-layout={layout}
      className={cx(
        'group relative flex gap-12 p-16 rounded-card-radius border border-border-default bg-surface-sheet cursor-pointer',
        'hover:border-border-strong has-checked:border-border-selected has-checked:bg-interactive-primary-subtle has-focus-visible:shadow-focus-default',
        'has-disabled:cursor-not-allowed has-disabled:opacity-50',
        layout === 'vertical' ? 'flex-col' : 'items-center',
        className,
      )}
    >
      <span className={cx('flex items-start', layout === 'vertical' ? 'justify-between' : 'shrink-0')}>
        <IconTile icon={icon} size={32} className="group-has-checked:bg-status-info-subtle group-has-checked:text-status-info-icon" />
        {layout === 'vertical' && <Radio ref={ref} disabled={disabled} {...rest} />}
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="type-body-14-medium text-text-primary">{title}</span>
        {description && <span className="type-caption-12-regular text-text-secondary">{description}</span>}
        {body && <span className="mt-8">{body}</span>}
      </span>
      {layout === 'horizontal' && <Radio ref={ref} disabled={disabled} {...rest} />}
    </label>
  );
});

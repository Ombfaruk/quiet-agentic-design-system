import { forwardRef, useId, type HTMLAttributes, type ReactNode } from 'react';
import { Icon, type IconName } from '../../icons';
import { IconTile, type IconTileTone } from '../icon-tile/IconTile';
import { IconButton } from '../icon-button/IconButton';
import { cx } from '../../lib/cx';

export type NodeType = 'trigger' | 'action' | 'ai' | 'condition' | 'delay';

export interface NodeCardProps extends HTMLAttributes<HTMLElement> {
  /** Figma: Type. Picks the tile icon, colour and type label. */
  type: NodeType;
  /** Figma: Name. What this step does, e.g. "Send Slack message". */
  name: ReactNode;
  /** Figma: Body slot. A one or two line summary of the settings. */
  summary?: ReactNode;
  /** Anything else in the body under the summary. */
  children?: ReactNode;
  /** Figma: State=error. Shown under the summary; the card border turns red. */
  error?: ReactNode;
  /** Figma: State=selected. */
  selected?: boolean;
  /** Makes the name a button that selects the card. */
  onSelect?: () => void;
  /** Shows the more button. */
  onMore?: () => void;
  /** Figma: Show footer + Meta, e.g. "Last run 2h ago". */
  meta?: ReactNode;
  /** Figma: Show footer + Count, e.g. "1,204 runs". */
  count?: ReactNode;
  /** Heading level of the name. Use the next level under the page's own heading. */
  titleAs?: 'h2' | 'h3' | 'h4';
}

const types: Record<NodeType, { icon: IconName; tone: IconTileTone; label: string }> = {
  trigger: { icon: 'flash', tone: 'neutral', label: 'Trigger' },
  action: { icon: 'send', tone: 'info', label: 'Action' },
  ai: { icon: 'sparkles', tone: 'violet', label: 'AI step' },
  condition: { icon: 'branch', tone: 'warning', label: 'Condition' },
  delay: { icon: 'clock', tone: 'teal', label: 'Delay' },
};

/** Figma: Node card. One step on a workflow canvas: trigger, action, AI step, condition or delay. */
export const NodeCard = forwardRef<HTMLElement, NodeCardProps>(function NodeCard(
  { type, name, summary, children, error, selected = false, onSelect, onMore, meta, count, titleAs: Title = 'h3', className, ...rest },
  ref,
) {
  const id = useId();
  const t = types[type];
  return (
    <article
      ref={ref}
      aria-labelledby={id}
      data-type={type}
      data-state={error ? 'error' : selected ? 'selected' : 'default'}
      className={cx(
        'relative flex w-node-card-width flex-col overflow-hidden rounded-12 border bg-card-bg',
        error ? 'border-status-critical-border shadow-elevation-xs' : selected ? 'border-border-focus shadow-focus-default' : 'border-card-border shadow-elevation-xs',
        className,
      )}
      {...rest}
    >
      <div className="flex items-center gap-10 p-12">
        <IconTile icon={t.icon} tone={t.tone} size={32} />
        <div className="flex min-w-0 flex-1 flex-col">
          <span className="type-label-11-medium text-text-tertiary">{t.label}</span>
          <Title id={id} className="truncate type-body-13-semibold text-text-primary">
            {onSelect ? (
              <button type="button" aria-pressed={selected} onClick={onSelect} className="text-left outline-none cursor-pointer after:absolute after:inset-0 after:rounded-12 focus-visible:after:shadow-focus-default">
                {name}
              </button>
            ) : (
              name
            )}
          </Title>
        </div>
        {onMore && <IconButton icon="more" label="Step actions" variant="ghost" size="xs" onClick={onMore} aria-haspopup="menu" className="relative z-10" />}
      </div>
      {(summary || children || error) && (
        <div className="flex flex-col gap-6 px-12 pb-12">
          {summary && <p className="rounded-8 bg-surface-muted px-10 py-8 type-caption-12-regular text-text-secondary">{summary}</p>}
          {children}
          {error && (
            <p className="flex items-center gap-6 type-caption-12-medium text-status-critical-text">
              <Icon name="error" size={12} className="text-status-critical-icon" />
              {error}
            </p>
          )}
        </div>
      )}
      {(meta || count) && (
        <div className="flex items-center justify-between gap-6 border-t border-card-border bg-card-footer-bg px-12 py-8 type-caption-12-regular text-text-tertiary">
          <span>{meta}</span>
          <span>{count}</span>
        </div>
      )}
    </article>
  );
});

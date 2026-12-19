import { forwardRef, useId, type HTMLAttributes, type ReactNode } from 'react';
import { ProgressBar, type ProgressTone } from '../progress-bar/ProgressBar';
import { useFloating } from '../../lib/use-floating';
import { cx } from '../../lib/cx';

export type ContextMeterLevel = 'ok' | 'warning' | 'full';
export type ContextMeterLayout = 'trigger' | 'card';

export interface ContextMeterProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** Tokens in the context window now. */
  used: number;
  /** The model's context window, in tokens. */
  limit: number;
  /** Figma: Input tokens row. */
  inputTokens?: number;
  /** Figma: Output tokens row. */
  outputTokens?: number;
  /** Figma: Cache read row. */
  cacheRead?: number;
  /** Figma: Cost so far row, already formatted, e.g. "$0.42". */
  cost?: ReactNode;
  /** Share of the limit where the level turns to warning. Default 0.75. */
  warnAt?: number;
  /** Figma: Layout. trigger is the small ring for a toolbar and opens the card; card is the panel on its own. */
  layout?: ContextMeterLayout;
  /** Figma: Note. Replaces the default note for warning and full. */
  note?: ReactNode;
  /** Figma: Actions. Shown when full, e.g. Summarise chat and New chat buttons. */
  actions?: ReactNode;
  /** Figma: Title. */
  title?: string;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  align?: 'start' | 'end';
  /** Which side of the trigger the card opens on. top suits a composer at the bottom of the screen. */
  side?: 'top' | 'bottom';
}

/** Which level a share of the context window is at. */
export function contextLevel(used: number, limit: number, warnAt = 0.75): ContextMeterLevel {
  const share = limit > 0 ? used / limit : 0;
  if (share >= 1) return 'full';
  if (share >= warnAt) return 'warning';
  return 'ok';
}

const compact = (n: number) => (n >= 1000 ? `${Math.round(n / 100) / 10}k`.replace('.0k', 'k') : String(n));
const full = (n: number) => n.toLocaleString('en-US');

const looks: Record<ContextMeterLevel, { arc: string; text: string; tone: ProgressTone; note: string; noteBox: string }> = {
  ok: { arc: 'text-icon-secondary', text: 'text-text-secondary', tone: 'brand', note: '', noteBox: '' },
  warning: {
    arc: 'text-status-warning-icon',
    text: 'text-status-warning-text',
    tone: 'warning',
    note: 'Older turns get summarised soon so the agent keeps the thread.',
    noteBox: 'bg-status-warning-subtle text-status-warning-text',
  },
  full: {
    arc: 'text-status-critical-icon',
    text: 'text-status-critical-text',
    tone: 'critical',
    note: 'The agent can’t take in more. Start a new chat or summarise this one.',
    noteBox: 'bg-status-critical-subtle text-status-critical-text',
  },
};

function Ring({ share, className }: { share: number; className: string }) {
  const r = 6;
  const c = 2 * Math.PI * r;
  return (
    <svg width={16} height={16} viewBox="0 0 16 16" aria-hidden="true" focusable="false" className="shrink-0 -rotate-90">
      <circle cx={8} cy={8} r={r} fill="none" stroke="currentColor" strokeWidth={2} className="text-data-track" />
      <circle cx={8} cy={8} r={r} fill="none" stroke="currentColor" strokeWidth={2} strokeDasharray={`${c * Math.min(share, 1)} ${c}`} className={className} />
    </svg>
  );
}

/** Figma: Context meter. How full the model's context window is, with tokens and cost. */
export const ContextMeter = forwardRef<HTMLDivElement, ContextMeterProps>(function ContextMeter(
  {
    used,
    limit,
    inputTokens,
    outputTokens,
    cacheRead,
    cost,
    warnAt = 0.75,
    layout = 'trigger',
    note,
    actions,
    title = 'Context window',
    open,
    defaultOpen,
    onOpenChange,
    align = 'end',
    side = 'top',
    className,
    ...rest
  },
  ref,
) {
  const share = limit > 0 ? used / limit : 0;
  const level = contextLevel(used, limit, warnAt);
  const look = looks[level];
  const pct = Math.min(100, Math.round(share * 100));
  const label = level === 'full' ? 'Full' : `${pct}%`;
  const titleId = useId();
  const { open: isOpen, setOpen, rootRef, setTrigger, id: panelId } = useFloating({ open, defaultOpen, onOpenChange });
  const rows: [string, ReactNode][] = [];
  if (inputTokens !== undefined) rows.push(['Input tokens', full(inputTokens)]);
  if (outputTokens !== undefined) rows.push(['Output tokens', full(outputTokens)]);
  if (cacheRead !== undefined) rows.push(['Cache read', full(cacheRead)]);
  if (cost !== undefined) rows.push(['Cost so far', cost]);
  const noteText = note ?? look.note;

  const card = (extra?: string, id?: string) => (
    <div
      ref={ref}
      id={id}
      role={layout === 'trigger' ? 'dialog' : 'group'}
      aria-labelledby={titleId}
      data-level={level}
      className={cx('flex w-context-meter-width flex-col gap-12 rounded-card-radius border border-card-border bg-card-bg p-16 shadow-elevation-sm', extra, layout === 'card' && className)}
      {...(layout === 'card' ? rest : {})}
    >
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-8">
          <h3 id={titleId} className="type-body-13-medium text-text-primary">
            {title}
          </h3>
          <span className={cx('type-caption-12-medium', look.text)}>{label}</span>
        </div>
        <span className="type-caption-12-regular text-text-tertiary">
          {compact(used)} of {compact(limit)} tokens
        </span>
      </div>
      <ProgressBar value={pct} tone={look.tone} size="sm" label={`${title} used`} fill />
      {rows.length > 0 && (
        <dl className="flex flex-col gap-8">
          {rows.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-8">
              <dt className="type-caption-12-regular text-text-secondary">{k}</dt>
              <dd className="type-caption-12-medium text-text-primary">{v}</dd>
            </div>
          ))}
        </dl>
      )}
      {level !== 'ok' && noteText && <p className={cx('rounded-8 px-10 py-8 type-caption-12-regular', look.noteBox)}>{noteText}</p>}
      {level === 'full' && actions && <div className="flex justify-end gap-8">{actions}</div>}
    </div>
  );

  if (layout === 'card') return card();
  return (
    <span ref={rootRef} className={cx('relative inline-flex', className)} {...(rest as HTMLAttributes<HTMLSpanElement>)} data-level={level}>
      <button
        ref={setTrigger}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-controls={isOpen ? panelId : undefined}
        aria-label={`${title}: ${level === 'full' ? 'full' : `${pct}% used`}`}
        onClick={() => setOpen(!isOpen)}
        className="inline-flex h-control-xs items-center gap-6 rounded-8 border border-border-default px-8 hover:bg-interactive-ghost-hover focus-visible:shadow-focus-default outline-none"
      >
        <Ring share={share} className={look.arc} />
        <span className={cx('type-caption-12-medium', look.text)}>{label}</span>
      </button>
      {isOpen && card(cx('absolute z-10', side === 'top' ? 'bottom-full mb-4' : 'top-full mt-4', align === 'end' ? 'right-0' : 'left-0'), panelId)}
    </span>
  );
});

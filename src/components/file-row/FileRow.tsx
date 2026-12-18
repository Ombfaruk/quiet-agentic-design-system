import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { ProgressBar } from '../progress-bar/ProgressBar';
import { Button } from '../button/Button';
import { cx } from '../../lib/cx';

export type FileRowLayout = 'row' | 'chip';
export type FileRowState = 'done' | 'uploading' | 'failed';
export type FileTypeTone = 'neutral' | 'info' | 'success' | 'critical' | 'violet' | 'warning';

export interface FileRowProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma: Name. */
  name: string;
  /** Figma: Meta. Size, owner, date; or the error when failed. */
  meta?: ReactNode;
  /** Figma: Type. Short label in the tile, e.g. PDF. Defaults to the file extension. */
  type?: string;
  /** Tile colour. Defaults from the type: PDF red, DOC blue, XLS and CSV green, images violet. */
  typeTone?: FileTypeTone;
  /** Figma: Layout. row in lists, chip inside a composer or comment. */
  layout?: FileRowLayout;
  /** Figma: State. */
  state?: FileRowState;
  /** Upload progress, 0 to 100 (uploading). */
  progress?: number;
  /** Figma: Actions slot. Icon buttons such as download and remove. */
  actions?: ReactNode;
  /** Shows a Retry button when failed. */
  onRetry?: () => void;
}

const toneFor = (t: string): FileTypeTone => {
  const x = t.toLowerCase();
  if (x === 'pdf') return 'critical';
  if (['doc', 'docx', 'txt', 'md'].includes(x)) return 'info';
  if (['xls', 'xlsx', 'csv'].includes(x)) return 'success';
  if (['png', 'jpg', 'jpeg', 'gif', 'svg', 'webp'].includes(x)) return 'violet';
  if (['zip', 'ppt', 'pptx', 'key'].includes(x)) return 'warning';
  return 'neutral';
};

const tileTones: Record<FileTypeTone, string> = {
  neutral: 'bg-status-neutral-subtle text-status-neutral-text',
  info: 'bg-status-info-subtle text-status-info-text',
  success: 'bg-status-success-subtle text-status-success-text',
  critical: 'bg-status-critical-subtle text-status-critical-text',
  violet: 'bg-status-violet-subtle text-status-violet-text',
  warning: 'bg-status-warning-subtle text-status-warning-text',
};

/** Figma: File row. One attached or uploading file. */
export const FileRow = forwardRef<HTMLDivElement, FileRowProps>(function FileRow(
  { name, meta, type, typeTone, layout = 'row', state = 'done', progress = 0, actions, onRetry, className, ...rest },
  ref,
) {
  const kind = (type ?? name.split('.').pop() ?? '').slice(0, 4).toUpperCase();
  const chip = layout === 'chip';
  const failed = state === 'failed';
  return (
    <div
      ref={ref}
      data-state={state}
      data-layout={layout}
      aria-busy={state === 'uploading' || undefined}
      className={cx(
        'flex items-center border bg-surface-sheet',
        chip ? 'w-file-chip-width gap-8 rounded-8 px-8 py-6' : 'gap-12 rounded-10 px-12 py-10',
        failed ? 'border-status-critical-border' : 'border-border-default',
        className,
      )}
      {...rest}
    >
      <span
        aria-hidden="true"
        className={cx('inline-flex shrink-0 items-center justify-center type-micro-10-medium', chip ? 'size-28 rounded-6' : 'size-36 rounded-8', tileTones[typeTone ?? toneFor(kind)])}
      >
        {kind}
      </span>
      <div className={cx('flex min-w-0 flex-1 flex-col', !chip && 'gap-4')}>
        <span className={cx('truncate text-text-primary', chip ? 'type-caption-12-medium' : 'type-body-13-medium')}>{name}</span>
        {state === 'uploading' && !chip && <ProgressBar value={progress} size="sm" label={`Uploading ${name}`} fill />}
        {meta && (
          <span className={cx('truncate type-caption-12-regular', failed ? 'text-status-critical-text' : 'text-text-tertiary')}>
            {state === 'uploading' && chip ? `Uploading… ${progress}%` : meta}
          </span>
        )}
      </div>
      {(actions || (failed && onRetry)) && (
        <div className="flex shrink-0 items-center gap-2">
          {failed && onRetry && <Button variant="secondary" size="xs" onClick={onRetry}>Retry</Button>}
          {actions}
        </div>
      )}
    </div>
  );
});

import { forwardRef, useRef, useState, type DragEvent, type HTMLAttributes, type ReactNode } from 'react';
import { IconTile } from '../icon-tile/IconTile';
import { cx } from '../../lib/cx';

export interface DropZoneRejection {
  file: File;
  reason: 'size' | 'type';
  message: string;
}

export interface DropZoneProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onDrop'> {
  /** Gets the files that passed the checks. */
  onFiles?: (files: File[]) => void;
  /** Gets the files that failed, with a message for each. */
  onReject?: (rejections: DropZoneRejection[]) => void;
  /** Same as the input accept attribute, e.g. ".pdf,.docx,image/png". */
  accept?: string;
  /** Largest file, in bytes. */
  maxSize?: number;
  multiple?: boolean;
  /** Figma: Hint. Accepted types and size limit. */
  hint?: ReactNode;
  /** Figma: State error. Shown in place of the hint. Overrides the built-in size and type messages. */
  error?: ReactNode;
  /** Figma: State disabled. */
  disabled?: boolean;
  /** Figma: disabled title. Says why uploads are off. */
  disabledReason?: ReactNode;
  /** Figma: Title, before the browse link. */
  label?: string;
  browseLabel?: string;
}

const mb = (n: number) => `${Math.round((n / 1024 / 1024) * 10) / 10} MB`.replace('.0 MB', ' MB');

function accepts(file: File, accept?: string) {
  if (!accept) return true;
  const name = file.name.toLowerCase();
  return accept.split(',').map((a) => a.trim().toLowerCase()).some((a) => {
    if (!a) return false;
    if (a.startsWith('.')) return name.endsWith(a);
    if (a.endsWith('/*')) return file.type.startsWith(a.slice(0, -1));
    return file.type === a;
  });
}

/** Figma: Drop zone. A dashed area to drop files on or browse for them. */
export const DropZone = forwardRef<HTMLDivElement, DropZoneProps>(function DropZone(
  {
    onFiles,
    onReject,
    accept,
    maxSize,
    multiple = true,
    hint,
    error,
    disabled = false,
    disabledReason = 'Uploads are off here',
    label = 'Drop files here or',
    browseLabel = 'browse',
    className,
    ...rest
  },
  ref,
) {
  const input = useRef<HTMLInputElement>(null);
  const depth = useRef(0);
  const [over, setOver] = useState(false);
  const [count, setCount] = useState(0);
  const [ownError, setOwnError] = useState<string>();
  const shownError = error ?? ownError;
  const state = disabled ? 'disabled' : over ? 'drag-over' : shownError ? 'error' : 'default';

  const take = (list: FileList | null) => {
    if (!list || disabled) return;
    const files = Array.from(list).slice(0, multiple ? undefined : 1);
    const ok: File[] = [];
    const bad: DropZoneRejection[] = [];
    for (const f of files) {
      if (!accepts(f, accept)) bad.push({ file: f, reason: 'type', message: `${f.name} isn’t a file type this takes.` });
      else if (maxSize !== undefined && f.size > maxSize) bad.push({ file: f, reason: 'size', message: `${f.name} is ${mb(f.size)}. The limit is ${mb(maxSize)}.` });
      else ok.push(f);
    }
    setOwnError(bad.length ? bad.map((b) => b.message).join(' ') : undefined);
    if (bad.length) onReject?.(bad);
    if (ok.length) onFiles?.(ok);
  };
  const onDragEnter = (e: DragEvent) => {
    if (disabled) return;
    e.preventDefault();
    depth.current += 1;
    setOver(true);
    setCount(e.dataTransfer?.items?.length ?? 0);
  };
  const onDragLeave = (e: DragEvent) => {
    e.preventDefault();
    depth.current = Math.max(0, depth.current - 1);
    if (depth.current === 0) setOver(false);
  };

  return (
    <div
      ref={ref}
      data-state={state}
      aria-disabled={disabled || undefined}
      onDragEnter={onDragEnter}
      onDragOver={(e) => {
        if (!disabled) e.preventDefault();
      }}
      onDragLeave={onDragLeave}
      onDrop={(e) => {
        e.preventDefault();
        depth.current = 0;
        setOver(false);
        take(e.dataTransfer?.files ?? null);
      }}
      className={cx(
        'flex flex-col items-center gap-12 rounded-12 border border-dashed p-24 text-center',
        state === 'default' && 'border-border-strong bg-surface-sheet',
        state === 'drag-over' && 'border-border-selected bg-surface-selected',
        state === 'error' && 'border-status-critical-border bg-surface-sheet',
        state === 'disabled' && 'border-border-default bg-surface-muted',
        className,
      )}
      {...rest}
    >
      <IconTile icon={state === 'error' ? 'alert' : 'upload'} tone={state === 'error' ? 'critical' : 'neutral'} size={32} className={disabled ? 'opacity-50' : undefined} />
      <div className="flex flex-col gap-4">
        <span className={cx('type-body-13-medium', disabled ? 'text-text-disabled' : 'text-text-primary')}>
          {disabled ? (
            disabledReason
          ) : over ? (
            count > 0 ? `Drop to add ${count} ${count === 1 ? 'file' : 'files'}` : 'Drop to add files'
          ) : (
            <>
              {label}{' '}
              <button
                type="button"
                onClick={() => input.current?.click()}
                className="rounded-4 text-text-link underline-offset-2 outline-none hover:underline focus-visible:shadow-focus-default"
              >
                {browseLabel}
              </button>
            </>
          )}
        </span>
        <span aria-live="polite" className={cx('type-caption-12-regular', state === 'error' ? 'text-status-critical-text' : disabled ? 'text-text-disabled' : 'text-text-tertiary')}>
          {state === 'error' ? shownError : hint}
        </span>
      </div>
      <input
        ref={input}
        type="file"
        tabIndex={-1}
        aria-hidden="true"
        className="sr-only"
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        onChange={(e) => {
          take(e.target.files);
          e.target.value = '';
        }}
      />
    </div>
  );
});

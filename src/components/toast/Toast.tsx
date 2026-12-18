import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { Icon, type IconName } from '../../icons';
import { cx } from '../../lib/cx';

export type ToastKind = 'default' | 'success' | 'error' | 'loading';

export interface ToastProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma: Kind. */
  kind?: ToastKind;
  /** Figma: Message. */
  children: ReactNode;
  /** Figma: Action + Action text (for example Undo). */
  actionLabel?: string;
  onAction?: () => void;
  /** Shows the close button when set. */
  onClose?: () => void;
  closeLabel?: string;
}

export const toastKinds: Record<ToastKind, { name: IconName; icon: string }> = {
  default: { name: 'info', icon: 'text-icon-inverse' },
  success: { name: 'success', icon: 'text-status-success-solid' },
  error: { name: 'error', icon: 'text-status-critical-solid' },
  loading: { name: 'loader', icon: 'text-icon-inverse animate-spin' },
};

/** Figma: Toast. A short dark message that confirms what just happened. Errors use role alert. */
export const Toast = forwardRef<HTMLDivElement, ToastProps>(function Toast(
  { kind = 'default', children, actionLabel, onAction, onClose, closeLabel = 'Close', className, ...rest },
  ref,
) {
  const k = toastKinds[kind];
  return (
    <div
      ref={ref}
      role={kind === 'error' ? 'alert' : 'status'}
      aria-busy={kind === 'loading' || undefined}
      data-kind={kind}
      className={cx(
        'flex w-toast-width max-w-full items-center gap-10 px-14 py-10 rounded-overlay-radius bg-surface-inverse shadow-elevation-lg',
        className,
      )}
      {...rest}
    >
      <Icon name={k.name} size={16} className={cx('shrink-0', k.icon)} />
      <p className="min-w-0 flex-1 type-body-13-medium text-text-inverse">{children}</p>
      {actionLabel && (
        <button
          type="button"
          onClick={onAction}
          className="shrink-0 rounded-4 type-body-13-semibold text-text-inverse outline-none hover:underline focus-visible:shadow-focus-default"
        >
          {actionLabel}
        </button>
      )}
      {onClose && (
        <button
          type="button"
          aria-label={closeLabel}
          onClick={onClose}
          className="flex size-20 shrink-0 items-center justify-center rounded-4 text-icon-inverse outline-none focus-visible:shadow-focus-default"
        >
          <Icon name="close" size={14} />
        </button>
      )}
    </div>
  );
});

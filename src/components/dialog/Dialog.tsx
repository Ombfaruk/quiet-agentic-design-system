import { type ReactNode } from 'react';
import * as RD from '@radix-ui/react-dialog';
import { Icon, type IconName } from '../../icons';
import { IconButton } from '../icon-button/IconButton';
import { cx } from '../../lib/cx';

export type DialogSize = 'sm' | 'md' | 'lg';
export type DialogKind = 'default' | 'confirm';

export interface DialogProps {
  /** Controlled open state. */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Element that opens the dialog (for example a Button). */
  trigger?: ReactNode;
  /** Figma: Title. */
  title: ReactNode;
  /** Figma: Show description + Description. */
  description?: ReactNode;
  /** Figma: Kind. confirm = short question with an icon tile and right-aligned actions. */
  kind?: DialogKind;
  /** Figma: Size (width 400 / 560 / 720). */
  size?: DialogSize;
  /** Icon in the confirm tile. Figma default: delete. */
  icon?: IconName;
  /** Figma: Footer start slot (default kind only). */
  footerStart?: ReactNode;
  /** Figma: Footer actions slot. */
  footerActions?: ReactNode;
  /** Figma: Body slot. */
  children?: ReactNode;
  className?: string;
}

const widths: Record<DialogSize, string> = {
  sm: 'w-overlay-width-sm',
  md: 'w-overlay-width-md',
  lg: 'w-overlay-width-lg',
};

/** Modal dialog built on Radix Dialog: focus trap, Escape to close, scroll lock. */
export function Dialog({
  open,
  defaultOpen,
  onOpenChange,
  trigger,
  title,
  description,
  kind = 'default',
  size = kind === 'confirm' ? 'sm' : 'md',
  icon = 'delete',
  footerStart,
  footerActions,
  children,
  className,
}: DialogProps) {
  const confirm = kind === 'confirm';
  return (
    <RD.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      {trigger && <RD.Trigger asChild>{trigger}</RD.Trigger>}
      <RD.Portal>
        <RD.Overlay className="fixed inset-0 bg-surface-overlay" />
        <RD.Content
          data-kind={kind}
          data-size={size}
          {...(description ? {} : { 'aria-describedby': undefined })}
          className={cx(
            'fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 max-w-full flex flex-col overflow-hidden outline-none',
            'bg-overlay-bg border border-border-default rounded-overlay-radius shadow-elevation-lg text-text-primary',
            widths[size],
            className,
          )}
        >
          <div className={cx('flex items-start gap-12 px-20', confirm ? 'pt-20 pb-8' : size === 'lg' ? 'pt-20 pb-12' : 'pt-16 pb-12')}>
            {confirm && (
              <span className="flex size-32 shrink-0 items-center justify-center rounded-8 bg-status-critical-subtle text-status-critical-icon">
                <Icon name={icon} size={16} />
              </span>
            )}
            <div className="flex min-w-0 flex-1 flex-col gap-4">
              <RD.Title className="type-title-16 text-text-primary">{title}</RD.Title>
              {description ? (
                <RD.Description className="type-body-13-regular text-text-secondary">{description}</RD.Description>
              ) : null}
            </div>
            {!confirm && (
              <RD.Close asChild>
                <IconButton icon="close" label="Close" variant="ghost" size="sm" />
              </RD.Close>
            )}
          </div>
          {children && <div className="flex flex-col gap-16 px-20 pb-20">{children}</div>}
          {(footerStart || footerActions) &&
            (confirm ? (
              <div className="flex items-center justify-end gap-8 px-20 py-16">{footerActions}</div>
            ) : (
              <div className="flex items-center justify-between gap-8 px-20 pt-12 pb-16 bg-card-footer-bg border-t border-border-subtle">
                <div className="flex items-center gap-8">{footerStart}</div>
                <div className="flex items-center gap-8">{footerActions}</div>
              </div>
            ))}
        </RD.Content>
      </RD.Portal>
    </RD.Root>
  );
}

/** Wrap a footer button in DialogClose to close the dialog when it is pressed. */
export const DialogClose = RD.Close;

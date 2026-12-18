import { type ReactNode } from 'react';
import * as RD from '@radix-ui/react-dialog';
import { IconButton } from '../icon-button/IconButton';
import { cx } from '../../lib/cx';

export type DrawerSize = 'md' | 'lg';

export interface DrawerProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Element that opens the drawer (for example a Button or a table row action). */
  trigger?: ReactNode;
  /** Figma: Title. */
  title: ReactNode;
  /** Figma: Meta. One line of context under the title. */
  meta?: ReactNode;
  /** Figma: Header actions slot (ghost sm IconButtons). */
  headerActions?: ReactNode;
  /** Figma: Show footer + Footer actions slot. */
  footerActions?: ReactNode;
  /** Figma: Size (width 420 / 560). */
  size?: DrawerSize;
  /** Figma: Body slot. */
  children?: ReactNode;
  closeLabel?: string;
  className?: string;
}

const widths: Record<DrawerSize, string> = { md: 'w-drawer-width-md', lg: 'w-drawer-width-lg' };

/** Figma: Drawer. A panel that slides in from the right to show one record without leaving the page. Built on Radix Dialog. */
export function Drawer({
  open,
  defaultOpen,
  onOpenChange,
  trigger,
  title,
  meta,
  headerActions,
  footerActions,
  size = 'md',
  children,
  closeLabel = 'Close',
  className,
}: DrawerProps) {
  return (
    <RD.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      {trigger && <RD.Trigger asChild>{trigger}</RD.Trigger>}
      <RD.Portal>
        <RD.Overlay className="fixed inset-0 bg-surface-overlay" />
        <RD.Content
          data-size={size}
          {...(meta ? {} : { 'aria-describedby': undefined })}
          className={cx(
            'fixed top-0 right-0 bottom-0 flex max-w-full flex-col outline-none',
            'bg-overlay-bg border border-border-default rounded-l-16 shadow-elevation-lg text-text-primary',
            widths[size],
            className,
          )}
        >
          <div className="flex items-start gap-12 py-16 pr-12 pl-20 border-b border-border-subtle">
            <div className="flex min-w-0 flex-1 flex-col gap-2">
              <RD.Title className="type-title-16 text-text-primary">{title}</RD.Title>
              {meta && <RD.Description className="type-caption-12-regular text-text-tertiary">{meta}</RD.Description>}
            </div>
            {headerActions && <div className="flex shrink-0 gap-4">{headerActions}</div>}
            <RD.Close asChild>
              <IconButton icon="close" label={closeLabel} variant="ghost" size="sm" />
            </RD.Close>
          </div>
          <div className="flex flex-1 flex-col gap-16 overflow-y-auto p-20">{children}</div>
          {footerActions && <div className="flex justify-end gap-8 px-20 py-12 border-t border-border-subtle">{footerActions}</div>}
        </RD.Content>
      </RD.Portal>
    </RD.Root>
  );
}

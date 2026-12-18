import { cloneElement, forwardRef, isValidElement, useId, type HTMLAttributes, type ReactElement, type ReactNode, type Ref } from 'react';
import { IconButton } from '../icon-button/IconButton';
import { useFloating } from '../../lib/use-floating';
import { cx } from '../../lib/cx';

export type PopoverSize = 'sm' | 'md';

export interface PopoverProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Figma: Size (width 280 / 360). */
  size?: PopoverSize;
  /** Figma: Title. With Show header, the header shows the title and a close button. */
  title?: ReactNode;
  /** Figma: Show header. */
  showHeader?: boolean;
  /** Figma: Show footer + Footer actions slot (usually ghost and primary xs Buttons). */
  footerActions?: ReactNode;
  /** Figma: Body slot. */
  children?: ReactNode;
  /** Button that opens the popover. Without it the panel renders on its own. */
  trigger?: ReactElement<Record<string, unknown>>;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Runs when the close button is pressed (panel without a trigger). */
  onClose?: () => void;
  closeLabel?: string;
  align?: 'start' | 'end';
}

const widths: Record<PopoverSize, string> = { sm: 'w-popover-width-sm', md: 'w-popover-width-md' };

/** Figma: Popover. A small non-modal panel anchored to a button, for quick settings like filters. */
export const Popover = forwardRef<HTMLDivElement, PopoverProps>(function Popover(
  {
    size = 'md',
    title,
    showHeader = Boolean(title),
    footerActions,
    children,
    trigger,
    open,
    defaultOpen,
    onOpenChange,
    onClose,
    closeLabel = 'Close',
    align = 'start',
    className,
    ...rest
  },
  ref,
) {
  const { open: isOpen, setOpen, close, rootRef, setTrigger, id: panelId } = useFloating({ open, defaultOpen, onOpenChange });
  const titleId = useId();
  const panel = (extra?: string, id?: string, onCloseClick?: () => void) => (
    <div
      ref={ref as Ref<HTMLDivElement>}
      id={id}
      role="dialog"
      aria-labelledby={showHeader && title ? titleId : undefined}
      data-size={size}
      className={cx(
        'flex flex-col rounded-overlay-radius border border-border-default bg-overlay-bg shadow-elevation-md',
        widths[size],
        extra,
        className,
      )}
      {...rest}
    >
      {showHeader && (
        <div className="flex items-center justify-between gap-8 pt-10 pr-8 pb-6 pl-14">
          <h2 id={titleId} className="type-body-13-semibold text-text-primary">
            {title}
          </h2>
          {onCloseClick && <IconButton icon="close" label={closeLabel} variant="ghost" size="xs" onClick={onCloseClick} />}
        </div>
      )}
      <div className={cx('flex flex-col gap-8 px-14 pb-14', showHeader ? 'pt-4' : 'pt-14')}>{children}</div>
      {footerActions && <div className="flex justify-end gap-8 px-14 py-10 border-t border-border-subtle">{footerActions}</div>}
    </div>
  );
  if (!trigger) return panel(undefined, undefined, onClose);
  const t = isValidElement(trigger)
    ? cloneElement(trigger, {
        ref: setTrigger,
        'aria-haspopup': 'dialog',
        'aria-expanded': isOpen,
        'aria-controls': isOpen ? panelId : undefined,
        onClick: () => setOpen(!isOpen),
      })
    : trigger;
  return (
    <span ref={rootRef} className="relative inline-flex">
      {t}
      {isOpen && panel(cx('absolute top-full z-10 mt-4', align === 'end' ? 'right-0' : 'left-0'), panelId, () => close())}
    </span>
  );
});

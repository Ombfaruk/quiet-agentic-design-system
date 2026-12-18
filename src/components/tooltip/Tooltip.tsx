import { cloneElement, isValidElement, useId, useState, type ReactElement, type ReactNode } from 'react';
import { Keycap } from '../keycap/Keycap';
import { cx } from '../../lib/cx';

export type TooltipKind = 'plain' | 'shortcut' | 'rich';

export interface TooltipProps {
  /** Figma: Kind. shortcut adds a Keycap; rich adds a title and wraps text. */
  kind?: TooltipKind;
  /** Figma: Label (plain, shortcut) or Description (rich). */
  content: ReactNode;
  /** Figma: Title (rich only). */
  title?: ReactNode;
  /** Figma: Shortcut key (shortcut only). */
  shortcut?: string;
  /** The element that shows the tooltip on hover and focus. Must accept a ref-less aria-describedby. */
  children: ReactElement<{ 'aria-describedby'?: string }>;
  /** Controlled open state (for docs and tests). */
  open?: boolean;
  defaultOpen?: boolean;
  className?: string;
}

/** Figma: Tooltip. A small dark label shown on hover and keyboard focus. Never put actions in it. */
export function Tooltip({ kind = 'plain', content, title, shortcut, children, open: openProp, defaultOpen = false, className }: TooltipProps) {
  const [inner, setInner] = useState(defaultOpen);
  const open = openProp ?? inner;
  const id = useId();
  const set = (v: boolean) => openProp === undefined && setInner(v);
  const trigger = isValidElement(children) ? cloneElement(children, { 'aria-describedby': open ? id : undefined }) : children;
  return (
    <span
      className="relative inline-flex"
      onMouseEnter={() => set(true)}
      onMouseLeave={() => set(false)}
      onFocus={() => set(true)}
      onBlur={() => set(false)}
      onKeyDown={(e) => e.key === 'Escape' && set(false)}
    >
      {trigger}
      {open && (
        <span
          role="tooltip"
          id={id}
          data-kind={kind}
          className={cx(
            'absolute bottom-full left-1/2 z-10 mb-6 -translate-x-1/2 rounded-6 bg-tooltip-bg text-tooltip-fg shadow-elevation-md',
            kind === 'rich'
              ? 'flex w-tooltip-width-rich flex-col gap-2 px-10 py-8'
              : 'flex min-h-tooltip-height items-center gap-8 whitespace-nowrap px-8 type-caption-12-medium',
            className,
          )}
        >
          {kind === 'rich' ? (
            <>
              {title && <span className="type-caption-12-semibold">{title}</span>}
              <span className="type-caption-12-regular">{content}</span>
            </>
          ) : (
            <>
              <span>{content}</span>
              {kind === 'shortcut' && shortcut && <Keycap size="sm" tone="inverse">{shortcut}</Keycap>}
            </>
          )}
        </span>
      )}
    </span>
  );
}

import {
  cloneElement,
  forwardRef,
  isValidElement,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactElement,
  type ReactNode,
  type Ref,
} from 'react';
import { MenuContext } from './MenuContext';
import { useFloating } from '../../lib/use-floating';
import { cx } from '../../lib/cx';

export type MenuKind = 'actions' | 'select';

export interface MenuProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** Figma: Kind. actions = commands; select = a list of check items to pick from. */
  kind?: MenuKind;
  /** Figma: Items slot. MenuItem, MenuDivider and MenuGroupLabel. */
  children: ReactNode;
  /** Name of the menu for screen readers (required when there is no trigger). */
  label?: string;
  /** Button that opens the menu. Without it the panel renders on its own. */
  trigger?: ReactElement<Record<string, unknown>>;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Which edge of the trigger the panel lines up with. */
  align?: 'start' | 'end';
}

const ITEM = '[role="menuitem"]:not([aria-disabled]),[role="menuitemcheckbox"]:not([aria-disabled])';

/** Arrow keys, Home and End move focus between the enabled items of a menu. */
export function moveMenuFocus(e: KeyboardEvent<HTMLElement>) {
  const items = Array.from(e.currentTarget.querySelectorAll<HTMLElement>(ITEM));
  if (!items.length) return;
  const i = items.indexOf(document.activeElement as HTMLElement);
  const next = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: items.length - 1 }[e.key];
  if (next === undefined) return;
  e.preventDefault();
  items[(next + items.length) % items.length]?.focus();
}

const Panel = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement> & { kind: MenuKind }>(function Panel(
  { kind, className, children, ...rest },
  ref,
) {
  return (
    <div
      ref={ref}
      role="menu"
      data-kind={kind}
      onKeyDown={moveMenuFocus}
      className={cx(
        'flex w-menu-width flex-col p-4 rounded-overlay-radius border border-border-default bg-overlay-bg shadow-elevation-md',
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
});

/** Figma: Menu. A list of actions or choices opened from a button. */
export const Menu = forwardRef<HTMLDivElement, MenuProps>(function Menu(
  { kind = 'actions', children, label, trigger, open, defaultOpen, onOpenChange, align = 'start', className, ...rest },
  ref,
) {
  const { open: isOpen, setOpen, close, rootRef, setTrigger, id: panelId } = useFloating({ open, defaultOpen, onOpenChange });
  if (!trigger) {
    return (
      <Panel ref={ref} kind={kind} aria-label={label} className={className} {...rest}>
        {children}
      </Panel>
    );
  }
  const openAndFocus = (where: 'first' | 'last') => {
    setOpen(true);
    requestAnimationFrame(() => {
      const items = document.getElementById(panelId)?.querySelectorAll<HTMLElement>(ITEM);
      items?.[where === 'first' ? 0 : items.length - 1]?.focus();
    });
  };
  const t = isValidElement(trigger)
    ? cloneElement(trigger, {
        ref: setTrigger,
        'aria-haspopup': 'menu',
        'aria-expanded': isOpen,
        'aria-controls': isOpen ? panelId : undefined,
        onClick: () => (isOpen ? setOpen(false) : openAndFocus('first')),
        onKeyDown: (e: KeyboardEvent) => {
          if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            openAndFocus(e.key === 'ArrowDown' ? 'first' : 'last');
          }
        },
      })
    : trigger;
  return (
    <span ref={rootRef} className="relative inline-flex">
      {t}
      {isOpen && (
        <MenuContext.Provider value={{ close: () => close() }}>
          <Panel
            ref={ref as Ref<HTMLDivElement>}
            id={panelId}
            kind={kind}
            aria-label={label}
            className={cx('absolute top-full z-10 mt-4', align === 'end' ? 'right-0' : 'left-0', className)}
            {...rest}
          >
            {children}
          </Panel>
        </MenuContext.Provider>
      )}
    </span>
  );
});

/** A thin line between groups of menu items. */
export function MenuDivider() {
  return (
    <div role="separator" className="py-4">
      <div className="h-px bg-border-subtle" />
    </div>
  );
}

/** A small heading above a group of menu items. */
export function MenuGroupLabel({ children }: { children: ReactNode }) {
  return <div role="presentation" className="px-8 pt-6 pb-4 type-label-11-medium text-text-tertiary">{children}</div>;
}

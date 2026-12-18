import { Fragment, forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { Icon, type IconName } from '../../icons';
import { cx } from '../../lib/cx';

export interface BreadcrumbItem {
  label: ReactNode;
  /** Link for every item but the last. */
  href?: string;
  /** Figma: Icon, first crumb only. */
  icon?: IconName;
}

export interface BreadcrumbProps extends HTMLAttributes<HTMLElement> {
  /** Figma: Depth. The last item is the current page. */
  items: BreadcrumbItem[];
  /** Figma: Menu=true. Name of a chevron button after the current page that opens sibling records. */
  menuLabel?: string;
  onMenu?: () => void;
  /** Accessible name of the nav landmark. */
  label?: string;
}

/** Figma: Breadcrumb. Shows where a record sits and links back up. Two or three levels; the last is the current page. */
export const Breadcrumb = forwardRef<HTMLElement, BreadcrumbProps>(function Breadcrumb(
  { items, menuLabel, onMenu, label = 'Breadcrumb', className, ...rest },
  ref,
) {
  return (
    <nav ref={ref} aria-label={label} className={className} {...rest}>
      <ol className="flex items-center gap-6">
        {items.map((it, i) => {
          const current = i === items.length - 1;
          const body: ReactNode = (
            <>
              {it.icon && <Icon name={it.icon} size={14} className="text-icon-tertiary" />}
              {it.label}
            </>
          );
          return (
            <Fragment key={i}>
              {i > 0 && (
                <li aria-hidden="true" className="type-body-13-regular text-border-strong">/</li>
              )}
              <li className="flex items-center gap-4">
                {current ? (
                  <>
                    <span aria-current="page" className="flex items-center gap-4 type-body-13-medium text-text-primary">{body}</span>
                    {menuLabel && (
                      <button
                        type="button"
                        aria-label={menuLabel}
                        aria-haspopup="menu"
                        onClick={onMenu}
                        className="inline-flex size-20 items-center justify-center rounded-4 text-icon-tertiary outline-none cursor-pointer hover:bg-surface-hover focus-visible:shadow-focus-default"
                      >
                        <Icon name="chevron-down" size={14} />
                      </button>
                    )}
                  </>
                ) : (
                  <a
                    href={it.href}
                    className={cx('flex items-center gap-4 rounded-4 type-body-13-medium text-text-tertiary outline-none hover:text-text-primary focus-visible:shadow-focus-default')}
                  >
                    {body}
                  </a>
                )}
              </li>
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
});

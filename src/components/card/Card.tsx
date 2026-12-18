import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../lib/cx';

export type CardLook = 'outline' | 'elevated' | 'tinted';

export interface CardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Figma: Look. */
  look?: CardLook;
  /** Figma: Title (header shows when title or headerActions is set). */
  title?: ReactNode;
  /** Figma: Show description + Description. */
  description?: ReactNode;
  /** Figma: Header actions slot (usually a ghost sm IconButton). */
  headerActions?: ReactNode;
  /** Figma: Footer slot (usually a ghost xs Button). Not shown on tinted cards. */
  footer?: ReactNode;
  /** Figma: Footer meta text. */
  footerMeta?: ReactNode;
  /** Figma: Body slot. */
  children?: ReactNode;
}

function TitleGroup({ title, description }: { title?: ReactNode; description?: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col gap-2">
      {title && <h3 className="type-body-14-semibold text-text-primary">{title}</h3>}
      {description && <p className="type-caption-12-regular text-text-tertiary">{description}</p>}
    </div>
  );
}

/** Container with an optional header, body and footer. */
export const Card = forwardRef<HTMLElement, CardProps>(function Card(
  { look = 'outline', title, description, headerActions, footer, footerMeta, className, children, ...rest },
  ref,
) {
  const hasHeader = Boolean(title || description || headerActions);
  if (look === 'tinted') {
    return (
      <section ref={ref} data-look={look} className={cx('flex flex-col gap-4 p-4 rounded-card-radius bg-tile-bg', className)} {...rest}>
        {hasHeader && (
          <div className="flex items-start justify-between gap-12 p-12 rounded-card-radius bg-card-bg border border-card-border shadow-elevation-xs">
            <TitleGroup title={title} description={description} />
            {headerActions && <div className="flex shrink-0 gap-4">{headerActions}</div>}
          </div>
        )}
        <div className="flex flex-col gap-8 px-12 pt-8 pb-12">{children}</div>
      </section>
    );
  }
  return (
    <section
      ref={ref}
      data-look={look}
      className={cx(
        'flex flex-col overflow-hidden rounded-card-radius bg-card-bg border border-card-border',
        look === 'elevated' && 'shadow-elevation-sm',
        className,
      )}
      {...rest}
    >
      {hasHeader && (
        <div className="flex items-start justify-between gap-12 px-card-pad pt-card-pad">
          <TitleGroup title={title} description={description} />
          {headerActions && <div className="flex shrink-0 gap-4">{headerActions}</div>}
        </div>
      )}
      <div className={cx('flex flex-col gap-8 px-card-pad pb-card-pad', hasHeader ? 'pt-gap-stack' : 'pt-card-pad')}>{children}</div>
      {(footer || footerMeta) && (
        <div className="flex items-center justify-between gap-8 px-16 py-10 bg-card-footer-bg border-t border-card-border">
          <span className="type-caption-12-regular text-text-tertiary">{footerMeta}</span>
          {footer}
        </div>
      )}
    </section>
  );
});

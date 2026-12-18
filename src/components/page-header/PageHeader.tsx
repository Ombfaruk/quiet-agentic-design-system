import { forwardRef, type ElementType, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../lib/cx';

export type PageHeaderKind = 'record' | 'tool';

export interface PageHeaderProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Figma: Kind. record for a person, deal or document page; tool for a compact bar over a working view. */
  kind?: PageHeaderKind;
  /** Figma: Title. */
  title: ReactNode;
  /** Figma: Show meta + Meta. One line of facts. */
  meta?: ReactNode;
  /** Figma: Show breadcrumb. record only. Pass a Breadcrumb. */
  breadcrumb?: ReactNode;
  /** Figma: Badge. tool only. Pass a Badge. */
  badge?: ReactNode;
  /** Figma: Actions slot. Buttons, at most one primary. */
  actions?: ReactNode;
  /** Figma: Tabs=true + Tabs slot. record only. Pass a TabBar. */
  tabs?: ReactNode;
  /** Heading element for the title. */
  titleAs?: ElementType;
}

/** Figma: Page header. The top of a page: where you are, what it is, and what you can do. */
export const PageHeader = forwardRef<HTMLElement, PageHeaderProps>(function PageHeader(
  { kind = 'record', title, meta, breadcrumb, badge, actions, tabs, titleAs: Title = 'h1', className, ...rest },
  ref,
) {
  if (kind === 'tool') {
    return (
      <header
        ref={ref}
        data-kind="tool"
        className={cx('flex h-48 items-center justify-between gap-12 border-b border-border-default bg-surface-sheet pr-12 pl-16', className)}
        {...rest}
      >
        <div className="flex min-w-0 items-center gap-8">
          <Title className="truncate type-body-14-semibold text-text-primary">{title}</Title>
          {badge}
        </div>
        <div className="flex min-w-0 items-center gap-12">
          {meta && <p className="truncate type-caption-12-regular text-text-tertiary">{meta}</p>}
          {actions && <div className="flex shrink-0 items-center gap-4">{actions}</div>}
        </div>
      </header>
    );
  }
  return (
    <header
      ref={ref}
      data-kind="record"
      className={cx('flex flex-col gap-16 bg-surface-sheet px-24 pt-20', tabs ? 'pb-0' : 'pb-20', className)}
      {...rest}
    >
      <div className="flex items-end justify-between gap-16">
        <div className="flex min-w-0 flex-col gap-6">
          {breadcrumb}
          <Title className="type-heading-24 text-text-primary">{title}</Title>
          {meta && <p className="type-body-13-regular text-text-tertiary">{meta}</p>}
        </div>
        {actions && <div className="flex shrink-0 items-center gap-8">{actions}</div>}
      </div>
      {tabs}
    </header>
  );
});

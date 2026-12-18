import { forwardRef, useId, type HTMLAttributes, type ReactNode } from 'react';
import { Icon, type IconName } from '../../icons';
import { cx } from '../../lib/cx';

export type PropertyRowLayout = 'inline' | 'stacked';

export interface PropertyRowProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma: Layout. Inline puts the label in a 120 wide column. */
  layout?: PropertyRowLayout;
  /** Figma: Label. */
  label: ReactNode;
  /** Leading icon of the label. */
  icon?: IconName;
  /** Figma: value slot. Text, an Avatar with a name, a Badge, a Select... */
  children: ReactNode;
}

/** Figma: Property row. A label and its value, for detail panels. Hover comes from CSS. */
export const PropertyRow = forwardRef<HTMLDivElement, PropertyRowProps>(function PropertyRow(
  { layout = 'inline', label, icon, children, className, ...rest },
  ref,
) {
  const id = useId();
  return (
    <div
      ref={ref}
      role="group"
      aria-labelledby={id}
      data-layout={layout}
      className={cx(
        'flex rounded-8 px-8 py-6 hover:bg-surface-hover',
        layout === 'inline' ? 'items-center gap-12' : 'flex-col gap-4',
        className,
      )}
      {...rest}
    >
      <span className={cx('flex items-center gap-6 type-body-13-regular text-text-tertiary', layout === 'inline' && 'w-property-row-label-width shrink-0')}>
        {icon && <Icon name={icon} size={14} className="shrink-0 text-icon-tertiary" />}
        <span id={id} className="truncate">{label}</span>
      </span>
      <span className="flex min-w-0 items-center gap-6 type-body-13-medium text-text-primary">{children}</span>
    </div>
  );
});

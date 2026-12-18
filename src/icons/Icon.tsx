import { forwardRef, type SVGProps } from 'react';
import { iconPaths, type IconName } from './paths';

/** Icon sizes used across the system (Figma: 12, 14, 16, 18, 20 and 24). */
export type IconSize = 12 | 14 | 16 | 18 | 20 | 24;

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'name' | 'ref'> {
  /** Figma: the icon/<name> component. */
  name: IconName;
  /** Rendered size. The 20×20 Figma artboard scales to this. */
  size?: IconSize;
  /** Stroke width in screen pixels. Figma: 1.25. */
  strokeWidth?: number;
  /** Accessible name. Leave empty for decorative icons (they get aria-hidden). */
  label?: string;
}

/** Stroke icon drawn in currentColor, so it takes the text color of its parent. */
export const Icon = forwardRef<SVGSVGElement, IconProps>(function Icon(
  { name, size = 20, strokeWidth = 1.25, label, ...rest },
  ref,
) {
  return (
    <svg
      ref={ref}
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
      data-icon={name}
      {...rest}
    >
      <path d={iconPaths[name]} vectorEffect="non-scaling-stroke" />
    </svg>
  );
});

/** Makes a named icon component, e.g. createIcon('plus') → <PlusIcon />. */
export function createIcon(name: IconName) {
  const Named = forwardRef<SVGSVGElement, Omit<IconProps, 'name'>>((props, ref) => <Icon ref={ref} name={name} {...props} />);
  Named.displayName = name.split('-').map((p) => p[0].toUpperCase() + p.slice(1)).join('') + 'Icon';
  return Named;
}

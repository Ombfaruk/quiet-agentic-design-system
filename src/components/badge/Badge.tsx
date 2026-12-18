import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { Icon, type IconName } from '../../icons';
import { cx } from '../../lib/cx';

export type BadgeTone = 'neutral' | 'info' | 'success' | 'warning' | 'caution' | 'critical' | 'violet' | 'magenta' | 'cyan' | 'teal' | 'indigo' | 'lime';
export type BadgeLook = 'subtle' | 'solid' | 'outline';
export type BadgeSize = 'sm' | 'md';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** Figma: Tone. */
  tone?: BadgeTone;
  /** Figma: Look. */
  look?: BadgeLook;
  /** Figma: Size. */
  size?: BadgeSize;
  /** Figma: Dot. */
  dot?: boolean;
  /** Figma: Show icon + Icon. */
  icon?: IconName;
  /** Figma: Label. */
  children?: ReactNode;
}

// Every class is written out so Tailwind can find it.
export const badgeTones: Record<BadgeTone, Record<BadgeLook, { box: string; dot: string }>> = {
  "neutral": {
    subtle: { box: "bg-status-neutral-subtle text-status-neutral-text", dot: "bg-status-neutral-solid" },
    solid: { box: "bg-status-neutral-solid text-status-neutral-on-solid", dot: "bg-status-neutral-on-solid" },
    outline: { box: "bg-surface-sheet border border-status-neutral-border text-status-neutral-text", dot: "bg-status-neutral-solid" },
  },
  "info": {
    subtle: { box: "bg-status-info-subtle text-status-info-text", dot: "bg-status-info-solid" },
    solid: { box: "bg-status-info-solid text-status-info-on-solid", dot: "bg-status-info-on-solid" },
    outline: { box: "bg-surface-sheet border border-status-info-border text-status-info-text", dot: "bg-status-info-solid" },
  },
  "success": {
    subtle: { box: "bg-status-success-subtle text-status-success-text", dot: "bg-status-success-solid" },
    solid: { box: "bg-status-success-solid text-status-success-on-solid", dot: "bg-status-success-on-solid" },
    outline: { box: "bg-surface-sheet border border-status-success-border text-status-success-text", dot: "bg-status-success-solid" },
  },
  "warning": {
    subtle: { box: "bg-status-warning-subtle text-status-warning-text", dot: "bg-status-warning-solid" },
    solid: { box: "bg-status-warning-solid text-status-warning-on-solid", dot: "bg-status-warning-on-solid" },
    outline: { box: "bg-surface-sheet border border-status-warning-border text-status-warning-text", dot: "bg-status-warning-solid" },
  },
  "caution": {
    subtle: { box: "bg-status-caution-subtle text-status-caution-text", dot: "bg-status-caution-solid" },
    solid: { box: "bg-status-caution-solid text-status-caution-on-solid", dot: "bg-status-caution-on-solid" },
    outline: { box: "bg-surface-sheet border border-status-caution-border text-status-caution-text", dot: "bg-status-caution-solid" },
  },
  "critical": {
    subtle: { box: "bg-status-critical-subtle text-status-critical-text", dot: "bg-status-critical-solid" },
    solid: { box: "bg-status-critical-solid text-status-critical-on-solid", dot: "bg-status-critical-on-solid" },
    outline: { box: "bg-surface-sheet border border-status-critical-border text-status-critical-text", dot: "bg-status-critical-solid" },
  },
  "violet": {
    subtle: { box: "bg-status-violet-subtle text-status-violet-text", dot: "bg-status-violet-solid" },
    solid: { box: "bg-status-violet-solid text-status-violet-on-solid", dot: "bg-status-violet-on-solid" },
    outline: { box: "bg-surface-sheet border border-status-violet-border text-status-violet-text", dot: "bg-status-violet-solid" },
  },
  "magenta": {
    subtle: { box: "bg-status-magenta-subtle text-status-magenta-text", dot: "bg-status-magenta-solid" },
    solid: { box: "bg-status-magenta-solid text-status-magenta-on-solid", dot: "bg-status-magenta-on-solid" },
    outline: { box: "bg-surface-sheet border border-status-magenta-border text-status-magenta-text", dot: "bg-status-magenta-solid" },
  },
  "cyan": {
    subtle: { box: "bg-status-cyan-subtle text-status-cyan-text", dot: "bg-status-cyan-solid" },
    solid: { box: "bg-status-cyan-solid text-status-cyan-on-solid", dot: "bg-status-cyan-on-solid" },
    outline: { box: "bg-surface-sheet border border-status-cyan-border text-status-cyan-text", dot: "bg-status-cyan-solid" },
  },
  "teal": {
    subtle: { box: "bg-status-teal-subtle text-status-teal-text", dot: "bg-status-teal-solid" },
    solid: { box: "bg-status-teal-solid text-status-teal-on-solid", dot: "bg-status-teal-on-solid" },
    outline: { box: "bg-surface-sheet border border-status-teal-border text-status-teal-text", dot: "bg-status-teal-solid" },
  },
  "indigo": {
    subtle: { box: "bg-status-indigo-subtle text-status-indigo-text", dot: "bg-status-indigo-solid" },
    solid: { box: "bg-status-indigo-solid text-status-indigo-on-solid", dot: "bg-status-indigo-on-solid" },
    outline: { box: "bg-surface-sheet border border-status-indigo-border text-status-indigo-text", dot: "bg-status-indigo-solid" },
  },
  "lime": {
    subtle: { box: "bg-status-lime-subtle text-status-lime-text", dot: "bg-status-lime-solid" },
    solid: { box: "bg-status-lime-solid text-status-lime-on-solid", dot: "bg-status-lime-on-solid" },
    outline: { box: "bg-surface-sheet border border-status-lime-border text-status-lime-text", dot: "bg-status-lime-solid" },
  },
};

const sizes: Record<BadgeSize, string> = {
  sm: 'h-badge-height-sm px-6 type-label-11-medium',
  md: 'h-badge-height-md px-8 type-caption-12-medium',
};

/** Small status label. */
export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(function Badge(
  { tone = 'neutral', look = 'subtle', size = 'md', dot, icon, className, children, ...rest },
  ref,
) {
  const c = badgeTones[tone][look];
  return (
    <span
      ref={ref}
      data-tone={tone}
      data-look={look}
      data-size={size}
      className={cx('inline-flex items-center gap-4 whitespace-nowrap rounded-badge-radius', sizes[size], c.box, className)}
      {...rest}
    >
      {dot && <span aria-hidden className={cx('size-6 shrink-0 rounded-full', c.dot)} />}
      {icon && <Icon name={icon} size={12} />}
      {children}
    </span>
  );
});

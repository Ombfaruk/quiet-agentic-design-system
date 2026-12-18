import { forwardRef, type HTMLAttributes } from 'react';
import { cx } from '../../lib/cx';
import { Avatar, type AvatarProps } from '../avatar/Avatar';

export type AvatarGroupSize = 20 | 24 | 32;

export interface AvatarGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** The people to show, in order. */
  people: Pick<AvatarProps, 'initials' | 'name' | 'tone'>[];
  /** How many avatars to show before the "+N" count. */
  max?: number;
  /** Figma: Size. */
  size?: AvatarGroupSize;
  /** Accessible name for the whole group, e.g. "Assignees". */
  label?: string;
}

// Overlaps are newPart tokens (avatar-group/overlap-*), not Figma variables yet.
export const avatarGroupSizes: Record<AvatarGroupSize, { overlap: string; more: string }> = {
  20: { overlap: '-space-x-avatar-group-overlap-20', more: 'size-20 type-micro-10-medium' },
  24: { overlap: '-space-x-avatar-group-overlap-24', more: 'size-24 type-label-11-medium' },
  32: { overlap: '-space-x-avatar-group-overlap-32', more: 'size-32 type-body-13-medium' },
};

/** Figma: Avatar group. Overlapping avatars with a "+N" count. */
export const AvatarGroup = forwardRef<HTMLDivElement, AvatarGroupProps>(function AvatarGroup(
  { people, max = 3, size = 24, label, className, ...rest },
  ref,
) {
  const shown = people.slice(0, max);
  const hidden = people.length - shown.length;
  const s = avatarGroupSizes[size];
  return (
    <div ref={ref} role="group" aria-label={label} data-size={size} className={cx('inline-flex items-center', s.overlap, className)} {...rest}>
      {shown.map((p, i) => (
        <Avatar key={i} {...p} size={size} data-grouped="" />
      ))}
      {hidden > 0 && (
        <span
          role="img"
          aria-label={`${hidden} more`}
          className={cx('inline-flex shrink-0 items-center justify-center rounded-full border border-surface-sheet bg-surface-muted-strong text-text-secondary', s.more)}
        >
          <span aria-hidden="true">+{hidden}</span>
        </span>
      )}
    </div>
  );
});

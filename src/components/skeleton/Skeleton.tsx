import { forwardRef, type HTMLAttributes } from 'react';
import { cx } from '../../lib/cx';

export type SkeletonShape = 'line' | 'line short' | 'title' | 'circle' | 'block' | 'pill';

export interface SkeletonProps extends HTMLAttributes<HTMLSpanElement> {
  /** Figma: Shape. */
  shape?: SkeletonShape;
  /** Pulse while loading. Stops with reduced motion. */
  animated?: boolean;
}

// Widths 96, 160, 200, 240 and the 120 block height are newPart tokens (skeleton/*).
export const skeletonShapes: Record<SkeletonShape, string> = {
  line: 'h-10 w-skeleton-width-line rounded-4',
  'line short': 'h-10 w-skeleton-width-line-short rounded-4',
  title: 'h-16 w-skeleton-width-title rounded-6',
  circle: 'size-32 rounded-full',
  block: 'h-skeleton-height-block w-skeleton-width-block rounded-12',
  pill: 'h-20 w-64 rounded-full',
};

/** Figma: Skeleton. A grey placeholder shape shown while content loads. */
export const Skeleton = forwardRef<HTMLSpanElement, SkeletonProps>(function Skeleton(
  { shape = 'line', animated = true, className, ...rest },
  ref,
) {
  return (
    <span
      ref={ref}
      aria-hidden="true"
      data-shape={shape}
      className={cx('block shrink-0 bg-surface-muted-strong', animated && 'animate-pulse motion-reduce:animate-none', skeletonShapes[shape], className)}
      {...rest}
    />
  );
});

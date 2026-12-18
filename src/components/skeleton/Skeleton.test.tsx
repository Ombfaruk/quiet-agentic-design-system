import { render } from '@testing-library/react';
import { Skeleton, skeletonShapes, type SkeletonShape } from './Skeleton';
import { axeViolations } from '../../test/axe';

describe('Skeleton', () => {
  it('has the 6 Figma shapes', () => {
    expect(Object.keys(skeletonShapes)).toEqual(['line', 'line short', 'title', 'circle', 'block', 'pill']);
  });

  it('is hidden from screen readers and uses shape tokens', () => {
    const { container } = render(<Skeleton shape="title" />);
    const el = container.firstChild as HTMLElement;
    expect(el).toHaveAttribute('aria-hidden', 'true');
    expect(el.className).toContain('w-skeleton-width-title');
  });

  it('can stop pulsing', () => {
    const { container } = render(<Skeleton animated={false} />);
    expect((container.firstChild as HTMLElement).className).not.toContain('animate-pulse');
  });

  it('has no axe violations', async () => {
    const { container } = render(<div aria-busy="true">{(Object.keys(skeletonShapes) as SkeletonShape[]).map((s) => <Skeleton key={s} shape={s} />)}</div>);
    expect(await axeViolations(container)).toEqual([]);
  });
});

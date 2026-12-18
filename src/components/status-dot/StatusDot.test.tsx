import { render, screen } from '@testing-library/react';
import { StatusDot, statusDotTones, type StatusDotTone } from './StatusDot';
import { axeViolations } from '../../test/axe';

describe('StatusDot', () => {
  it('has the 12 Figma tones', () => {
    expect(Object.keys(statusDotTones)).toHaveLength(12);
  });

  it('is hidden without a label and named with one', () => {
    const { container, rerender } = render(<StatusDot />);
    expect(container.firstChild).toHaveAttribute('aria-hidden', 'true');
    rerender(<StatusDot tone="success" label="Online" size={6} />);
    const dot = screen.getByRole('img', { name: 'Online' });
    expect(dot.className).toContain('size-6');
    expect(dot.className).toContain('bg-status-success-solid');
  });

  it('has no axe violations', async () => {
    const { container } = render(<div>{(Object.keys(statusDotTones) as StatusDotTone[]).map((t) => <StatusDot key={t} tone={t} label={t} />)}</div>);
    expect(await axeViolations(container)).toEqual([]);
  });
});

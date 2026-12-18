import { render, screen } from '@testing-library/react';
import { Spinner, spinnerTones } from './Spinner';
import { axeViolations } from '../../test/axe';

describe('Spinner', () => {
  it('is a named status', () => {
    render(<Spinner label="Saving" />);
    expect(screen.getByRole('status', { name: 'Saving' })).toBeInTheDocument();
  });

  it('follows the Figma size and stroke weight', () => {
    const { container, rerender } = render(<Spinner size={12} />);
    expect(container.querySelector('svg')).toHaveAttribute('width', '12');
    expect(container.querySelector('circle')).toHaveAttribute('stroke-width', '1.5');
    rerender(<Spinner size={24} />);
    expect(container.querySelector('circle')).toHaveAttribute('stroke-width', '2');
  });

  it('uses token strokes per tone and respects reduced motion', () => {
    const { container } = render(<Spinner tone="brand" />);
    const circles = container.querySelectorAll('circle');
    expect(circles[1].getAttribute('class')).toContain(spinnerTones.brand.arc);
    expect(container.querySelector('svg')?.getAttribute('class')).toContain('motion-reduce:animate-none');
  });

  it('has no axe violations', async () => {
    const { container } = render(<div><Spinner /><Spinner tone="brand" size={24} /></div>);
    expect(await axeViolations(container)).toEqual([]);
  });
});

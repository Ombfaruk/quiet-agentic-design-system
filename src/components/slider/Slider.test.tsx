import { fireEvent, render, screen } from '@testing-library/react';
import { Slider } from './Slider';
import { axeViolations } from '../../test/axe';

describe('Slider', () => {
  it('reports value changes', () => {
    const change = vi.fn();
    render(<Slider aria-label="Volume" value={60} onChange={change} />);
    const range = screen.getByRole('slider', { name: 'Volume' });
    expect(range).toHaveAttribute('aria-valuetext', '60%');
    fireEvent.change(range, { target: { value: '25' } });
    expect(change).toHaveBeenCalledWith(25);
  });

  it('shows the formatted value', () => {
    render(<Slider aria-label="Seats" value={5} min={1} max={10} format={(v) => `${v} seats`} />);
    expect(screen.getByText('5 seats')).toBeInTheDocument();
  });

  it('has no axe violations', async () => {
    const { container } = render(<Slider aria-label="Volume" value={60} />);
    expect(await axeViolations(container)).toEqual([]);
  });
});

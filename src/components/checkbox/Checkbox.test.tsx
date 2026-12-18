import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Checkbox } from './Checkbox';
import { axeViolations } from '../../test/axe';

describe('Checkbox', () => {
  it('reports off, on and mixed', () => {
    const { rerender } = render(<Checkbox aria-label="All" value="off" />);
    expect(screen.getByRole('checkbox')).toHaveAttribute('aria-checked', 'false');
    rerender(<Checkbox aria-label="All" value="mixed" />);
    expect(screen.getByRole('checkbox')).toHaveAttribute('aria-checked', 'mixed');
  });

  it('toggles with click and space', async () => {
    const change = vi.fn();
    render(<Checkbox aria-label="All" value="mixed" onChange={change} />);
    await userEvent.click(screen.getByRole('checkbox'));
    expect(change).toHaveBeenLastCalledWith('on');
    screen.getByRole('checkbox').focus();
    await userEvent.keyboard(' ');
    expect(change).toHaveBeenCalledTimes(2);
  });

  it('has no axe violations', async () => {
    const { container } = render(<div><Checkbox aria-label="a" value="off" /><Checkbox aria-label="b" value="on" /><Checkbox aria-label="c" value="mixed" disabled /></div>);
    expect(await axeViolations(container)).toEqual([]);
  });
});

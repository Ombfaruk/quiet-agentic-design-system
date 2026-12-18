import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Switch } from './Switch';
import { axeViolations } from '../../test/axe';

describe('Switch', () => {
  it('toggles', async () => {
    const change = vi.fn();
    render(<Switch aria-label="Notifications" checked={false} onChange={change} />);
    const sw = screen.getByRole('switch', { name: 'Notifications' });
    expect(sw).toHaveAttribute('aria-checked', 'false');
    await userEvent.click(sw);
    expect(change).toHaveBeenCalledWith(true);
  });

  it('does nothing when disabled', async () => {
    const change = vi.fn();
    render(<Switch aria-label="N" checked onChange={change} disabled />);
    await userEvent.click(screen.getByRole('switch'));
    expect(change).not.toHaveBeenCalled();
  });

  it('has no axe violations', async () => {
    const { container } = render(<div><Switch aria-label="a" checked /><Switch aria-label="b" checked={false} size="sm" /></div>);
    expect(await axeViolations(container)).toEqual([]);
  });
});

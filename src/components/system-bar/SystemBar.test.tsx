import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SystemBar } from './SystemBar';
import { axeViolations } from '../../test/axe';

describe('SystemBar', () => {
  it('is a named region with a message', () => {
    render(<SystemBar>You're viewing as Maya</SystemBar>);
    expect(screen.getByRole('region', { name: 'System message' })).toHaveTextContent("You're viewing as Maya");
  });

  it('runs the action', async () => {
    const onAction = vi.fn();
    render(<SystemBar tone="inverse" actionLabel="Stop viewing" onAction={onAction}>Viewing as Maya</SystemBar>);
    await userEvent.click(screen.getByRole('button', { name: 'Stop viewing' }));
    expect(onAction).toHaveBeenCalledOnce();
    expect(screen.getByRole('region')).toHaveAttribute('data-tone', 'inverse');
  });

  it('has no axe violations', async () => {
    const { container } = render(<SystemBar tone="critical" actionLabel="Update card">Payment failed</SystemBar>);
    expect(await axeViolations(container)).toEqual([]);
  });
});

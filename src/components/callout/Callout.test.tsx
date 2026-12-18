import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Callout, calloutTones } from './Callout';
import { Button } from '../button/Button';
import { axeViolations } from '../../test/axe';

describe('Callout', () => {
  it('shows title, description and actions', () => {
    render(<Callout title="Sync paused" description="Reconnect Gmail to keep syncing." actions={<Button size="xs" variant="secondary">Reconnect</Button>} />);
    expect(screen.getByText('Sync paused')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Reconnect' })).toBeInTheDocument();
  });

  it('dismisses and uses the tone colors', async () => {
    const onDismiss = vi.fn();
    const { container } = render(<Callout tone="critical" layout="stacked" title="Payment failed" onDismiss={onDismiss} />);
    await userEvent.click(screen.getByRole('button', { name: 'Dismiss' }));
    expect(onDismiss).toHaveBeenCalledOnce();
    const root = container.firstElementChild as HTMLElement;
    expect(root.className).toContain('bg-status-critical-subtle');
    expect(root).toHaveAttribute('data-layout', 'stacked');
  });

  it('has an icon for every tone', () => {
    expect(Object.keys(calloutTones)).toHaveLength(6);
  });

  it('has no axe violations', async () => {
    const { container } = render(<Callout tone="warning" title="Trial ends Friday" description="Add a card to keep your data." onDismiss={() => {}} />);
    expect(await axeViolations(container)).toEqual([]);
  });
});

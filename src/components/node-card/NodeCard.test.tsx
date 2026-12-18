import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { NodeCard } from './NodeCard';
import { axeViolations } from '../../test/axe';

describe('NodeCard', () => {
  it('shows type, name, summary and footer', () => {
    render(<NodeCard type="action" name="Send Slack message" summary="#deals-won" meta="Last run 2h ago" count="1,204 runs" />);
    const card = screen.getByRole('article', { name: 'Send Slack message' });
    expect(card).toHaveTextContent('Action');
    expect(card).toHaveTextContent('#deals-won');
    expect(card).toHaveTextContent('1,204 runs');
  });

  it('selects through its name', async () => {
    const onSelect = vi.fn();
    render(<NodeCard type="ai" name="Summarise account" onSelect={onSelect} />);
    await userEvent.click(screen.getByRole('button', { name: 'Summarise account' }));
    expect(onSelect).toHaveBeenCalledOnce();
  });

  it('uses the heading level it is given', () => {
    render(<NodeCard type="delay" name="Wait 2 days" titleAs="h2" />);
    expect(screen.getByRole('heading', { level: 2, name: 'Wait 2 days' })).toBeInTheDocument();
  });

  it('shows the error state', () => {
    render(<NodeCard type="action" name="Send Slack message" error="Slack channel not found" selected />);
    expect(screen.getByRole('article')).toHaveAttribute('data-state', 'error');
    expect(screen.getByText('Slack channel not found')).toBeInTheDocument();
  });

  it('has no axe violations', async () => {
    const { container } = render(<NodeCard type="condition" name="Big deal?" summary="Deal amount is more than $50,000" onSelect={() => {}} onMore={() => {}} meta="Last run 2h ago" />);
    expect(await axeViolations(container)).toEqual([]);
  });
});

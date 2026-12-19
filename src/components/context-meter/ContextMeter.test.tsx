import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ContextMeter, contextLevel } from './ContextMeter';
import { Button } from '../button/Button';
import { axeViolations } from '../../test/axe';

describe('ContextMeter', () => {
  it('works out the level from the share used', () => {
    expect(contextLevel(48_000, 200_000)).toBe('ok');
    expect(contextLevel(150_000, 200_000)).toBe('warning');
    expect(contextLevel(200_000, 200_000)).toBe('full');
    expect(contextLevel(100, 200, 0.5)).toBe('warning');
  });

  it('opens the card from the trigger and closes on Escape', async () => {
    render(<ContextMeter used={48_000} limit={200_000} inputTokens={41_200} outputTokens={6_800} cost="$0.42" />);
    const trigger = screen.getByRole('button', { name: 'Context window: 24% used' });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(trigger);
    const card = screen.getByRole('dialog', { name: 'Context window' });
    expect(card).toHaveTextContent('48k of 200k tokens');
    expect(card).toHaveTextContent('41,200');
    expect(screen.getByRole('progressbar', { name: 'Context window used' })).toHaveAttribute('aria-valuenow', '24');
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it('warns at 75% and shows actions when full', () => {
    const { rerender } = render(<ContextMeter layout="card" used={164_000} limit={200_000} />);
    expect(screen.getByRole('group', { name: 'Context window' })).toHaveAttribute('data-level', 'warning');
    expect(screen.getByText(/summarised soon/)).toBeInTheDocument();
    rerender(<ContextMeter layout="card" used={200_000} limit={200_000} actions={<Button size="sm">New chat</Button>} />);
    expect(screen.getByText('Full')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'New chat' })).toBeInTheDocument();
  });

  it('has no axe violations', async () => {
    const { container } = render(
      <div>
        <ContextMeter used={48_000} limit={200_000} defaultOpen inputTokens={1} cost="$0.10" />
        <ContextMeter layout="card" used={200_000} limit={200_000} actions={<Button size="sm">New chat</Button>} />
      </div>,
    );
    expect(await axeViolations(container)).toEqual([]);
  });
});

import { useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Plan } from './Plan';
import { ReasoningStep } from '../reasoning-step/ReasoningStep';
import { axeViolations } from '../../test/axe';

function Demo() {
  const [open, setOpen] = useState(true);
  return (
    <Plan title="Finding at-risk renewals" done={2} total={6} open={open} onOpenChange={setOpen}>
      <ReasoningStep label="Pull renewals" state="done" />
      <ReasoningStep label="Score risk" state="running" />
    </Plan>
  );
}

describe('Plan', () => {
  it('shows progress and the steps', () => {
    render(<Demo />);
    expect(screen.getByText('2 of 6')).toBeInTheDocument();
    expect(screen.getByRole('progressbar', { name: '2 of 6 steps done' })).toHaveAttribute('aria-valuenow', '33');
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
  });

  it('hides and shows the steps', async () => {
    render(<Demo />);
    await userEvent.click(screen.getByRole('button', { name: 'Hide steps' }));
    expect(screen.getByRole('button', { name: 'Show steps' })).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryAllByRole('listitem')).toHaveLength(0);
  });

  it('has no axe violations', async () => {
    const { container } = render(<Demo />);
    expect(await axeViolations(container)).toEqual([]);
  });
});

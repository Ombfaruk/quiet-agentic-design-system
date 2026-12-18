import { useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { GroupHeader } from './GroupHeader';
import { axeViolations } from '../../test/axe';

function Demo({ onAction }: { onAction?: () => void }) {
  const [open, setOpen] = useState(true);
  return (
    <div>
      <GroupHeader label="Due this week" count={6} dotTone="warning" open={open} onOpenChange={setOpen} controls="g1" actionLabel="Add task to Due this week" onAction={onAction} />
      <ul id="g1" hidden={!open}><li>Task</li></ul>
    </div>
  );
}

describe('GroupHeader', () => {
  it('toggles the group', async () => {
    render(<Demo />);
    const btn = screen.getByRole('button', { name: /^Due this week/ });
    expect(btn).toHaveAttribute('aria-expanded', 'true');
    expect(btn).toHaveAttribute('aria-controls', 'g1');
    await userEvent.click(btn);
    expect(btn).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByText('Task')).not.toBeVisible();
  });

  it('runs the add action', async () => {
    const onAction = vi.fn();
    render(<Demo onAction={onAction} />);
    await userEvent.click(screen.getByRole('button', { name: 'Add task to Due this week' }));
    expect(onAction).toHaveBeenCalledOnce();
  });

  it('has no axe violations', async () => {
    const { container } = render(<Demo />);
    expect(await axeViolations(container)).toEqual([]);
  });
});

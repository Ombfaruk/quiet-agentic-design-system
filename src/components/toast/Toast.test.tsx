import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Toast } from './Toast';
import { axeViolations } from '../../test/axe';

describe('Toast', () => {
  it('uses status by default and alert for errors', () => {
    const { rerender } = render(<Toast>Lead archived</Toast>);
    expect(screen.getByRole('status')).toHaveTextContent('Lead archived');
    rerender(<Toast kind="error">Couldn't save</Toast>);
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });

  it('marks loading as busy and runs action and close', async () => {
    const onAction = vi.fn();
    const onClose = vi.fn();
    render(<Toast kind="loading" actionLabel="Undo" onAction={onAction} onClose={onClose}>Importing</Toast>);
    expect(screen.getByRole('status')).toHaveAttribute('aria-busy', 'true');
    await userEvent.click(screen.getByRole('button', { name: 'Undo' }));
    await userEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(onAction).toHaveBeenCalledOnce();
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('has no axe violations', async () => {
    const { container } = render(<Toast kind="success" actionLabel="Undo" onClose={() => {}}>Saved</Toast>);
    expect(await axeViolations(container)).toEqual([]);
  });
});

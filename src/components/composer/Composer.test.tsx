import { useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Composer } from './Composer';
import { axeViolations } from '../../test/axe';

function Demo({ onSubmit }: { onSubmit: (v: string) => void }) {
  const [v, setV] = useState('');
  return <Composer value={v} onValueChange={setV} onSubmit={(x) => { onSubmit(x); setV(''); }} />;
}

describe('Composer', () => {
  it('disables Send until there is text, then sends on Enter', async () => {
    const onSubmit = vi.fn();
    render(<Demo onSubmit={onSubmit} />);
    expect(screen.getByRole('button', { name: 'Send' })).toBeDisabled();
    await userEvent.type(screen.getByRole('textbox', { name: 'Message' }), 'Hello{Shift>}{Enter}{/Shift}there{Enter}');
    expect(onSubmit).toHaveBeenCalledWith('Hello\nthere');
    expect(screen.getByRole('textbox')).toHaveValue('');
  });

  it('shows Stop while running', async () => {
    const onStop = vi.fn();
    render(<Composer value="x" onValueChange={() => {}} onSubmit={() => {}} running onStop={onStop} />);
    await userEvent.click(screen.getByRole('button', { name: 'Stop' }));
    expect(onStop).toHaveBeenCalledOnce();
    expect(screen.queryByRole('button', { name: 'Send' })).toBeNull();
  });

  it('shows the blocked message with its action', async () => {
    const onAction = vi.fn();
    render(<Composer value="" onValueChange={() => {}} onSubmit={() => {}} blocked={{ title: 'This chat is archived', reason: 'Restore it to reply.', actionLabel: 'Restore chat', onAction }} />);
    expect(screen.queryByRole('textbox')).toBeNull();
    expect(screen.getByRole('status')).toHaveTextContent('This chat is archived');
    await userEvent.click(screen.getByRole('button', { name: 'Restore chat' }));
    expect(onAction).toHaveBeenCalledOnce();
  });

  it('has no axe violations', async () => {
    const { container } = render(<Demo onSubmit={() => {}} />);
    expect(await axeViolations(container)).toEqual([]);
  });
});

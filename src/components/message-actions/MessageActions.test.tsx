import { useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MessageActions, type MessageRating } from './MessageActions';
import { axeViolations } from '../../test/axe';

function Demo({ onCopy }: { onCopy?: () => void }) {
  const [r, setR] = useState<MessageRating>(null);
  return <MessageActions rating={r} onRate={setR} onCopy={onCopy} meta="Planned 6 steps · 14s" />;
}

describe('MessageActions', () => {
  it('rates up, switches to down and clears', async () => {
    render(<Demo />);
    const up = screen.getByRole('button', { name: 'Good response' });
    const down = screen.getByRole('button', { name: 'Bad response' });
    await userEvent.click(up);
    expect(up).toHaveAttribute('aria-pressed', 'true');
    await userEvent.click(down);
    expect(up).toHaveAttribute('aria-pressed', 'false');
    expect(down).toHaveAttribute('aria-pressed', 'true');
    await userEvent.click(down);
    expect(down).toHaveAttribute('aria-pressed', 'false');
  });

  it('copies and shows meta', async () => {
    const onCopy = vi.fn();
    render(<Demo onCopy={onCopy} />);
    await userEvent.click(screen.getByRole('button', { name: 'Copy' }));
    expect(onCopy).toHaveBeenCalledOnce();
    expect(screen.getByRole('group', { name: 'Message actions' })).toHaveTextContent('Planned 6 steps');
  });

  it('has no axe violations', async () => {
    const { container } = render(<Demo />);
    expect(await axeViolations(container)).toEqual([]);
  });
});
